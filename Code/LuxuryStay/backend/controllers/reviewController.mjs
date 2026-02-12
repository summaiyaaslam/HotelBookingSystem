import Review from "../models/review.mjs"; // review model import

// Get all reviews
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find();
    if (reviews.length > 0) {
      res.json({ msg: "Showing all reviews", myReviews: reviews });
    } else {
      res.status(404).json({ msg: "No reviews found" });
    }
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

// Add a review
const addReview = async (req, res) => {
  try {
    let newReview = {
      name: req.body.name,
      email: req.body.email,
      role: req.body.role,
      rating: req.body.rating,
      avatar: req.body.avatar,
      message: req.body.message,
    };
    const addedReview = await Review.create(newReview);
    if (addedReview) {
      res.json({ msg: "Review added!", addedReview: addedReview });
    } else {
      res.status(404).json({ msg: "Failed to add review" });
    }
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

// Edit a review
const editReview = async (req, res) => {
  try {
    const { id } = req.params;
    let updatedReview = {
      name: req.body.name,
      email: req.body.email,
      role: req.body.role,
      rating: req.body.rating,
      avatar: req.body.avatar,
      message: req.body.message,
    };
    const editedReview = await Review.updateOne({ _id: id }, updatedReview);
    if (editedReview) {
      res.json({ msg: "Review updated!", updatedReview: updatedReview });
    } else {
      res.status(404).json({ msg: "Failed to update review" });
    }
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

// Delete a review
const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedReview = await Review.deleteOne({ _id: id });
    if (deletedReview.deletedCount > 0) {
      res.json({ msg: "Review deleted successfully" });
    } else {
      res.status(404).json({ msg: "Review not found" });
    }
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

const reviewController = { getAllReviews, addReview, deleteReview, editReview };
export default reviewController;
