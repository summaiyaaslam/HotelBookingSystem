import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {  FaWifi, FaTv, FaSnowflake, FaUtensils, FaBath, FaPhone, FaLock, FaConciergeBell,FaDollarSign,FaBed, FaUserFriends, FaCrown  } from "react-icons/fa";
import { Link } from "react-router";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";
import toast, { Toaster } from "react-hot-toast";


const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all"); // filter state

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get("http://localhost:3000/rooms"); // apna API path
        setRooms(res.data.rooms);
      } catch (err) {
        setError("Failed to load rooms");
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  if (loading) return <p className="text-center mt-20">Loading rooms...</p>;
  if (error) return <p className="text-center mt-20 text-red-500">{error}</p>;
    const filteredRooms = rooms.filter(
    (room) => room.status === "available" && (filter === "all" || room.type.toLowerCase() === filter)
  );
  const roomTypes = ["all", "single", "double", "suite"];

  return (
    <div className="min-h-screen bg-white text-gray-900 scroll-smooth">
      <Toaster position="top-right" reverseOrder={false} />

      <Navbar />

      {/* Intro Section */}
      <section className="py-20 bg-gradient-to-r from-[#e0f7f5] to-white">
        <div className="container mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-center gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#20b2aa] mb-6">
Experience Unmatched Comfort & Style
            </h1>
            <p className="text-lg text-gray-600 mb-6">
        Step into our world of luxury rooms and suites, where modern elegance meets timeless design. Each room is crafted for relaxation, offering panoramic views, plush bedding, and personalized amenities for an unforgettable stay.

            </p>
            <a
              href="#Rooms"
              className="inline-block rounded-xl bg-[#20b2aa] text-white px-6 py-3 text-base font-semibold shadow hover:bg-[#1b9991] transition"
            >
              Explore Rooms
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <img
              src="https://i.pinimg.com/1200x/a1/c6/2b/a1c62b0cd380259c76620237723530b9.jpg"
              alt="Luxury"
              className="rounded-2xl shadow-xl"
            />
          </motion.div>
        </div>
      </section>
 

{/* Room Categories Section */}
<section className="py-16 bg-white relative">
  <div className="container mx-auto px-4 lg:px-8">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-4xl uppercase font-heading font-bold mb-12 text-center text-[#20b2aa]"
    >
    Comfort in Every Category
    </motion.h2>

    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
      {/* Single Room */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
        className="relative bg-white rounded-2xl shadow-xl overflow-hidden p-6 group"
      >
        <div className="absolute top-0 left-[-75%] w-1/2 h-full 
          bg-gradient-to-r from-transparent via-white/40 to-transparent 
          skew-x-[-25deg] transition-all duration-700 
          group-hover:left-[125%] pointer-events-none"></div>
        
        <FaBed className="text-4xl text-[#20b2aa] mb-4" />
        <h3 className="text-xl font-bold mb-2 font-subheading">Single Room</h3>
        <p className="text-gray-600 text-sm font-body">
          Perfect for solo travelers. Cozy, private and well-equipped with all essentials.
        </p>
      </motion.div>

      {/* Double Room */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
        className="relative bg-white rounded-2xl shadow-xl overflow-hidden p-6 group"
      >
        <div className="absolute top-0 left-[-75%] w-1/2 h-full 
          bg-gradient-to-r from-transparent via-white/40 to-transparent 
          skew-x-[-25deg] transition-all duration-700 
          group-hover:left-[125%] pointer-events-none"></div>
        
        <FaUserFriends className="text-4xl text-[#20b2aa] mb-4" />
        <h3 className="text-xl font-bold mb-2 font-subheading">Double Room</h3>
        <p className="text-gray-600 text-sm font-body">
          Ideal for couples or friends. Spacious with comfort and elegant design.
        </p>
      </motion.div>

      {/* Suite */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
        className="relative bg-white rounded-2xl shadow-xl overflow-hidden p-6 group"
      >
        <div className="absolute top-0 left-[-75%] w-1/2 h-full 
          bg-gradient-to-r from-transparent via-white/40 to-transparent 
          skew-x-[-25deg] transition-all duration-700 
          group-hover:left-[125%] pointer-events-none"></div>
        
        <FaCrown className="text-4xl text-[#20b2aa] mb-4" />
        <h3 className="text-xl font-bold mb-2 font-subheading">Suite</h3>
        <p className="text-gray-600 text-sm font-body">
          Luxury redefined. Enjoy large space, premium facilities, and stunning views.
        </p>
      </motion.div>
    </div>
  </div>

  {/* Gradient to next section */}
  <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-b from-white to-[#e0f7f5] pointer-events-none" />
</section>

 {/* Filter Buttons */}
      <section className="py-6 bg-gradient-to-b from-[#e0f7f5] to-white">
        <div className="container mx-auto px-4 lg:px-8 flex justify-center gap-4 flex-wrap">
          {roomTypes.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-xl font-semibold transition ${
                filter === type
                  ? "bg-[#20b2aa] text-white shadow-md"
                  : "bg-white text-[#20b2aa] border border-[#20b2aa] hover:bg-[#20b2aa] hover:text-white"
              }`}
            >
              {type === "all" ? "All Rooms" : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </section>

   {/* Rooms List */}
      <section className="py-10 bg-gradient-to-b from-[#e0f7f5] to-white" id="Rooms">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-heading uppercase font-bold mb-12 text-center text-[#20b2aa]"
          >
            Available Rooms
          </motion.h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
            {filteredRooms.map((room, idx) => (
              <motion.div
                key={room._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="relative bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 hover:-translate-y-1 transition duration-500 group"
              >
                {/* Room Image */}
                {room.images && room.images.length > 0 ? (
                  <img
                    src={room.images[0] ? `http://localhost:3000${room.images[0]}` : "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?w=740&q=80"}
                    alt={room.type}
                    className="h-56 w-full object-cover"
                  />
                ) : (
                  <div className="h-56 w-full flex items-center justify-center bg-gray-200">
                    <span className="text-gray-500">No Image</span>
                  </div>
                )}

                {/* Shine Effect */}
                <div className="absolute top-0 left-[-75%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] transition-all duration-700 group-hover:left-[125%] pointer-events-none"></div>

                {/* Room Info */}
                <div className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xl font-paragraph font-bold capitalize text-[#20b2aa]">{room.type}</h3>
                    <p className={`text-md font-body font-medium ${room.status === "available" ? "text-green-600" : "text-red-500"}`}>
                      {room.status}
                    </p>
                  </div>

                  <div className="flex justify-between gap-6">
                    <div className="flex-1 text-left self-start">
                      <p className="text-gray-700 text-md leading-relaxed font-body">{room.description}</p>
                    </div>

                    <div className="flex flex-col gap-2 min-w-[140px] text-right">
                   <p className="text-lg font-semibold text-gray-900 flex items-center justify-end gap-1">
  <span className="text-[#20b2aa] font-bold">₨</span> {room.price}
</p>

                      <p className="text-sm text-gray-500 font-body">Room #{room.number}</p>
                    <button
  onClick={() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      // user logged in → navigate to room detail
      window.location.href = `/viewroomdetail/${room._id}`;
    } else {
      // user not logged in → show toast
      toast(
        <div className="p-2">
          <p className="text-[#20b2aa] font-semibold mb-2">
            Please login to book a room
          </p>
          <Link
            to="/login"
            className="px-3 py-1 rounded-lg bg-[#20b2aa] text-white text-sm hover:bg-[#1b9991]"
          >
            Go to Login
          </Link>
        </div>,
        {
          duration: 4000,
          style: {
            background: "#e6f7f6",
            border: "1px solid #20b2aa",
            borderRadius: "10px",
          },
        }
      );
    }
  }}
  className="px-4 py-2 rounded-full text-white font-medium
             bg-gradient-to-r from-[#20b2aa] to-[#20b2aa]
             shadow-md transition-all duration-300"
>
  Book Room
</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


{/* Room Facilities Highlights */}
<section className="py-12 bg-gradient-to-b from-white to-[#e0f7f5]">
  <div className="container mx-auto px-4 lg:px-8 text-center">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-2xl font-heading uppercase font-bold mb-8  text-[#20b2aa]"
    >
      Room Facilities
    </motion.h2>
    <div className="grid grid-cols-2 font-body sm:grid-cols-3 md:grid-cols-4 gap-8">
      {[
        { icon: <FaWifi className="text-4xl text-[#20b2aa]" />, title: "Free WiFi" },
        { icon: <FaTv className="text-4xl text-[#20b2aa]" />, title: "Smart TV" },
        { icon: <FaSnowflake className="text-4xl text-[#20b2aa]" />, title: "Air Conditioning" },
        { icon: <FaUtensils className="text-4xl text-[#20b2aa]" />, title: "Room Service" },
        { icon: <FaBath className="text-4xl text-[#20b2aa]" />, title: "Attached Bath" },
        { icon: <FaPhone className="text-4xl text-[#20b2aa]" />, title: "Telephone" },
        { icon: <FaLock className="text-4xl text-[#20b2aa]" />, title: "Safe Locker" },
        { icon: <FaConciergeBell className="text-4xl text-[#20b2aa]" />, title: "24/7 Concierge" },
      ].map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center"
        >
          {item.icon}
          <p className="font-medium text-gray-700 mt-2">{item.title}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      <Footer />
    </div>
  );
};

export default RoomsPage;
