// StaffPage.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AdminNav from "../AdminNav/Index";
import { toast, Toaster } from "react-hot-toast";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { BadgeCheck, XCircleIcon, UsersIcon } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const StaffPage = ({ users = [], setUsers = () => {} }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "",
    password: "123456",
    isActive: "true",
  });
  const [showModal, setShowModal] = useState(false);
  const [open, setOpen] = useState(false);
  const [openStatusId, setOpenStatusId] = useState(null);
  const [roleFilter, setRoleFilter] = useState("All");
  const [shiftFilter, setShiftFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [verifiedFilter, setVerifiedFilter] = useState("All");
  const [salaryRange, setSalaryRange] = useState([0, 900000]);
  const [sortOption, setSortOption] = useState("name-asc");
  const [searchQuery, setSearchQuery] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const roles = ["Manager", "Receptionist", "Housekeeping"];

  useEffect(() => {
    if (location.state?.message) {
      toast.success(location.state.message, {
        style: {
          background: "linear-gradient(90deg, #20b2aa, #2e8b57)",
          color: "#fff",
        },
      });
    }
  }, [location.state]);

  const filteredStaff = users
    .filter((u) => (u.role || "").toLowerCase() !== "guest")
    .filter((u) => (roleFilter === "All" ? true : u.role === roleFilter))
    .filter((u) =>
      searchQuery
        ? u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
          u.email.toLowerCase().includes(searchQuery.toLowerCase())
        : true
    )
    .filter((u) => u.salary >= salaryRange[0] && u.salary <= salaryRange[1])
    .filter((u) =>
      shiftFilter === "All" ? true : (u.shiftTiming || "").toLowerCase() === shiftFilter.toLowerCase()
    )
     .filter((u) =>
      statusFilter === "All" ? true : u.isActive === (statusFilter === "true")
    )
    .filter((u) =>
      verifiedFilter === "All" ? true : u.isVerified === (verifiedFilter === "true")
    );

 

  const total = users.filter((u) => (u.role || "").toLowerCase() !== "guest").length;
  const active = users.filter((u) => (u.role || "").toLowerCase() !== "guest" && u.isActive).length;
  const inactive = total - active;

  const pieData = [
    { name: "Active", value: active },
    { name: "Inactive", value: inactive },
  ];

  const COLORS = ["#20b2aa", "#cbd5e1"];

  const handleStatusChange = async (userId, newStatus) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/users/change-activation-status/${userId}/${newStatus}`
      );
      setUsers(users.map((s) => (s._id === userId ? { ...s, isActive: res.data.isActive } : s)));
      toast.success("Status updated successfully!", {
        style: {
          background: "linear-gradient(90deg, #20b2aa, #2e8b57)",
          color: "#fff",
        },
      });
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error("Failed to update status");
    }
  };

  const [errors, setErrors] = useState({});
  const validate = () => {
    let errs = {};
    if (!formData.username.trim()) errs.username = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email is invalid";
    if (!formData.role) errs.role = "Role is required";
    return errs;
  };

  const notifyError = (msg) =>
    toast.error(msg, {
      duration: 3000,
      style: {
        background: "linear-gradient(to right, #ef4444, #dc2626)",
        color: "#fff",
        fontWeight: "bold",
        borderRadius: "12px",
      },
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    try {
      const payload = {
        username: formData.username,
        email: formData.email,
        role: formData.role,
        password: formData.password,
        isActive: formData.isActive === "true",
      };

      const res = await axios.post("http://localhost:3000/auth/signup", payload);

      if (res.data?.user) {
        setUsers((prev) => [...prev, res.data.user]);
        toast.success("Staff Account Created Successfully!", {
          style: {
            background: "linear-gradient(90deg, #20b2aa, #2e8b57)",
            color: "#fff",
          },
        });
        setFormData({
          username: "",
          email: "",
          role: "",
          password: "123456",
          isActive: "true",
        });
        setShowModal(false);
      } else {
        notifyError("Failed to register user");
      }
    } catch (err) {
      console.error(err);
      notifyError("An error occurred during signup");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  // Combined Filter Options (with labels)
  const combinedFilters = [
    { label: "Role", type: "role" },
    { label: "Shift", type: "shift" },
    { label: "Verified", type: "verified" },
    { label: "Status", type: "status" },
    { label: "Salary Range", type: "salary" },
    { label: "Sort", type: "sort" },
  ];

  return (
    <AdminNav>
      <Toaster position="top-center" reverseOrder={false} />

      <motion.h2
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-4xl font-semibold text-[#166d61] mb-6"
      >
        Staff Management
      </motion.h2>

   {/* Summary + Stats Bars */}
<div className="mb-8 space-y-6">
  {/* Horizontal Stats Bars */}
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
    {[
      { label: "Total Staff", value: users.filter(u => u.role !== "guest").length  },
      { label: "Managers", value: users.filter(u => u.role === "Manager").length },
      { label: "Receptionists", value: users.filter(u => u.role === "Receptionist").length },
      { label: "Housekeeping", value: users.filter(u => u.role === "Housekeeping").length },
      { label: "Verified", value: users.filter(u => u.isVerified).length },
      { label: "Active", value: users.filter(u => u.isActive).length },
      { label: "Morning Shift", value: users.filter(u => u.shiftTiming === "Morning").length },
      { label: "Night Shift", value: users.filter(u => u.shiftTiming === "Night").length },
    ].map((stat, idx) => (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: idx * 0.05 }}
        className="rounded-lg p-4 bg-[#e0f7f5] flex flex-col justify-center shadow-sm border border-[#bfeee6]"
      >
        <div className="flex justify-between text-[#166d61] font-semibold text-sm mb-2">
          <span>{stat.label}</span>
          <span>{stat.value}</span>
        </div>
        <div className="w-full h-3 bg-[#d0f0ee] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(stat.value / total) * 100}%` }}
            transition={{ duration: 0.8 }}
            className="h-3 bg-[#20b2aa] rounded-full"
          />
        </div>
      </motion.div>
    ))}
  </div>
  </div>

 

    {/* Filter + Add Staff */}
