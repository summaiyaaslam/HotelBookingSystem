// StaffInfo.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import AdminNav from "../AdminNav/Index";
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  BadgeCheck,
  CalendarDays,
  Edit,
  X,
  IdCard,
  Shield,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PRIMARY = "#20b2aa"; // LightSeaGreen
const PRIMARY_DARK = "#2e8b57"; // SeaGreen
const ACCENT_BG = "#f0f7f6";

const StaffInfo = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [staff, setStaff] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "",
    phone: "",
    address: "",
    salary: 0,
    shiftTiming: "Morning",
    isVerified: false,
    isActive: true,
  });

  const notifyError = (msg) =>
    toast.error(msg, {
      duration: 3000,
      style: {
        background: `linear-gradient(to right, ${PRIMARY}, ${PRIMARY_DARK})`,
        color: "#fff",
        fontWeight: "bold",
        borderRadius: "12px",
      },
    });

  const notifySuccess = (msg) =>
    toast.success(msg, {
      duration: 3000,
      style: {
        background: `linear-gradient(to right, ${PRIMARY}, ${PRIMARY_DARK})`,
        color: "#fff",
        fontWeight: "bold",
        borderRadius: "12px",
      },
    });

  // Fetch staff details
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`http://localhost:3000/users/${id}`);
        if (res.data?.users) {
          const s = res.data.users;
          setStaff(s);
          setFormData({
            username: s.username || "",
            email: s.email || "",
            role: s.role || "",
            phone: s.phone || "",
            address: s.address || "",
            salary: s.salary || 0,
            shiftTiming: s.shiftTiming || "Morning",
            joiningDate: "",
            isVerified: !!s.isVerified,
            isActive: s.isActive !== false,
          });
        }
      } catch (e) {
        console.error(e);
        notifyError("Staff details load nahi huay.");
      }
    })();
  }, [id]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await axios.put(
        `http://localhost:3000/editusers/${staff._id}`,
        formData
      );
      if (res.data.user) {
        setStaff(res.data.user);
        notifySuccess("User updated successfully ✨");
        setIsModalOpen(false);
      } else {
        notifyError("Update failed.");
      }
    } catch (err) {
      console.error(err);
      notifyError("Server error! Try again.");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!staff) return;

    const confirmDelete = await new Promise((resolve) => {
      toast(
        (t) => (
          <div className="flex flex-col gap-3 p-4 bg-white border border-gray-200 rounded-2xl shadow-lg">
            <span className="text-gray-800 font-semibold text-center">
              Are you sure you want to delete this Staff?
            </span>
            <div className="flex justify-center gap-3 mt-2">
              <button
                className="px-4 py-2 rounded-lg bg-gray-300 text-gray-800 hover:bg-gray-400"
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(false);
                }}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(true);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ),
        { duration: Infinity }
      );
    });

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3000/deleteusers/${staff._id}`);
      navigate("/admin/staff", {
        state: { message: "Staff deleted successfully 🗑️" },
      });
    } catch (err) {
      console.error(err);
      toast.error("Delete failed. Try again!", {
        style: {
          background: `linear-gradient(90deg, ${PRIMARY}, ${PRIMARY_DARK})`,
          color: "#fff",
        },
      });
    }
  };

  if (!staff)
    return <p className="p-6 text-gray-600">Loading staff details...</p>;

  return (<>
    <AdminNav>
      <Toaster position="top-right" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative bg-gradient-to-r from-[#e6f7f6] via-[#f9ffff] to-[#fff] py-6 px-6 md:px-12 rounded-2xl shadow-lg mb-6 flex flex-col md:flex-row items-center gap-6">
          {/* Avatar */}
          {staff.profilePicture ? (
            <motion.img
              src={staff.profilePicture}
              alt={staff.username}
              className="w-24 h-24 rounded-full object-cover shadow-xl ring-2"
              style={{ ringColor: PRIMARY }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          ) : (
            <motion.div
              className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-xl"
              style={{ background: PRIMARY }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {staff.username?.[0]?.toUpperCase()}
            </motion.div>
          )}

          {/* Info */}
          <div className="flex-1 flex flex-col md:flex-row md:justify-between w-full items-start md:items-center gap-4 md:gap-12">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-semibold text-gray-900">
                {staff.username}
              </h1>
              <span
                className="px-3 py-1 text-xs font-semibold rounded-full"
                style={{
                  background: "#e0f7f5",
                  color: PRIMARY_DARK,
                  border: `1px solid ${PRIMARY}55`,
                }}
              >
                {staff.role || "Staff"}
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full">
                <BadgeCheck
                  size={14}
                  className={staff.isVerified ? "text-green-600" : "text-gray-300"}
                />
                {staff.isVerified ? "Verified" : "Unverified"}
              </span>
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center">
              <span className="text-sm text-gray-600 flex items-center gap-1">
                <IdCard size={16} /> {staff._id}
              </span>
              <span className="text-sm text-gray-600 flex items-center gap-1">
                <CalendarDays size={16} />{" "}
                {new Date(staff.joiningDate).toLocaleDateString()}
              </span>
              <span className="text-sm flex items-center gap-1">
                <Shield
                  size={16}
                  className={staff.isActive ? "text-green-600" : "text-red-500"}
                />
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    staff.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {staff.isActive ? "Active" : "Inactive"}
                </span>
              </span>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 mt-3 md:mt-0">
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-white shadow-lg hover:scale-105 transition-transform"
                style={{ background: `linear-gradient(90deg, ${PRIMARY}, ${PRIMARY_DARK})` }}
              >
                <Edit size={18} /> Edit Profile
              </button>

              <button
                onClick={onDelete}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-red-500 text-white shadow-lg hover:bg-red-600 transition-transform"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Contact */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-2xl shadow-lg p-6 transition-transform duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-gray-500" /> {staff.email}
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-gray-500" />{" "}
                {staff.phone || "N/A"}
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-gray-500" />{" "}
                {staff.address || "N/A"}
              </div>
            </div>
          </motion.div>

          {/* Employment */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-2xl shadow-lg p-6 transition-transform duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Employment
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span>Role:</span>{" "}
                <span className="font-medium">{staff.role}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Salary:</span>{" "}
                <span className="font-medium">{staff.salary}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Shift:</span>{" "}
                <span className="font-medium">{staff.shiftTiming}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Verified:</span>{" "}
                <span className="font-medium">
                  {staff.isVerified ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Status */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-2xl shadow-lg p-6 transition-transform duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Status</h3>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between items-center">
                <span>Current Status:</span>{" "}
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    staff.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {staff.isActive ? "Active" : "Inactive"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Joined On:</span>{" "}
                <span className="font-medium">
                  {new Date(staff.joiningDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl"
            >
              <div
                className="h-1.5 rounded-t-2xl"
                style={{
                  background: `linear-gradient(90deg, ${PRIMARY}, ${PRIMARY_DARK})`,
                }}
              />
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              >
                <X size={20} />
              </button>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Edit Staff
                </h3>
                <form
                  onSubmit={onSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {["username", "email", "role", "phone", "address", "salary"].map((f) => (
                    <div key={f}>
                      <label className="block text-xs font-medium text-gray-600">
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                      </label>
                      <input
                        name={f}
                        type={f === "salary" ? "number" : "text"}
                        value={formData[f]}
                        onChange={onChange}
                        className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[--primary]"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-medium text-gray-600">
                      Shift Timing
                    </label>
                    <select
                      name="shiftTiming"
                      value={formData.shiftTiming}
                      onChange={onChange}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[--primary]"
                    >
                      <option>Morning</option>
                      <option>Evening</option>
                      <option>Night</option>
                    </select>
                  </div>
                 <div>
  <label className="block text-xs font-medium text-gray-600">
    Joining Date
  </label>
  <input
    type="date"
    name="joiningDate"
    value={
      formData.joiningDate ? formData.joiningDate.split("T")[0] : ""
    }
    onChange={onChange}
    max={new Date().toISOString().split("T")[0]}   // ✅ future date disable
    className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[--primary]"
  />
</div>


                  <div className="flex items-center gap-2 mt-1">
                    <input
                      id="verified"
                      name="isVerified"
                      type="checkbox"
                      checked={formData.isVerified}
                      onChange={onChange}
                    />
                    <label htmlFor="verified" className="text-sm">
                      Verified
                    </label>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      id="active"
                      name="isActive"
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={onChange}
                    />
                    <label htmlFor="active" className="text-sm">
                      Active
                    </label>
                  </div>

                  <div className="col-span-1 md:col-span-2 mt-2 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-5 py-2 rounded-lg text-white shadow disabled:opacity-70"
                      style={{
                        background: `linear-gradient(90deg, ${PRIMARY}, ${PRIMARY_DARK})`,
                      }}
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminNav>
    
    </>
  );
};

export default StaffInfo;
