import Booking from "../models/booking.mjs";
import Notification from "../models/notification.mjs";
import User from "../models/user.mjs";
import Room from "../models/room.mjs";


const getAllBooking = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user_id", "username email role phone address ")   // guest info
      .populate("staff_id", "username email role address shiftTiming")        // staff info
      .populate("room_id", "number type price");    // room info

    if (!bookings || bookings.length === 0) {
      return res.status(404).json({ msg: "No booking found" });
    }

    res.json({ msg: "Showing all Booking", bookings });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ msg: error.message });
  }
};

const getBookingById = async (req, res) => {
  try {
    const id = req.params.id;

    // populate guest(user), staff, and room details
    const booking = await Booking.findOne({ _id: id })
      .populate("user_id", "username email role phone address")
      .populate("staff_id", "username email role address shiftTiming")
      .populate("room_id", "number type price");

    if (booking) {
      res.json({ msg: "Booking Found!", booking });
    } else {
      res.status(404).json({ msg: "No booking found" });
    }
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const addBooking=async (req,res)=>{
   try {
     let newBooking ={
      user_id : req.body.user_id,
    staff_id: req.body.staff_id,
      room_id: req.body.room_id,
      check_in_date: req.body.check_in_date,
      check_out_date: req.body.check_out_date,
      status: req.body.status || "pending",
      number_of_guests: req.body.number_of_guests || 1,
      payment_status: req.body.payment_status || "pending",
      payment_method: req.body.payment_method || "cash",
      amount_paid: req.body.amount_paid || 0,
      total_amount: req.body.total_amount,
      source: req.body.source,
      currentStatus: req.body.currentStatus || "reserved"
         
      
     }
     const addBooking= await Booking.insertOne(newBooking);
   if(addBooking){

     // ✅ Room ko occupied kar do
      await Room.findByIdAndUpdate(req.body.room_id, { status: "occupied" });

      // ✅ User & Room find
      const user = await User.findById(req.body.user_id);
      const room = await Room.findById(req.body.room_id);

      // ✅ Notification create (extra feature)
      await Notification.create({
        user_id: req.body.user_id,
        message: ` ${user?.username} booked Room #${room?.number}, please approve it.`,
        recipient_type: "admin"
      });

      await Notification.create({
  recipient_type: "manager",
  user_id: req.body.user_id,
  message: `${user?.username} booked Room #${room?.number}, pending manager approval.`,
});
   res.json({msg: "Booking added!", addedBooking:addBooking})
   
}else{
   res.status(404).json({msg: "failed to  booked "})

   }}catch (error){
      res.status(500).json({msg:error})
   }
}


const editBooking = async (req, res) => {
  try {
    const id = req.params.id;

    // ✅ sirf wahi fields lo jo aaye hain req.body me
    const updates = { ...req.body };

    // ✅ update karo
    const editBooking = await Booking.findByIdAndUpdate(id, updates, {
      new: true,
    }).populate("room_id user_id staff_id"); // saari details wapas bhejo

    if (!editBooking) {
      return res.status(404).json({ msg: "Booking not found" });
    }

    // ✅ Notification banao agar status change hua
    let message = "";
    if (updates.status === "approved") {
      message = `Your booking for Room #${editBooking.room_id?.number} has been approved ✅`;
    } else if (updates.status === "cancelled") {
      message = `Your booking for Room #${editBooking.room_id?.number} has been cancelled ❌`;
    }

    if (message) {
      await Notification.create({
        user_id: editBooking.user_id,
        recipient_type: "user",
        message,
        is_read: false,
      });
    }

    res.json({ msg: "Booking updated!", updatedBooking: editBooking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error", error });
  }
};




const deleteBooking = async (req, res) => {
  try {
    const id = req.params.id; // booking ID

    // 1️⃣ Pehle booking fetch karo
    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ msg: "Booking not found" });

    // 2️⃣ Room status update karo
    await Room.findByIdAndUpdate(booking.room_id, { status: "Available" });

    // 3️⃣ Booking delete karo
    await Booking.deleteOne({ _id: id });

    res.json({ msg: "Booking deleted & room status updated!" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const bookingController ={getAllBooking,addBooking,editBooking,deleteBooking,getBookingById}
export default bookingController