<div className="flex items-center justify-between mb-6 gap-4">
  {/* Filters (combined) */}
  <div className="flex gap-2">
    {/* Filter Dropdown */}
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setOpen((s) => !s)}
        className="px-4 py-2 flex items-center gap-3 w-64 bg-[#e9fbf7] border border-[#bfeee6] rounded-xl shadow-sm text-[#166d61] font-medium"
      >
        <UsersIcon size={16} />
        <span>Filters</span>
        <span className="ml-auto text-sm">▾</span>
      </motion.button>

     <AnimatePresence>
  {open && (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="absolute z-50 mt-2 w-80 bg-white border border-[#bfeee6] rounded-2xl shadow-xl p-5 flex flex-col gap-4"
    >
      {/* Role */}
      <div className="flex flex-col gap-1">
        <label className="text-[#166d61] font-semibold text-sm">Role</label>
        <motion.select
          value={roleFilter}
 onChange={(e) => {
      setRoleFilter(e.target.value);
      setOpen(false); // <-- Dropdown close
    }}          whileHover={{ scale: 1.02 }}
          whileFocus={{ scale: 1.02 }}
          className="px-3 py-2 border border-[#bfeee6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#20b2aa] text-gray-700"
        >
          <option value="All">All Roles</option>
          <option value="Manager">Manager</option>
          <option value="Receptionist">Receptionist</option>
          <option value="Housekeeping">Housekeeping</option>
        </motion.select>
      </div>

      {/* Shift */}
      <div className="flex flex-col gap-1">
        <label className="text-[#166d61] font-semibold text-sm">Shift</label>
        <motion.select
          value={shiftFilter}
  onChange={(e) => {
    setShiftFilter(e.target.value);
    setOpen(false);
  }}          
          whileHover={{ scale: 1.02 }}
          whileFocus={{ scale: 1.02 }}
          className="px-3 py-2 border border-[#bfeee6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#20b2aa] text-gray-700"
        >
          <option value="All">All Shifts</option>
          <option value="morning">Morning</option>
          <option value="night">Night</option>
        </motion.select>
      </div>

      {/* Verified */}
      <div className="flex flex-col gap-1">
        <label className="text-[#166d61] font-semibold text-sm">Verified</label>
        <motion.select
          value={verifiedFilter}
          onChange={(e) => {setVerifiedFilter(e.target.value);
              setOpen(false);
          }}
          whileHover={{ scale: 1.02 }}
          whileFocus={{ scale: 1.02 }}
          className="px-3 py-2 border border-[#bfeee6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#20b2aa] text-gray-700"
        >
          <option value="All">All</option>
          <option value="true">Verified</option>
          <option value="false">Not Verified</option>
        </motion.select>
      </div>
      {/* Active */}
      <div className="flex flex-col gap-1">
        <label className="text-[#166d61] font-semibold text-sm">Active</label>
        <motion.select
          value={statusFilter}
          onChange={(e) => {setStatusFilter(e.target.value);
              setOpen(false);
          }}
          whileHover={{ scale: 1.02 }}
          whileFocus={{ scale: 1.02 }}
          className="px-3 py-2 border border-[#bfeee6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#20b2aa] text-gray-700"
        >
          <option value="All">All</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </motion.select>
      </div>

      {/* Salary Range */}
      <div className="flex flex-col gap-1">
        <label className="text-[#166d61] font-semibold text-sm">Salary Range</label>
        <div className="flex gap-2">
          <motion.input
            type="number"
            placeholder="Min"
            value={salaryRange[30000]}
            onChange={(e) => setSalaryRange([Number(e.target.value), salaryRange[1]])}
            whileHover={{ scale: 1.02 }}
            whileFocus={{ scale: 1.02 }}
            className="px-3 py-2 border border-[#bfeee6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#20b2aa] w-1/2 text-gray-700"
          />
          <motion.input
            type="number"
            placeholder="Max"
            value={salaryRange[1]}
            onChange={(e) => setSalaryRange([salaryRange[0], Number(e.target.value)])}
            whileHover={{ scale: 1.02 }}
            whileFocus={{ scale: 1.02 }}
            className="px-3 py-2 border border-[#bfeee6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#20b2aa] w-1/2 text-gray-700"
          />
        </div>
      </div>

      
    </motion.div>
  )}
