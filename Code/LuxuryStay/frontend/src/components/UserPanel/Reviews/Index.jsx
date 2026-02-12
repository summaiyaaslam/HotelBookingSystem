import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [current, setCurrent] = useState(0);
  const [form, setForm] = useState({
    name: "",
    rating: 0,
    message: "",
    role: "Guest"
  });

  // Fetch reviews
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get("http://localhost:3000/reviews");
        setReviews(res.data.myReviews || []);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch reviews!");
      }
    };
    fetchReviews();
  }, []);

  // Auto-slide reviews
  useEffect(() => {
    const interval = setInterval(() => {
      if (reviews.length > 0) setCurrent((prev) => (prev + 1) % reviews.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [reviews]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleStarClick = (star) => {
    setForm({ ...form, rating: star });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/addreview", form);
      setReviews([...reviews, res.data.addedReview]);
      toast.success("Thankyou for your review!");
      setForm({ name: "", rating: 0, message: "", role: "Guest" });
    } catch (error) {
      console.error(error);
      toast.error("Failed to add review!");
    }
  };

  return (<>
  <Navbar/>
   <section className="py-24 bg-[#f0f7f8]">
      <Toaster position="top-right" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left: Carousel */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-[#20b2aa] mb-6">
              What Our Guests Say!
            </h2>
            {reviews.length > 0 && reviews[current] && (
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={reviews[current].id}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.8 }}
                    className="bg-white rounded-xl p-8 shadow-md max-w-xl mx-auto relative"
                  >
                    {/* Name and avatar */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-[#20b2aa] text-white flex items-center justify-center font-bold text-lg">
                        {reviews[current].name?.[0] || "G"}
                      </div>
                      <div className="text-left">
                        <h5 className="font-semibold text-gray-900">{reviews[current].name}</h5>
                      </div>
                      
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-4 text-[#20b2aa] text-lg">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span key={i}>
                          {i < reviews[current].rating ? "★" : "☆"}
                        </span>
                      ))}
                    </div>

                    {/* Message */}
                    <p className="text-gray-700 text-left">{reviews[current].message}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex justify-center gap-4 mt-6">
                  {reviews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrent(index)}
                      className={`w-3 h-3 rounded-full transition ${
                        current === index ? "bg-[#20b2aa]" : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Review Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="flex-1 bg-white p-8 rounded-xl shadow-md grid gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h3 className="text-2xl font-semibold text-[#20b2aa] mb-4">
              Submit Your Thoughts
            </h3>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
              required
            />

            {/* Outline stars */}
            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  className={`text-3xl cursor-pointer ${
                    form.rating > i ? "text-[#20b2aa]" : "text-gray-400"
                  }`}
                  onClick={() => handleStarClick(i + 1)}
                >
                  {form.rating > i ? "★" : "☆"}
                </span>
              ))}
              <span className="ml-2 text-gray-700">{form.rating}/5</span>
            </div>

            <textarea
              name="message"
              placeholder="Your Review Message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
              required
            />

            <motion.button
              type="submit"
              className="bg-[#20b2aa] text-white font-semibold py-3 rounded-lg mt-2 hover:scale-105 transition"
              whileHover={{ scale: 1.05 }}
            >
              Submit Review
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section><Footer/></>
  );
};

export default Reviews;
