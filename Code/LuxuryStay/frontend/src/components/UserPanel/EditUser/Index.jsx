import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLock } from "react-icons/fa";

const EditProfile = () => {
  const navigate = useNavigate();
  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    address: "",
    password: "", // 👈 new field
  });

  // Load user data by ID
  useEffect(() => {
    if (user?._id) {
      axios
        .get(`http://localhost:3000/users/${user._id}`)
        .then((res) => {
          const userData = res.data.users;
          if (userData) {
            setFormData((prev) => ({
              ...prev,
              username: userData.username || "",
              email: userData.email || "",
              phone: userData.phone || "",
              address: userData.address || "",
            }));
          }
        })
        .catch(() => toast.error("Failed to load user data"));
    }
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:3000/editusers/${user._id}`,
        formData
      );

      if (res.data.user) {
        toast.success("Profile updated!");
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/home");
      }
    } catch {
      toast.error("Failed to update profile");
    }
  };

  return (
    <>
      <Navbar />
      <div className="mt-9 min-h-screen bg-gradient-to-br from-[#20b2aa]/10 to-[#2e8b57]/10 flex items-center justify-center p-6">
        <Toaster />
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-3xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#20b2aa] to-[#2e8b57] p-6 text-center text-white">
            <h2 className="text-3xl font-bold">Edit Your Profile</h2>
            <p className="text-sm opacity-90">Update your personal details</p>
          </div>

          {/* Body */}
          <form
            onSubmit={handleSubmit}
            className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Username */}
            <div>
              <label className="flex items-center gap-2 font-medium text-gray-700 mb-1">
                <FaUser className="text-[#20b2aa]" /> Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#20b2aa] focus:outline-none"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 font-medium text-gray-700 mb-1">
                <FaEnvelope className="text-[#20b2aa]" /> Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#20b2aa] focus:outline-none"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="flex items-center gap-2 font-medium text-gray-700 mb-1">
                <FaPhone className="text-[#20b2aa]" /> Phone
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#20b2aa]"
              />
            </div>

            {/* Address */}
            <div>
              <label className="flex items-center gap-2 font-medium text-gray-700 mb-1">
                <FaMapMarkerAlt className="text-[#20b2aa]" /> Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#20b2aa]"
              />
            </div>

            {/* Password */}
            <div className="col-span-2">
              <label className="flex items-center gap-2 font-medium text-gray-700 mb-1">
                <FaLock className="text-[#20b2aa]" /> Change Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter new password (leave empty to keep old)"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#20b2aa]"
              />
            </div>

            {/* Submit */}
            <div className="col-span-2 text-center">
              <button
                type="submit"
                className="bg-[#20b2aa] hover:bg-[#1b9991] text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition-all"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default EditProfile;
