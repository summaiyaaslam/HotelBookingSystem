// GuestList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import StaffNav from "../StaffNav/Index";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const GuestList = ({ users, setUsers }) => {
  const [openStatusId, setOpenStatusId] = useState(null);
  const [search, setSearch] = useState(""); 
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "123456",
    role: "guest",
    isActive: "true",
  });
  const [errors, setErrors] = useState({});

  const guests = users; 

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/users");
        if (res.data.users) {
          const guestOnly = res.data.users.filter((u) => u.role === "guest");
          setUsers(guestOnly);
        }
      } catch (err) {
        console.log(err);
      }
    };
    getUsers();
  }, []);

  // ✅ Validate
  const validate = () => {
    let errs = {};
    if (!formData.username.trim()) errs.username = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email is invalid";
    return errs;
  };

  // ✅ Submit Guest
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      const payload = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        role: "guest",
        isActive: formData.isActive === "true",
      };
      const res = await axios.post("http://localhost:3000/auth/signup", payload);
      if (res.data?.user) {
        setUsers((prev) => [...prev, res.data.user]);
        toast.success("Guest added successfully!");
        setFormData({ username: "", email: "", password: "123456", role: "guest", isActive: "true" });
        setShowModal(false);
      } else {
        toast.error("Failed to add guest");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error adding guest");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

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

  const filteredGuests = guests.filter((u) => {
    const searchLower = search.toLowerCase();
    const username = u.username?.toLowerCase() || "";
    const role = u.role?.toLowerCase() || "";
    const status = u.isActive ? "active" : "inactive";

    return (
      username.includes(searchLower) ||
      role.includes(searchLower) ||
      status.includes(searchLower)
    );
  });

  return (
    <StaffNav>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="bg-gradient-to-br from-[#e0f7f5] via-white to-[#e0f7f5] shadow-xl rounded-2xl p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-[#20b2aa]">All Guests</h2>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-br from-[#20b2aa] to-[#2e8b57] text-white shadow-lg font-medium"
          >
            + Add Guest
          </motion.button>
        </div>

        {/* 🔍 Search Input */}
        <div>
          <input
            type="text"
            placeholder="Search by name, role, or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-1/2 px-4 py-2 font-paragraph border rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
          />
        </div>

        {/* Guest List */}
        <ul className="divide-y divide-gray-200">
          {filteredGuests.map((u, index) => (
            <motion.li
              key={u._id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
              className="flex justify-between items-center py-3 px-4 rounded-lg transition-all 
                         bg-gradient-to-r from-[#f0fffd] to-[#e0f7f5]"
            >
              {/* Left side */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                <div className="w-8 h-8 rounded-full bg-[#20b2aa] text-white flex items-center justify-center font-semibold text-sm">
                  {u.username[0].toUpperCase()}
                </div>
                <span className="font-medium text-gray-800">{u.username}</span>
                <span className="text-sm font-semibold text-[#20b2aa] capitalize">
                  {u.role}
                </span>
              </div>

              {/* Right side */}
              <div className="flex items-center gap-4 relative">
                {/* Status Dropdown */}
                <motion.div className="relative inline-block w-24 font-sans overflow-visible">
                  <motion.button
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
                  to={`/staff/guest/${u._id}`}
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

      {/* ✅ Add Guest Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 border border-gray-100"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-[#166d61]"
                aria-label="close"
              >
                ✕
              </button>

              <h3 className="text-xl font-semibold text-[#166d61] mb-4">Add New Guest</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter guest name"
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg 
                               focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
                    required
                  />
                  {errors.username && <p className="text-xs text-red-600 mt-1">{errors.username}</p>}
                </div>

                <div>
                  <label className="block text-sm text-gray-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter guest email"
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg 
                               focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
                    required
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm text-gray-700">Status</label>
                  <select
                    name="isActive"
                    value={formData.isActive}
                    onChange={handleChange}
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg 
                               focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
                  >
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-gradient-to-br from-[#20b2aa] to-[#2e8b57] text-white shadow"
                  >
                    Save
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </StaffNav>
  );
};

export default GuestList;
