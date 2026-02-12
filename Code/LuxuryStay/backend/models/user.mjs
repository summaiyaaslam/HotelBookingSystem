import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
  username: { type: String, required: [true, "username is Required"] },
  email: { type: String, match: /.+@.+\..+/, required: [true, "email is required"] },
  password: { type: String, required: [true, "password is required"] },
   phone: { type: String },  
  address: { type: String },  
  profilePicture: { type: String },
  role: { type: String, default: "guest" },
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
 
  salary: { type: Number, default: 0 },
  joiningDate: { type: Date, default: Date.now },
  shiftTiming: { type: String, enum: ["Morning", "Evening", "Night"], default: "Morning" },
 });

const User = mongoose.model("User", userSchema);
export default User;
