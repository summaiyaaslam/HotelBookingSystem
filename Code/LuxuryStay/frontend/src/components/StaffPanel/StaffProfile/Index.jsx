// GuestList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import StaffNav from "../StaffNav/Index";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const GuestList = () => {
  const [users, setUsers] = useState([]);
  const [openStatusId, setOpenStatusId] = useState(null);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/users");
        if (res.data.users) {
          const guestsOnly = res.data.users.filter((u) => u.role !== "guest" && u.role !=="admin");
          setUsers(guestsOnly);
        }
      } catch (err) {
        console.log(err);
      }
    };
    getUsers();
  }, []);

  const handleStatusChange = async (userId, newStatus) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/users/change-activation-status/${userId}/${newStatus}`
      );

      setUsers(
        users.map((s) =>
          s._id === userId ? { ...s, isActive: res.data.isActive } : s
        )
      );

      toast.success("Status updated successfully!");
    } catch (err) {
      console.log(err.response?.data || err.message);
      toast.error("Failed to update status");
    }
  };

  return (
    <StaffNav>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="bg-gradient-to-br from-[#e0f7f5] via-white to-[#e0f7f5] shadow-xl rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-[#20b2aa]">All Staff</h2>
        <ul className="divide-y divide-gray-200">
          {users.map((u, index) => (
            <motion.li
              key={u._id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: index * 0.1 }}
              className="flex justify-between items-center py-3 px-4 rounded-lg 
                         bg-gradient-to-r from-[#f0fffd] to-[#e0f7f5]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                {/* Circle with first letter */}
                <div className="w-8 h-8 rounded-full bg-[#20b2aa] text-white flex items-center justify-center font-semibold text-sm">
                  {u.username[0].toUpperCase()}
                </div>
                <span className="font-medium text-gray-800">{u.username}</span>
                <span className="text-sm font-semibold text-[#20b2aa] capitalize">
                  {u.role}
                </span>
                <span className="text-sm font-semibold text-gray-600">
                  Shift: {u.shiftTiming || "N/A"}
                </span>
              </div>

              <div className="flex items-center gap-4 relative">
                {/* Status Dropdown */}
                <motion.div className="relative inline-block w-24 font-sans overflow-visible">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      setOpenStatusId(openStatusId === u._id ? null : u._id)
                    }
                    className={`w-full px-2 py-2 flex items-center justify-between
                                rounded-lg shadow-md border
                                ${
                                  u.isActive
                                    ? "bg-[#e6fffb] border-[#20b2aa] text-[#20b2aa]"
                                    : "bg-red-50 border-red-200 text-red-700"
                                } backdrop-blur-sm font-medium text-sm transition-colors duration-200`}
                  >
                    {u.isActive ? "Active" : "Inactive"}
                    <motion.span
                      className="ml-1 text-xs"
                      animate={{ rotate: openStatusId === u._id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      ▾
                    </motion.span>
                  </motion.button>

                  <AnimatePresence>
                    {openStatusId === u._id && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute mt-1 w-full rounded-lg shadow-lg overflow-visible z-50
                                   bg-white/90 backdrop-blur-md border border-gray-200"
                      >
                        {["Active", "Inactive"].map((status) => (
                          <div
                            key={status}
                            onClick={async () => {
                              await handleStatusChange(
                                u._id,
                                status === "Active"
                              );
                              setOpenStatusId(null);
                            }}
                            className={`px-4 py-2 cursor-pointer text-sm font-medium
                                        ${
                                          status === "Active"
                                            ? "text-[#20b2aa]"
                                            : "text-red-700"
                                        }`}
                          >
                            {status}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* View Button */}
                <Link
                  to={`/staff/staff/${u._id}`}
                  className="px-4 py-2 rounded-full text-white font-medium
                             bg-gradient-to-r from-[#20b2aa] to-[#1a8c85]
                             shadow-md transition-all duration-300"
                >
                  View
                </Link>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </StaffNav>
  );
};

export default GuestList;
