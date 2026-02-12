import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AdminNav from "../AdminNav/Index";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { CheckCircleIcon, XCircleIcon, UsersIcon } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const GuestPage = ({ users, setUsers = [] }) => {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [openStatusId, setOpenStatusId] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.message) {
      toast.success(location.state.message, {
        style: {
          background: "linear-gradient(90deg, #20b2aa, #3cb371)",
          color: "#fff",
        },
      });
    }
  }, [location.state]);

  // ✅ Only Guests
  const filteredGuests = users
    .filter((u) => (u.role || "").toLowerCase().trim() === "guest")
    .filter((u) =>
      filter === "All" ? true : filter === "Active" ? u.isActive : !u.isActive
    );

  const total = filteredGuests.length;
  const active = filteredGuests.filter((u) => u.isActive).length;
  const inactive = total - active;

  const pieData = [
    { name: "Active", value: active },
    { name: "Inactive", value: inactive },
  ];
  const COLORS = ["#20b2aa", "#b2d8d8"];

  const options = [
    { label: "All Guests", value: "All", icon: <UsersIcon size={16} /> },
    {
      label: "Active",
      value: "Active",
      icon: <CheckCircleIcon size={16} className="text-green-600" />,
    },
    {
      label: "Inactive",
      value: "Inactive",
      icon: <XCircleIcon size={16} className="text-red-600" />,
    },
  ];

  const handleStatusChange = async (userId, newStatus) => {
    try {
      await axios.patch(
        `http://localhost:3000/users/change-activation-status/${userId}/${newStatus}`
      );
      setUsers(
        users.map((s) =>
          s._id === userId ? { ...s, isActive: newStatus } : s
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (<>
    <AdminNav>
      <Toaster position="top-center" />
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-4xl font-semibold text-teal-700 mb-6"
      >
        Guest Management
      </motion.h2>

      {/* Summary Bars */}
<div className="grid grid-cols-1 md:grid-cols-1 gap-4 mb-8">
  {[
    { label: "Total Guests", value: total },
    { label: "Active Guests", value: active },
    { label: "Inactive Guests", value: inactive },
  ].map((stat, idx, arr) => {
    const maxValue = Math.max(...arr.map((s) => s.value));
    return (
      <div key={stat.label} className="flex flex-col gap-1">
        <div className="flex justify-between text-sm font-semibold text-[#166d61]">
          <span>{stat.label}</span>
          <span>{stat.value}</span>
        </div>
        <div className="w-full h-4 bg-[#e0f7f5] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(stat.value / maxValue) * 100}%` }}
            transition={{ duration: 0.8 }}
            className="h-4 bg-[#20b2aa] rounded-full"
          />
        </div>
      </div>
    );
  })}
</div>



      {/* Filter Dropdown */}
      <div className="relative mb-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(!open)}
          className="px-4 py-2 flex items-center justify-between gap-2 w-44 
                   bg-white/60 backdrop-blur-lg border border-teal-200
                   rounded-xl shadow-md text-teal-700 font-heading"
        >
          {options.find((o) => o.value === filter)?.icon}
          {options.find((o) => o.value === filter)?.label}
          <span className="ml-auto">▾</span>
        </motion.button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute mt-2 w-44 bg-white/80 backdrop-blur-lg 
                         border border-teal-100 rounded-xl shadow-lg overflow-hidden z-50"
            >
              {options.map((opt) => (
                <motion.div
                  key={opt.value}
                  whileHover={{ backgroundColor: "rgba(32,178,170,0.1)" }}
                  onClick={() => {
                    setFilter(opt.value);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2 px-4 py-2 cursor-pointer text-sm text-teal-700"
                >
                  {opt.icon}
                  {opt.label}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Guest Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-4 border border-teal-100"
      >
        <table className="w-full border-collapse table-fixed">
          <thead>
            <tr className="bg-teal-50 text-teal-700 font-navlinks">
              <th className="w-[5%] px-4 py-3 text-left font-medium align-middle">
                ID
              </th>
              <th className="px-4 py-3 text-left font-medium align-middle">
                Name
              </th>
              <th className="w-[20%] px-4 py-3 text-left font-medium align-middle">
                Email
              </th>
              <th className="w-[10%] px-4 py-3 text-left font-medium align-middle">
                Status
              </th>
              <th className="w-[15%] px-4 py-3 text-left font-medium align-middle">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredGuests.map((s, idx) => (
              <motion.tr
                key={s._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ boxShadow: "0px 0px 12px rgba(32,178,170,0.2)" }}
                className="border-b last:border-none cursor-pointer font-subheading"
              >
                <td className="px-4 py-3 align-middle">{idx + 1}</td>
                <td className="px-4 py-3 align-middle">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center font-semibold text-sm leading-none">
                      {s.username[0].toUpperCase()}
                    </div>
                    <span className="font-medium text-gray-800">
                      {s.username}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600 align-middle">
                  {s.email}
                </td>
                <td className="px-4 py-3 align-middle relative">
                  {/* Status Toggle */}
                  <motion.div className="relative inline-block w-20 font-sans">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() =>
                        setOpenStatusId(
                          openStatusId === s._id ? null : s._id
                        )
                      }
                      className={`w-full px-2 py-2 flex items-center justify-between
                                  rounded-lg shadow border
                                  ${
                                    s.isActive
                                      ? "bg-green-50 border-green-200 text-green-800"
                                      : "bg-red-50 border-red-200 text-red-800"
                                  }
                                  font-medium text-sm transition-colors duration-200`}
                    >
                      {s.isActive ? "Active" : "Inactive"}
                      <motion.span
                        className="ml-1 text-xs"
                        animate={{
                          rotate: openStatusId === s._id ? 180 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        ▾
                      </motion.span>
                    </motion.button>

                    <AnimatePresence>
                      {openStatusId === s._id && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute mt-1 w-full rounded-lg shadow-lg overflow-hidden z-50
                                     bg-white border border-gray-200"
                        >
                          {["Active", "Inactive"].map((status) => (
                            <motion.div
                              key={status}
                              whileHover={{
                                backgroundColor:
                                  status === "Active"
                                    ? "rgba(34,197,94,0.1)"
                                    : "rgba(239,68,68,0.1)",
                              }}
                              onClick={async () => {
                                await handleStatusChange(
                                  s._id,
                                  status === "Active"
                                );
                                setOpenStatusId(null);
                              }}
                              className={`px-4 py-2 cursor-pointer text-sm font-medium
                                          ${
                                            status === "Active"
                                              ? "text-green-700"
                                              : "text-red-700"
                                          }`}
                            >
                              {status}
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </td>
                <td className="px-4 py-3 align-middle">
                  <motion.button
                    whileHover={{
                      scale: 1.1,
                      boxShadow: "0px 4px 15px rgba(32,178,170,0.4)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(`/guest/${s._id}`)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg 
                               bg-gradient-to-r from-teal-500 to-teal-700 
                               text-white font-medium shadow-md 
                               hover:from-teal-600 hover:to-teal-800 transition"
                  >
                    More →
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </AdminNav>
    
    </>
  );
};

export default GuestPage;
