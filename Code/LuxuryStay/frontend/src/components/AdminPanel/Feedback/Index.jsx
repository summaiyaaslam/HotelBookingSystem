import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { XMarkIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/solid";
import toast, { Toaster } from "react-hot-toast";
import AdminNav from "../AdminNav/Index";
import AdminFooter from "../Footer/Index";

const FeedbackPage = () => {
  const [reviews, setReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Guest",
    rating: 1,
    message: "",
  });

  const fetchReviews = async () => {
    try {
      const res = await axios.get("http://localhost:3000/reviews");
      setReviews(res.data.myReviews || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch reviews");
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleEditReview = async (e) => {
    e.preventDefault();
    if (!editingReview) return;
    try {
      await axios.put(
        `http://localhost:3000/editreview/${editingReview._id}`,
        formData,
        { headers: { "Content-Type": "application/json" } }
      );
      toast.success("Review updated!");
      setEditingReview(null);
      fetchReviews();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update review");
    }
  };

  const handleDeleteReview = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <span>Are you sure you want to delete this review?</span>
        <div className="flex justify-end gap-2 mt-2">
          <button
            onClick={async () => {
              try {
                await axios.delete(`http://localhost:3000/deletereview/${id}`);
                toast.success("Review deleted!");
                fetchReviews();
              } catch (err) {
                toast.error("Failed to delete review");
              }
              toast.dismiss(t.id);
            }}
            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
          >
            No
          </button>
        </div>
      </div>
    ));
  };

  const openEditModal = (review) => {
    setEditingReview(review);
    setFormData({
      name: review.name,
      email: review.email,
      role: review.role,
      rating: review.rating,
      message: review.message,
    });
  };

  return (<>
    <AdminNav>
      <div className="p-6 space-y-6">
        <Toaster position="top-center" />
        <h1 className="font-heading text-4xl font-bold text-teal-700 mb-4">Guest Reviews</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {reviews.map((review) => (
              <motion.div
                key={review._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.12)" }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition relative"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <motion.div
                      className="w-10 h-10 rounded-full bg-[#20b2aa] flex items-center justify-center text-white font-bold text-lg"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 150 }}
                    >
                      {review.name[0].toUpperCase()}
                    </motion.div>
                    <h2 className="font-bold text-lg">{review.name}</h2>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(review)}
                      className="text-blue-600 hover:text-blue-800 transition"
                    >
                      <PencilIcon className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteReview(review._id)}
                      className="text-red-600 hover:text-red-800 transition"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <p className="mt-2">{review.message}</p>
                <div className="mt-2 flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill={i < review.rating ? "#20b2aa" : "#e2e8f0"}
                      className="w-5 h-5"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.39 2.464a1 1 0 00-.364 1.118l1.286 3.958c.3.921-.755 1.688-1.54 1.118l-3.39-2.464a1 1 0 00-1.175 0l-3.39 2.464c-.784.57-1.838-.197-1.539-1.118l1.286-3.958a1 1 0 00-.364-1.118L2.047 9.385c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.958z" />
                    </motion.svg>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Edit Review Modal */}
        <AnimatePresence>
          {editingReview && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md relative"
              >
                <button
                  onClick={() => setEditingReview(null)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-bold text-[#20b2aa] mb-4">Edit Review</h2>

                <form onSubmit={handleEditReview} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border px-4 py-2 rounded-lg"
                    required
                  />
                  <textarea
                    placeholder="Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border px-4 py-2 rounded-lg"
                    required
                  />
                  <input
                    type="number"
                    min="1"
                    max="5"
                    placeholder="Rating"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                    className="w-full border px-4 py-2 rounded-lg"
                    required
                  />
                  <div className="flex justify-end gap-4">
                    <button
                      type="button"
                      onClick={() => setEditingReview(null)}
                      className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#20b2aa] text-white hover:bg-[#159c91] transition"
                    >
                      Update Review
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AdminNav>
    
    </>
  );
};

export default FeedbackPage;
