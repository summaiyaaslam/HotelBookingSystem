import mongoose from "mongoose";
const { Schema } = mongoose;

const taskSchema = new Schema({
  roomId: {
    type: Schema.Types.ObjectId,
    ref: "Room", // reference to Room schema
    required: true,
  },
  taskType: {
    type: String,
     required: true,
  },
  priority: {
    type: String,
    default: "normal",
  },
  description: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    default: "pending",
  },
  assignedTo: {
    type: Schema.Types.ObjectId,
    ref: "User", // housekeeping/maintenance staff ka userId
    required: true,
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User", // manager ya jo bhi task create kare
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  completedAt: {
    type: Date,
    default: null,
  },
});

const Task = mongoose.model("Task", taskSchema);
export default Task;
