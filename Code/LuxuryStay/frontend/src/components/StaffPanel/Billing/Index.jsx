// BillingWithInvoice.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { UserIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";
import StaffNav from "../StaffNav/Index";
import toast, { Toaster } from "react-hot-toast";
import jsPDF from "jspdf";

const Billings= () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:3000/bookings");
        const approved = (res.data.bookings || []).filter(
          (b) => b.status === "approved"
        );
        setBookings(approved);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load billing data");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);


 

const handleDownloadPDF = (booking) => {
  const doc = new jsPDF("p", "pt", "a4");
  const margin = 40;
  let y = 40;
  const lineHeight = 20;

  const seagreen = "#20b2aa";
  const gray = "#4a4a4a";
  const lightGray = "#f5f5f5";

  // Header: LS circle + Hotel Name
  doc.setFillColor(seagreen);
  doc.rect(margin, y, 50, 50, "F"); 
  doc.setTextColor("white");
  doc.setFontSize(20);
  doc.text("LS", margin + 25, y + 32, { align: "center", baseline: "middle" });

  doc.setTextColor(gray);
  doc.setFontSize(16);
  doc.setFont(undefined, "bold");
  doc.text("LuxuryStay", margin + 70, y + 32);
  y += 60;

  // Invoice Info with labels
  doc.setFont(undefined, "bold");
  doc.setFontSize(18);
  doc.text("INVOICE", margin, y);
  doc.setFont(undefined, "normal");
  doc.setFontSize(12);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, margin, y + lineHeight);
  doc.text(`Invoice #: INV${booking._id}`, margin, y + lineHeight * 2);
  y += lineHeight * 3 + 10;

  // Bill To section with labels
  doc.setDrawColor(200);
  doc.setLineWidth(1);
  doc.line(margin, y, 550, y);
  y += 10;

  doc.setFont(undefined, "bold");
  doc.setFontSize(14);
  doc.text("Bill To:", margin, y);
  y += lineHeight;

  doc.setFont(undefined, "normal");
  doc.text(`Name: ${booking.user_id?.username || "N/A"}`, margin, y);
  y += lineHeight;
  doc.text(`Address: ${booking.user_id?.address || "N/A"}`, margin, y);
  y += lineHeight;
  doc.text(`Phone: ${booking.user_id?.phone || "N/A"}`, margin, y);
  y += lineHeight;
  doc.text(`Email: ${booking.user_id?.email || "N/A"}`, margin, y);
  y += lineHeight + 10;

  // Stay Details Table with headings
  const checkIn = new Date(booking.check_in_date);
  const checkOut = new Date(booking.check_out_date);
  const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
  const pricePerNight = booking.room_id?.price || 0;
  const totalAmount = nights * pricePerNight;

  doc.setFillColor(lightGray);
  doc.rect(margin, y, 500, lineHeight, "F");
  doc.setFont(undefined, "bold");
  doc.text("Description", margin + 5, y + 15);
  doc.text("Nights", margin + 250, y + 15);
  doc.text("Price/Night", margin + 330, y + 15);
  doc.text("Total", margin + 430, y + 15);
  y += lineHeight;

  doc.setFont(undefined, "normal");
  doc.text(`Room: #${booking.room_id?.number} - ${booking.room_id?.type}`, margin + 5, y + 15);
  doc.text(`${nights}`, margin + 250, y + 15);
  doc.text(`Rs.${pricePerNight}`, margin + 330, y + 15);
  doc.text(`Rs.${totalAmount}`, margin + 430, y + 15);
  y += lineHeight + 10;

  // Totals with labels
  doc.text(`Subtotal: Rs.${booking.total_amount || totalAmount}`, 400, y);
  y += lineHeight;
  doc.text(`Paid: Rs.${booking.amount_paid || 0}`, 400, y);
  y += lineHeight;
  const pending = (booking.total_amount || totalAmount) - (booking.amount_paid || 0);
  doc.setFont(undefined, "bold");
  doc.text(`Pending: Rs.${pending}`, 400, y);
  y += lineHeight + 20;

  // Footer with Staff and Contact labels
  doc.setFont(undefined, "normal");
  doc.text(
    `Staff: ${
      booking.staff_id
        ? `${booking.staff_id.username} (${booking.staff_id.role})`
        : "Not Assigned"
    }`,
    margin,
    y
  );
  y += lineHeight;
  doc.text("Payment is due within 30 days. Late payments are subject to fees.", margin, y);
  y += lineHeight;
  doc.text("Contact: info@LuxuryStay.com | +92-300-0000000", margin, y);

  // Save PDF
  doc.save(`Invoice_${booking._id}.pdf`);
};


 const handleSendInvoice = async (bookingId) => {
    try {
      toast.loading("Sending invoice...");
      await axios.post("http://localhost:3000/send-invoice", { bookingId });
      toast.dismiss();
      toast.success("Invoice sent successfully!");
    } catch (err) {
      toast.dismiss();
      toast.error("Failed to send invoice");
      console.error(err);
    }
  };



  return (
    <StaffNav>
      <Toaster position="top-center" />
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-[#20b2aa] mb-6"
      >
        Billing & Payments
      </motion.h2>

      {loading ? (
        <p className="text-gray-600">Loading billing data...</p>
      ) : bookings.length === 0 ? (
        <p className="text-gray-500">No approved bookings found.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-lg rounded-2xl">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-[#20b2aa] to-[#2e8b57] text-white">
                <th className="px-6 py-3 text-left">Guest</th>
                <th className="px-6 py-3 text-left">Check-In</th>
                <th className="px-6 py-3 text-left">Check-Out</th>
                <th className="px-6 py-3 text-left">Payment Status</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, idx) => {
                const totalAmount = booking.total_amount || 0;
                const paid = booking.amount_paid || 0;
                const pending = totalAmount - paid;

                return (
                  <motion.tr
                    key={booking._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-[#e6f7f7] transition"
                  >
                    <td className="px-6 py-3 border-b text-gray-700   items-center gap-2">
                      <UserIcon className="w-5 h-5 text-[#20b2aa]" />
                      {booking.user_id?.username || "N/A"}
                    </td>

                    <td className="px-6 py-3 border-b   items-center gap-1 text-gray-600">
                      <CalendarDaysIcon className="w-4 h-4 text-[#20b2aa]" />
                      {new Date(booking.check_in_date).toLocaleDateString()}
                    </td>

                    <td className="px-6 py-3 border-b   items-center gap-1 text-gray-600">
                      <CalendarDaysIcon className="w-4 h-4 text-[#20b2aa]" />
                      {new Date(booking.check_out_date).toLocaleDateString()}
                    </td>

                    <td className="px-6 py-3 border-b">
                      <span
                        className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                          pending > 0
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {pending > 0 ? "Pending" : "Paid"}
                      </span>
                    </td>

                    <td className="px-6 py-3 border-b">
                      <button
                        className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#20b2aa] to-[#2e8b57] text-white hover:scale-105 transition"
                        onClick={() => {
                          setSelectedBooking(booking);
                          setModalOpen(true);
                        }}
                      >
                        View Invoice
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
   {/* Invoice Modal */}
{modalOpen && selectedBooking && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start overflow-y-auto z-50 pt-10 pb-10">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="bg-white rounded-xl shadow-lg p-8 max-w-3xl w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <div className="h-10 w-10 mr-3 flex items-center justify-center bg-[#20b2aa] rounded-full text-white font-bold text-lg">
  LS
</div>

          <div className="text-gray-700 font-semibold text-lg">
            Luxury Stay
          </div>
        </div>
        <div className="text-gray-700 text-right">
          <div className="font-bold text-xl mb-2">INVOICE</div>
          <div className="text-sm">
            Date: {new Date().toLocaleDateString()}
          </div>
          <div className="text-sm">Invoice #: INV{selectedBooking._id}</div>
        </div>
      </div>

      {/* Bill To */}
      <div className="border-b-2 border-gray-300 pb-6 mb-6">
        <h2 className="text-2xl font-bold mb-3">Bill To:</h2>
        <div className="text-gray-700 mb-1 font-bold uppercase">{selectedBooking.user_id?.username}</div>
        <div className="text-gray-700 mb-1">{selectedBooking.user_id?.address}</div>
        <div className="text-gray-700 mb-1">{selectedBooking.user_id?.phone}</div>
        <div className="text-gray-700">{selectedBooking.user_id?.email}</div>
      </div>

      {/* Table: Stay Details */}
      <table className="w-full text-left mb-6">
        <thead>
          <tr>
            <th className="text-gray-700 font-bold uppercase py-2">Description</th>
            <th className="text-gray-700 font-bold uppercase py-2">Nights</th>
            <th className="text-gray-700 font-bold uppercase py-2">Price/Night</th>
            <th className="text-gray-700 font-bold uppercase py-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {(() => {
            const checkIn = new Date(selectedBooking.check_in_date);
            const checkOut = new Date(selectedBooking.check_out_date);
            const nights = Math.ceil(
              (checkOut - checkIn) / (1000 * 60 * 60 * 24)
            );
            const pricePerNight = selectedBooking.room_id?.price || 0;
            const total = nights * pricePerNight;

            return (
              <tr>
                <td className="py-4 text-gray-700">
                  Room #{selectedBooking.room_id?.number} - {selectedBooking.room_id?.type}
                </td>
                <td className="py-4 text-gray-700">{nights}</td>
                <td className="py-4 text-gray-700">Rs.{pricePerNight}</td>
                <td className="py-4 text-gray-700 font-semibold">Rs.{total}</td>
              </tr>
            );
          })()}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-2">
        <div className="text-gray-700 mr-3">Subtotal:</div>
        <div className="text-gray-700 font-semibold">
          Rs.{selectedBooking.total_amount || 0}
        </div>
      </div>
      <div className="flex justify-end mb-2">
        <div className="text-gray-700 mr-3">Paid:</div>
        <div className="text-gray-700 font-semibold">
          Rs.{selectedBooking.amount_paid || 0}
        </div>
      </div>
      <div className="flex justify-end mb-6">
        <div className="text-gray-700 mr-3">Pending:</div>
        <div className="text-gray-700 font-bold text-lg">
          Rs.{(selectedBooking.total_amount || 0) - (selectedBooking.amount_paid || 0)}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t-2 border-gray-300 pt-6">
        <p className="text-gray-700 mb-2">
          Staff: {selectedBooking.staff_id ? `${selectedBooking.staff_id.username} (${selectedBooking.staff_id.role})` : "Not Assigned"}
        </p>
        <p className="text-gray-700 mb-2">
          Payment is due within 30 days. Late payments are subject to fees.
        </p>
        <p className="text-gray-700 mb-2">
          Contact: info@LuxuryStay.com | +92-300-0000000
        </p>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-4 justify-end">
          <button
            className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600"
            onClick={() => handleDownloadPDF(selectedBooking)}
          >
            Download PDF
          </button>
      <button
  onClick={() => handleSendInvoice(selectedBooking._id)}
  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
>
  Send Invoice
</button>


          <button
            className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
            onClick={() => setModalOpen(false)}
          >
            Close
          </button>
        </div>
      </div>
    </motion.div>
  </div>
)}

    </StaffNav>
  );
};

export default Billings;
