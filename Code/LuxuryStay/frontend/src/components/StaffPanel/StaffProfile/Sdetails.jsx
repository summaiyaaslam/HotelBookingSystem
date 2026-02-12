// StaffDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import StaffNav from "../StaffNav/Index";
import { motion } from "framer-motion";
import {
  Mail,
  Shield,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  ArrowLeft,
} from "lucide-react";

const Sdetails = () => {
  const { id } = useParams();
  const [staff, setStaff] = useState(null);

  useEffect(() => {
    const getStaff = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/users/${id}`);
        if (res.data?.users) {
          setStaff(res.data.users);
        } else {
          setStaff(res.data);
        }
      } catch (err) {
        console.log(err);
      }
    };

    getStaff();
  }, [id]);

  if (!staff) {
    return (
      <StaffNav>
        <div className="p-6 text-center text-gray-600">
          Loading staff details...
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
          to="/staff/staff"
          className="inline-flex items-center mb-6 text-[#20b2aa] font-medium hover:underline"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Staff List
        </Link>

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-16 h-16 rounded-full bg-gradient-to-r from-[#20b2aa] to-[#1a8c85] 
            flex items-center justify-center text-white text-2xl font-bold shadow-md"
          >
            {staff.username ? staff.username.charAt(0).toUpperCase() : "?"}
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold text-[#20b2aa]">
              {staff.username}
            </h2>
            <p className="text-gray-500 capitalize">{staff.role}</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="flex items-center gap-3 text-gray-700">
            <Mail className="w-5 h-5 text-[#20b2aa]" />
            <span className="font-medium">Email:</span>
            <span>{staff.email || "N/A"}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <Shield className="w-5 h-5 text-[#20b2aa]" />
            <span className="font-medium">Role:</span>
            <span>{staff.role}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <Clock className="w-5 h-5 text-[#20b2aa]" />
            <span className="font-medium">Shift:</span>
            <span>{staff.shiftTiming || "N/A"}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <DollarSign className="w-5 h-5 text-[#20b2aa]" />
            <span className="font-medium">Salary:</span>
            <span>{staff.salary ? `PKR ${staff.salary}` : "Not Assigned"}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <Calendar className="w-5 h-5 text-[#20b2aa]" />
            <span className="font-medium">Joining Date:</span>
            <span>
              {staff.joiningDate
                ? new Date(staff.joiningDate).toLocaleDateString()
                : "N/A"}
            </span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            {staff.isActive ? (
              <CheckCircle className="w-5 h-5 text-[#20b2aa]" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
            <span className="font-medium">Active:</span>
            <span>{staff.isActive ? "Yes" : "No"}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            {staff.isVerified ? (
              <CheckCircle className="w-5 h-5 text-[#20b2aa]" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
            <span className="font-medium">Verified:</span>
            <span>{staff.isVerified ? "Yes" : "No"}</span>
          </div>
        </div>
      </motion.div>
    </StaffNav>
  );
};

export default Sdetails;