</AnimatePresence>

    </div>
  </div>

  {/* Add Staff Button on the right */}
  <motion.button
    whileHover={{ scale: 1.04 }}
    whileTap={{ scale: 0.98 }}
    onClick={() => setShowModal(true)}
    className="px-4 py-2 rounded-xl bg-gradient-to-br from-[#20b2aa] to-[#2e8b57] text-white shadow-lg font-medium"
    style={{ boxShadow: "0 8px 24px rgba(16,77,71,0.14)" }}
  >
    + Add Staff
  </motion.button>
</div>


      {/* Add Staff Modal */}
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

              <h3 className="text-xl font-semibold text-[#166d61] mb-4">Add New Staff</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter staff name"
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#bfeee6] focus:border-[#20b2aa]"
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
                    placeholder="Enter staff email"
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#bfeee6] focus:border-[#20b2aa]"
                    required
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm text-gray-700">Role</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={(e) => setFormData((p) => ({ ...p, role: e.target.value }))}
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#bfeee6] focus:border-[#20b2aa]"
                  >
                    <option value="" disabled>Select role</option>
                    {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.role && <p className="text-xs text-red-600 mt-1">{errors.role}</p>}
                </div>

                <div>
                  <label className="block text-sm text-gray-700">Status</label>
                  <select
                    name="isActive"
                    value={formData.isActive}
                    onChange={handleChange}
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#bfeee6] focus:border-[#20b2aa]"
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

      {/* Staff Table */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow p-6 border border-gray-100 mt-6"
      >
        <table className="w-full border-collapse table-auto">
          <thead>
            <tr className="bg-[#f0f9f7] text-[#166d61] text-sm">
              <th className="w-[5%] px-4 py-3 text-left font-medium">ID</th>
              <th className="w-[25%] px-4 py-3 text-left font-medium">Name</th>
              <th className="w-[25%] px-4 py-3 text-left font-medium">Email</th>
              <th className="w-[12%] px-4 py-3 text-left font-medium">Role</th>
              <th className="w-[12%] px-4 py-3 text-left font-medium">Status</th>
              <th className="w-[18%] px-4 py-3 text-left font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStaff.map((s, idx) => (
              <motion.tr
                key={s._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                whileHover={{ backgroundColor: "#f6fffb" }}
                className="border-b last:border-none text-sm"
              >
                <td className="px-4 py-3">{idx + 1}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#166d61] text-white flex items-center justify-center font-semibold">
                      {s.username ? s.username[0].toUpperCase() : "U"}
                    </div>
                    <div>
                      <div className="font-medium flex   text-gray-800">{s.username}
        {s.isVerified && (
          <BadgeCheck size={20} className="ms-2 text-[#17746FFF]" title="Verified" />
        )}</div>
                      <div className="text-xs text-gray-500">{s.role}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600 truncate">{s.email}</td>
                <td className="px-4 py-3 text-gray-600">{s.role}</td>

                <td className="px-4 py-3">
                  <div className="relative inline-block">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setOpenStatusId(openStatusId === s._id ? null : s._id)}
                      className={`w-24 px-3 py-2 rounded-lg border shadow-sm text-sm font-medium ${
                        s.isActive
                          ? "bg-[#e6f9f3] border-[#bfeee6] text-[#166d61]"
                          : "bg-[#fff1f1] border-[#ffd6d6] text-[#b91c1c]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{s.isActive ? "Active" : "Inactive"}</span>
                        <span className="text-xs">▾</span>
                      </div>
                    </motion.button>

                    <AnimatePresence>
                      {openStatusId === s._id && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="absolute z-50 mt-2 w-24 bg-white rounded-lg border shadow-md overflow-hidden"
                        >
                          {["Active", "Inactive"].map((status) => (
                            <div
                              key={status}
                              onClick={async () => {
                                await handleStatusChange(s._id, status === "Active");
                                setOpenStatusId(null);
                              }}
                              className={`px-3 py-2 text-sm cursor-pointer ${
                                status === "Active" ? "text-[#166d61]" : "text-[#b91c1c]"
                              } hover:bg-[#f6fffb]`}
                            >
                              {status}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </td>

                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 8px 24px rgba(16,77,71,0.12)" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate(`/staff/${s._id}`)}
                      className="px-3 py-2 rounded-lg bg-gradient-to-br from-[#20b2aa] to-[#2e8b57] text-white text-sm shadow"
                    >
                      More →
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        {filteredStaff.length === 0 && (
          <div className="py-8 text-center text-gray-500">No staff found.</div>
        )}
      </motion.div>
    </AdminNav>
  );
};

export default StaffPage;
