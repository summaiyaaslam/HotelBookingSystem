import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";

const ContactPage = () => {
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowAlert(true);
    e.target.reset(); // reset form fields
    setTimeout(() => setShowAlert(false), 3000); // hide after 3 seconds
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-[#e0f7f7] to-[#f0f7f8] py-16 px-4 lg:px-20 relative">

        {/* Alert */}
        <AnimatePresence>
          {showAlert && (
            <motion.div
              className="absolute bottom-8 transform -translate-x-1/2 bg-[#20b2aa] text-white px-6 py-3 rounded-lg shadow-lg z-50 text-center"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              Thank you for contacting us! We will get back to you soon.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-[#20b2aa] to-[#1b9991] mb-2 pt-5">
            Get In Touch
          </h2>
          <p className="text-gray-600">
            Feel free to contact us! Submit your queries and we will get back to you as soon as possible.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: <FaMapMarkerAlt className="text-[#20b2aa] text-3xl mb-2" />,
              text: "Clifton, Karachi, Pakistan",
              gradient: "bg-gradient-to-br from-[#f0f7f8] to-[#dff6f7]",
              textColor: "text-gray-700",
            },
            {
              icon: <FaPhone className="text-3xl mb-2" />,
              text: "+92 300 1234567",
              gradient: "bg-gradient-to-br from-[#20b2aa] to-[#1b9991]",
              textColor: "text-white",
            },
            {
              icon: <FaEnvelope className="text-[#20b2aa] text-3xl mb-2" />,
              text: "info@luxurystay.pk",
              gradient: "bg-gradient-to-br from-[#f0f7f8] to-[#dff6f7]",
              textColor: "text-gray-700",
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              className={`flex flex-col items-center justify-center p-6 rounded-xl shadow-lg cursor-pointer ${card.gradient}`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 30px rgba(0,0,0,0.2)" }}
            >
              {card.icon}
              <p className={`text-center font-semibold ${card.textColor}`}>{card.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact Form */}
        <motion.div
          className="max-w-4xl mx-auto rounded-xl shadow-xl p-8 bg-white"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Send Us Message
          </h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#20b2aa] shadow-md hover:shadow-lg transition"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#20b2aa] shadow-md hover:shadow-lg transition"
              required
            />
            <input
              type="text"
              placeholder="Phone"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#20b2aa] shadow-md hover:shadow-lg transition"
            />
            <select className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#20b2aa] shadow-md hover:shadow-lg transition">
              <option value="">Subject</option>
              <option value="inquiry">General Inquiry</option>
              <option value="booking">Booking</option>
              <option value="feedback">Feedback</option>
            </select>
            <textarea
              className="md:col-span-2 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#20b2aa] shadow-md hover:shadow-lg resize-none transition"
              rows="5"
              placeholder="Write Message..."
              required
            ></textarea>
            <motion.button
              type="submit"
              className="md:col-span-2 bg-gradient-to-r from-[#20b2aa] to-[#1b9991] text-white font-semibold py-3 rounded-lg shadow-lg"
              whileHover={{ scale: 1.05, y: -3, boxShadow: "0 15px 25px rgba(0,0,0,0.3)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Submit
            </motion.button>
          </form>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default ContactPage;
