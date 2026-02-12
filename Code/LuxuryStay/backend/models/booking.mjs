import mongoose from "mongoose";
const { Schema } = mongoose;

const bookingSchema = new Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false
    },
    number_of_guests: { type: Number, default: 1 },
    staff_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Staff (staff_id) is required"],
    },
    room_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: [true, "Room is required"],
    },
    check_in_date: {
      type: Date,
      required: [true, "Check-in date is required"],
    },
    check_out_date: {
      type: Date,
      required: [true, "Check-out date is required"],
    },
    status: {
      type: String,
      default: "pending",
    },
    payment_status: {
      type: String,
      enum: ["pending", "paid", "partial"],
      default: "pending",
    },
    payment_method: {
      type: String,
      enum: ["cash", "card", "online"],
      default: "cash",
    },
    amount_paid: { type: Number, default: 0 },
    total_amount: { type: Number, required: true },

    currentStatus:{
      type: String,
      default: "reserved"},
      
    source: {
      type: String,
 
      default: "website",
      required: true,
    },
  },
  
  { timestamps: true } // adds createdAt & updatedAt automatically
);

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
