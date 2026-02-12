import { useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { FaWifi, FaSwimmer, FaDumbbell, FaConciergeBell, FaUtensils, FaSpa, FaCar, FaTv, FaBed, FaBath, FaSnowflake, FaCoffee, FaParking, FaShieldAlt, FaWind } from "react-icons/fa";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";

// Gallery images
const GALLERY = [
  "https://i.pinimg.com/736x/e6/30/db/e630db9e931df9ea09a6090cf5dbfa89.jpg",
  "https://i.pinimg.com/1200x/12/49/7d/12497d0d0d6ff262dac8a6ff6939497e.jpg",
  "https://i.pinimg.com/1200x/c3/7e/56/c37e56019791791056147c87280426e5.jpg",
  "https://i.pinimg.com/1200x/a1/c6/2b/a1c62b0cd380259c76620237723530b9.jpg",
  "https://i.pinimg.com/1200x/75/46/45/754645bd1b403b9da1aa875991807a77.jpg",
  "https://i.pinimg.com/1200x/2d/41/8f/2d418f76947946d5b7a78dc046191b4e.jpg"
];

// Facilities
const FACILITIES = [
  { icon: <FaWifi size={32} className="text-[#20b2aa] mx-auto" />, name: "Free WiFi" },
  { icon: <FaSwimmer size={32} className="text-[#20b2aa] mx-auto" />, name: "Infinity Pool" },
  { icon: <FaDumbbell size={32} className="text-[#20b2aa] mx-auto" />, name: "Gym & Fitness" },
  { icon: <FaConciergeBell size={32} className="text-[#20b2aa] mx-auto" />, name: "24/7 Concierge" },
  { icon: <FaUtensils size={32} className="text-[#20b2aa] mx-auto" />, name: "Fine Dining" },
  { icon: <FaSpa size={32} className="text-[#20b2aa] mx-auto" />, name: "Spa & Wellness" },
  { icon: <FaCar size={32} className="text-[#20b2aa] mx-auto" />, name: "Valet Parking" },
  { icon: <FaTv size={32} className="text-[#20b2aa] mx-auto" />, name: "Smart TV" },
  { icon: <FaBed size={32} className="text-[#20b2aa] mx-auto" />, name: "Luxury Beds" },
  { icon: <FaBath size={32} className="text-[#20b2aa] mx-auto" />, name: "Modern Bathroom" },
  { icon: <FaSnowflake size={32} className="text-[#20b2aa] mx-auto" />, name: "Air Conditioning" },
  { icon: <FaCoffee size={32} className="text-[#20b2aa] mx-auto" />, name: "Coffee Maker" },
  { icon: <FaParking size={32} className="text-[#20b2aa] mx-auto" />, name: "Parking Space" },
  { icon: <FaShieldAlt size={32} className="text-[#20b2aa] mx-auto" />, name: "24/7 Security" },
  { icon: <FaWind size={32} className="text-[#20b2aa] mx-auto" />, name: "Sea Breeze Ventilation" },
];

const Home = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(`Thank you, ${name || "Guest"}! We will contact you at ${email || phone}.`);
    setName(""); setEmail(""); setPhone(""); setMessage("");
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 scroll-smooth">
      <Navbar />
      <Toaster position="top-right" />

      {/* Hero Section */}
      <section id="home" className="relative pt-16 h-[100vh] overflow-hidden">
        <img
          src="https://plus.unsplash.com/premium_photo-1672097247893-4f8660247b1f?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Hotel Front"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#e0f7f5]/80 via-transparent to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-5xl md:text-7xl font-heading font-extrabold drop-shadow-lg"
          >
            LuxuryStay
          </motion.h1>
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 inline-flex items-center rounded-2xl bg-[#20b2aa] text-white px-6 py-3 text-lg font-semibold shadow hover:bg-[#1b9991] transition font-navlinks "
          >
            Book Now
          </motion.a>
        </div>
        
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="pt-32 pb-16 md:pb-24 relative bg-gradient-to-b from-[#e0f7f5] to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-heading font-bold mb-12 text-center text-gray-900"
          >
            Gallery
          </motion.h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {GALLERY.map((src, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="relative overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 hover:-translate-y-1 transition-transform duration-500 bg-white group"
              >
                <img
                  src={src}
                  alt={`Room ${idx + 1}`}
                  className="h-72 w-full object-cover"
                />
                {/* Shine Effect */}
                <div className="absolute top-0 left-[-75%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] transition-all duration-700 group-hover:left-[125%] pointer-events-none"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-16 md:py-24 relative bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl  font-heading font-bold mb-12 text-center"
          >
            Our Facilities
          </motion.h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {FACILITIES.map((fac, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="relative flex flex-col items-center text-center p-6 rounded-2xl shadow-lg bg-white transform hover:scale-105 hover:-translate-y-1 transition-transform duration-500 group"
              >
                {fac.icon}
                <p className="mt-2 text-gray-700 font-medium font-subheading">{fac.name}</p>
                {/* Shine */}
                <div className="absolute top-0 left-[-75%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] transition-all duration-700 group-hover:left-[125%] pointer-events-none"></div>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-b from-white to-[#e0f7f5] pointer-events-none" />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 relative bg-[#e0f7f5]">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-8 relative z-10">
          <div className="rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 hover:-translate-y-1 transition duration-500 group">
            <img
              src="https://i.pinimg.com/736x/3f/f9/13/3ff9133503408983af266a5a51af6678.jpg"
              alt="Luxury Room"
              className="h-90 w-full object-cover"
            />
            <div className="absolute top-0 left-[-75%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] transition-all duration-700 group-hover:left-[125%] pointer-events-none"></div>
          </div>
          <div className="bg-white rounded-3xl border border-gray-200 p-6 md:p-8 shadow-sm">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-2xl font-bold mb-2 font-heading"
            >
              Contact Us
            </motion.h3>
            <p className="text-gray-600 mb-4">For reservations and inquiries, please fill out the form below.</p>
            <form
              onSubmit={(e) => { e.preventDefault(); toast.success("Message sent!"); }}
              className="space-y-4"
            >
              <input type="text" placeholder="Name" required className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]/30" />
              <input type="email" placeholder="Email" required className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]/30" />
              <input type="tel" placeholder="Phone" required className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]/30" />
              <textarea placeholder="Message" rows={4} className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]/30"></textarea>
              <button type="submit" className="w-full rounded-2xl bg-[#20b2aa] text-white px-5 py-3 text-md font-semibold shadow hover:bg-[#1b9991] transition font-navlinks">
                Send Message
              </button>
            </form>
          </div>
        </div>
        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-b from-[#e0f7f5] to-white pointer-events-none" />
      </section>

      <Footer />
    </div>
  );
};

export default Home;
