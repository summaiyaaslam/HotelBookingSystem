import express from "express"
import userController from "../controllers/userController.mjs"
import roomController from "../controllers/roomController.mjs"
import bookingController from "../controllers/bookingController.mjs"
import taskController from "../controllers/tasksController.mjs"
import reviewController from "../controllers/reviewController.mjs"
import nodemailer from "nodemailer";
import Booking from "../models/booking.mjs";
import PDFDocument from "pdfkit";
import notificationController from "../controllers/notificationController.mjs"
const router = express.Router()

router





.post("/auth/signup",userController.Signup)
.post("/auth/login",userController.Login)
.get("/users/",userController.getAllUsers)
.get("/users/search", userController.searchUsers)
.get("/users/:id", userController.getUserById)
.put("/editusers/:id",userController.editUser)
.patch("/users/change-activation-status/:userId/:newStatus",userController.ChangeActivationStatus)
.delete("/deleteusers/:id", userController.deleteUser)
.delete("/deleteusers/:id", userController.deleteUser)
// rooms 
.get("/rooms",roomController.getAllRooms)
.post("/addroom", roomController.upload.array("images", 5), roomController.addRoom)
.put("/editroom/:id",roomController.editRoom)
.delete("/deleteroom/:id",roomController.deleteRoom)
.get("/room/:id", roomController.getRoombyId)

//booking
.get("/bookings",bookingController.getAllBooking)
.post("/addbooking", bookingController.addBooking)
.put("/editbooking/:id",bookingController.editBooking)
.delete("/deletebooking/:id",bookingController.deleteBooking)
.get("/bookings/:id",bookingController.getBookingById)
//tasks
.get("/tasks",taskController.getAllTasks)
.get("/tasks/search", taskController.staffSearch)
.post("/addtasks", taskController.addTask)
.put("/edittask/:id",taskController.editTask)
.delete("/deletetask/:id",taskController.deleteTask)
.get("/task/:id",taskController.getTaskById)
//reviews
.get("/reviews",reviewController.getAllReviews)
.post("/addreview", reviewController.addReview)
.put("/editreview/:id",reviewController.editReview)
.delete("/deletereview/:id",reviewController.deleteReview)
//notifications
.get("/notifications", notificationController.getNotifications)         
.put("/notifications/mark-all-read", notificationController.markAsRead)       
.delete("/notification:id", notificationController.deleteNotification); 














// Function to generate PDF
const generateBookingPDF = (booking) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: "A4", margin: 40 });
    const buffers = [];

    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => resolve(Buffer.concat(buffers)));
    doc.on("error", reject);

    // Colors
    const seagreen = "#20b2aa";
    const gray = "#4a4a4a";
    const lightGray = "#f5f5f5";

    // ===== HEADER =====
    doc.rect(40, 40, 50, 50).fill(seagreen);
    doc.fillColor("white").fontSize(20).font("Helvetica-Bold")
       .text("LS", 40, 55, { width: 50, align: "center" });

    doc.fillColor(gray).fontSize(18).font("Helvetica-Bold")
       .text("LuxuryStay Hotel", 110, 55);

    doc.moveDown(3);

    // ===== INVOICE INFO =====
    doc.font("Helvetica-Bold").fontSize(18).text("INVOICE");
    doc.font("Helvetica").fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`);
    doc.text(`Invoice #: INV${booking._id}`);
    doc.moveDown(1.5);

    // ===== BILL TO =====
    doc.font("Helvetica-Bold").fontSize(14).text("Bill To:");
    doc.font("Helvetica").fontSize(12).fillColor(gray);
    doc.text(`Name: ${booking.user_id?.username || "N/A"}`);
    doc.text(`Address: ${booking.user_id?.address || "N/A"}`);
    doc.text(`Phone: ${booking.user_id?.phone || "N/A"}`);
    doc.text(`Email: ${booking.user_id?.email || "N/A"}`);
    doc.moveDown(2);

    // ===== STAY DETAILS =====
    const checkIn = new Date(booking.check_in_date);
    const checkOut = new Date(booking.check_out_date);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const pricePerNight = Number(booking.room_id?.price || 0);
    const totalAmount = nights * pricePerNight;

    // Fixed columns
    const col1 = 50;   // Description
    const col2 = 250;  // Nights
    const col3 = 350;  // Price/Night
    const col4 = 450;  // Total

    // === Table Header ===
    const startY = doc.y;
    doc.rect(40, startY, 500, 25).fill(lightGray).stroke();

    doc.fillColor(gray).font("Helvetica-Bold").fontSize(12);
    doc.text("Description", col1, startY + 7);
    doc.text("Nights", col2, startY + 7);
    doc.text("Price/Night", col3, startY + 7);
    doc.text("Total", col4, startY + 7);

    // === Table Row ===
    const rowY = startY + 30;
    doc.font("Helvetica").fillColor(gray).fontSize(12);
    doc.text(`Room #${booking.room_id?.number} - ${booking.room_id?.type}`, col1, rowY);
    doc.text(`${nights}`, col2, rowY);
    doc.text(`Rs.${pricePerNight}`, col3, rowY);
    doc.text(`Rs.${totalAmount}`, col4, rowY);

    doc.moveDown(4);

    // ===== TOTALS =====
    const pending = (booking.total_amount || totalAmount) - (booking.amount_paid || 0);
    const totalsX = 350;

    doc.font("Helvetica").fontSize(12).fillColor(gray);
    doc.text(`Subtotal: Rs.${booking.total_amount || totalAmount}`, totalsX);
    doc.text(`Paid: Rs.${booking.amount_paid || 0}`, totalsX);
    doc.font("Helvetica-Bold").fillColor("black")
       .text(`Pending: Rs.${pending}`, totalsX);
    doc.moveDown(2);

    // ===== STAFF & NOTES =====
    doc.font("Helvetica").fontSize(12).fillColor(gray);
    doc.text(
      `Staff: ${booking.staff_id ? `${booking.staff_id.username} (${booking.staff_id.role})` : "Not Assigned"}`
    );
    doc.text("Payment is due within 30 days. Late payments are subject to fees.");
    doc.text("Contact: info@luxurystay.com | +92-300-0000000");

    // ===== FOOTER =====
    doc.moveDown(4);
    doc.fontSize(10).fillColor("gray").text(
      "Thank you for choosing LuxuryStay Hotel!",
      { align: "center" }
    );

    doc.end();
  });
};

// Send invoice route
router.post("/send-invoice", async (req, res) => {
  try {
    const { bookingId } = req.body;
    if (!bookingId) return res.status(400).json({ message: "bookingId is required" });

    const booking = await Booking.findById(bookingId)
      .populate("user_id", "username email phone address")
      .populate("staff_id", "username role")
      .populate("room_id", "number type price");

    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const pdfBuffer = await generateBookingPDF(booking);

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD, // Use App Password if 2FA enabled
      },
      tls: {
        rejectUnauthorized: process.env.NODE_ENV === "production", // Only check certs in production
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: booking.user_id.email,
      subject: "Luxury Stay Hotel Invoice",
      text: `Dear ${booking.user_id.username},

We are delighted to have hosted you at LuxuryStay Hotel. Attached is your invoice for your recent stay.

We hope you enjoyed your experience and look forward to welcoming you again.

Best regards,
LuxuryStay Team`,
      attachments: [
        {
          filename: `Invoice_${booking._id}.pdf`,
          content: pdfBuffer,
        },
      ],
    });

    res.json({ message: "Invoice sent successfully" });
  } catch (err) {
    console.error("Error sending invoice:", err);
    res.status(500).json({ message: "Failed to send invoice", error: err.message });
  }
});

export default router