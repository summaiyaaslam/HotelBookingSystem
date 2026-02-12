import mongoose from "mongoose";

const { Schema } = mongoose;

const roomSchema = new Schema({
  number: { 
    type: Number,
    required: [true, "Room number is required"],
    unique: true, // each room number should be unique
  },
  type: {
    type: String,
    required: [true, "Room type is required"],
    enum: ["single", "double", "suite"], // optional: restrict to valid types
  },
  status: {
    type: String,
    required: true,
    default: "Available",
  },
  price: {
    type: String,
    required: [true, "Room price is required"],
  },
   description: {
    type: String,  
        required: [true, "Room description is required"],
  
  },
 images: [
    {
      type: String, // har ek image ka path/url
      default: "",
    }
  ],
  

});

const Room = mongoose.model("Room", roomSchema);

export default Room;
