// GuestDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import StaffNav from "../StaffNav/Index";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, XCircle, Mail, Phone, Home, User } from "lucide-react";

const Gdetails = () => {
  const { id } = useParams();
  const [guest, setGuest] = useState(null);

useEffect(() => {
  const getGuest = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/users/${id}`);
      if (res.data?.users) {
        setGuest(res.data.users); // <-- yahan correct property
      } else {
        setGuest(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };
  getGuest();
}, [id]);


  if (!guest) {
    return (
      <StaffNav>
        <div className="p-6 text-center text-gray-600 animate-pulse">
          Loading guest details...
        </div>
      </StaffNav>
    );
  }

  return (
    <StaffNav>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto bg-gradient-to-br from-[#e0f7f5] via-white to-[#e0f7f5] 
        shadow-xl rounded-2xl p-8"
      >
        {/* Back button */}
        <Link
          to="/staff/guest"
          className="inline-flex items-center mb-6 text-[#20b2aa] font-medium hover:underline"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Guest List
        </Link>

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-16 h-16 rounded-full bg-[#20b2aa] flex items-center justify-center text-white text-2xl font-bold shadow-md"
          >
            {guest.username ? guest.username.charAt(0).toUpperCase() : "?"}
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold text-[#20b2aa]">{guest.username}</h2>
            <p className="text-gray-500 capitalize">{guest.role || "Guest"}</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {/* Username */}
          <div className="flex items-center gap-3 text-gray-700">
            <User className="w-5 h-5 text-[#20b2aa]" />
            <span className="font-medium">Username:</span>
            <span>{guest.username || "N/A"}</span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 text-gray-700">
            <Mail className="w-5 h-5 text-[#20b2aa]" />
            <span className="font-medium">Email:</span>
            <span>{guest.email || "N/A"}</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3 text-gray-700">
            <Phone className="w-5 h-5 text-[#20b2aa]" />
            <span className="font-medium">Phone:</span>
            <span>{guest.phone || "N/A"}</span>
          </div>

          {/* Address */}
          <div className="flex items-center gap-3 text-gray-700">
            <Home className="w-5 h-5 text-[#20b2aa]" />
            <span className="font-medium">Address:</span>
            <span>{guest.address || "N/A"}</span>
          </div>

          {/* Active Status */}
          <div className="flex items-center gap-3 text-gray-700">
            {guest.isActive ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
            <span className="font-medium">Active:</span>
            <span>{guest.isActive ? "Yes" : "No"}</span>
          </div>

          {/* Verified Status */}
          <div className="flex items-center gap-3 text-gray-700">
            {guest.isVerified ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
            <span className="font-medium">Verified:</span>
            <span>{guest.isVerified ? "Yes" : "No"}</span>
          </div>

          {/* Room Booked */}
          {guest.roomBooked && (
            <div className="flex items-center gap-3 text-gray-700">
              <span className="font-medium">Room Booked:</span>
              <span>{guest.roomBooked}</span>
            </div>
          )}
        </div>
      </motion.div>
    </StaffNav>
  );
};

export default Gdetails;
