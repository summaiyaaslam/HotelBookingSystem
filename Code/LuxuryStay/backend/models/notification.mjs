
import mongoose from "mongoose";
const { Schema } = mongoose;

const notificationSchema = new Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    is_read: {
      type: Boolean,
      default: false,
    },
      recipient_type: { type: String, enum: ["admin", "user","manager","housekeeping"], required: true }, // ✅ naya field

  },
  { timestamps: true } // createdAt & updatedAt automatic aayenge
);
 

const Notification = mongoose.model("Notification", notificationSchema);
export default Notification;