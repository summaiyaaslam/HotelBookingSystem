// GuestInfo.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import AdminNav from "../AdminNav/Index";
import {
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  IdCard,
  BadgeCheck,
  Edit,
  X,
  Shield,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const SEAGREEN = "#20b2aa";
const LIGHT_BG = "#f0fdfc";

const GuestInfo = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [guest, setGuest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    address: "",
    joiningDate: "",
    isVerified: false,
    isActive: true,
  });

  const notifyError = (msg) =>
    toast.error(msg, {
      duration: 3000,
      style: {
        background: `linear-gradient(to right, #0f766e, ${SEAGREEN})`,
        color: "#fff",
        fontWeight: "bold",
        borderRadius: "12px",
      },
    });

  const notifySuccess = (msg) =>
    toast.success(msg, {
      duration: 3000,
      style: {
        background: `linear-gradient(to right, ${SEAGREEN}, #2dd4bf)`,
        color: "#fff",
        fontWeight: "bold",
        borderRadius: "12px",
      },
    });

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`http://localhost:3000/users/${id}`);
        if (res.data?.users) {
          const g = res.data.users;
          setGuest(g);
          setFormData({
            username: g.username || "",
            email: g.email || "",
            phone: g.phone || "",
            address: g.address || "",
            joiningDate: g.joiningDate || "",
            isVerified: !!g.isVerified,
            isActive: g.isActive !== false,
          });
        }
      } catch (e) {
        console.error(e);
        notifyError("Guest details can't load.");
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
        `http://localhost:3000/editusers/${guest._id}`,
        formData
      );
      if (res.data.user) {
        setGuest(res.data.user);
        notifySuccess("Guest updated successfully ✨");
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
    if (!guest) return;

    const confirmDelete = await new Promise((resolve) => {
      toast(
        (t) => (
          <div className="flex flex-col gap-3 p-4 bg-white border border-teal-400 rounded-2xl shadow-lg">
            <span className="text-gray-800 font-semibold text-center">
              Are you sure you want to delete this guest?
            </span>
            <div className="flex justify-center gap-3 mt-2">
              <button
                className="px-4 py-2 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300"
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(false);
                }}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 shadow-md"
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
      await axios.delete(`http://localhost:3000/deleteusers/${guest._id}`);
      navigate("/admin/guests", {
        state: { message: "Guest deleted successfully 🗑️" },
      });
    } catch (err) {
      console.error(err);
      toast.error("Delete failed. Try again!", {
        style: {
          background: `linear-gradient(90deg, #0f766e, ${SEAGREEN})`,
          color: "#fff",
        },
      });
    }
  };

  if (!guest) return <p className="p-6 text-gray-600">Loading guest details...</p>;

  return (<>
    <AdminNav>
      <Toaster position="top-right" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#ecfdf5] to-white py-6 px-6 md:px-12 rounded-2xl shadow-xl border border-teal-100 mb-6 flex flex-col md:flex-row items-center gap-6">
          {guest.profilePicture ? (
            <motion.img
              src={guest.profilePicture}
              alt={guest.username}
              className="w-24 h-24 rounded-full object-cover shadow-xl ring-2 ring-[--seagreen]"
              style={{ "--seagreen": SEAGREEN }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          ) : (
            <motion.div
              className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-xl"
              style={{ background: SEAGREEN }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {guest.username?.[0]?.toUpperCase()}
            </motion.div>
          )}

          <div className="flex-1 flex flex-col md:flex-row md:justify-between w-full items-start md:items-center gap-4 md:gap-12">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-semibold text-gray-900">
                {guest.username}
              </h1>
              <span className="flex items-center gap-1 text-xs font-medium text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-full">
                <BadgeCheck
                  size={14}
                  className={
                    guest.isVerified ? "text-teal-600" : "text-gray-300"
                  }
                />
                {guest.isVerified ? "Verified" : "Unverified"}
              </span>
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center">
              <span className="text-sm text-gray-600 flex items-center gap-1">
                <IdCard size={16} /> {guest._id}
              </span>
              <span className="text-sm text-gray-600 flex items-center gap-1">
                <CalendarDays size={16} />{" "}
                {new Date(guest.joiningDate).toLocaleDateString()}
              </span>
              <span className="text-sm flex items-center gap-1">
                <Shield
                  size={16}
                  className={guest.isActive ? "text-teal-600" : "text-red-500"}
                />
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    guest.isActive
                      ? "bg-teal-100 text-teal-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {guest.isActive ? "Active" : "Inactive"}
                </span>
              </span>
            </div>

            <div className="flex gap-3 mt-3 md:mt-0">
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-white shadow-lg hover:scale-105 transition-transform"
                style={{
                  background: `linear-gradient(135deg, ${SEAGREEN}, #0f766e)`,
                }}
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
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-gradient-to-br from-[#f0fdfa] to-white rounded-2xl shadow-md border border-teal-100 p-6 transition-transform duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-teal-500" /> {guest.email}
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-teal-500" />{" "}
                {guest.phone || "N/A"}
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-teal-500" />{" "}
                {guest.address || "N/A"}
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-gradient-to-br from-[#f0fdfa] to-white rounded-2xl shadow-md border border-teal-100 p-6 transition-transform duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Status</h3>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between items-center">
                <span>Current Status:</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    guest.isActive
                      ? "bg-teal-100 text-teal-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {guest.isActive ? "Active" : "Inactive"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Joined On:</span>
                <span className="font-medium">
                  {new Date(guest.joiningDate).toLocaleDateString()}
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
                  background: `linear-gradient(90deg, ${SEAGREEN}, #0f766e)`,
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
                  Edit Guest
                </h3>
                <form
                  onSubmit={onSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {["username", "email", "phone", "address"].map((f) => (
                    <div key={f}>
                      <label className="block text-xs font-medium text-gray-600">
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                      </label>
                      <input
                        name={f}
                        type="text"
                        value={formData[f]}
                        onChange={onChange}
                        className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-400"
                      />
                    </div>
                  ))}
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
                        background: `linear-gradient(135deg, ${SEAGREEN}, #0f766e)`,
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

export default GuestInfo;
