// models/Review.js
import mongoose from "mongoose";
const { Schema } = mongoose;


const reviewSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    
    },
    role: {
      type: String,
      default: "Guest",
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

const Review = mongoose.model("Review", reviewSchema);
export default Review;
