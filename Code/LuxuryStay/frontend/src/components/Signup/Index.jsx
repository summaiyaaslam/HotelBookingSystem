import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react"; 
import toast, { Toaster } from "react-hot-toast"; // ✅ toast import

export default function SignupForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    profilePicture: ""
  });
  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    try {
      const res = await axios.post("http://localhost:3000/auth/signup", formData);
      if (res.data.msg) {
        toast.success(res.data.msg, { style: { background: "#20b2aa", color: "#fff" } });
        setTimeout(() => navigate("/login"), 1500); // redirect after short delay
      } else {
        toast.error("Failed to register user right now", { style: { background: "#dc2626", color: "#fff" } });
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred during signup", { style: { background: "#dc2626", color: "#fff" } });
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center overflow-hidden relative bg-gradient-to-br from-teal-50 to-teal-100">
      {/* Shimmering Overlay */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-0 left-[-50%] w-[200%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
      </div>

      {/* Signup Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full max-w-md p-10 bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/30 relative z-10"
      >
        {/* Logo + Header */}
        <div className="text-center flex flex-col items-center">
          <Building2 className="w-14 h-14 text-teal-900" />
          <h1 className="text-4xl font-bold text-teal-900 mt-3">LuxuryStay</h1>
          <p className="mt-2 text-teal-800/80">Create your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {/* Full Name */}
          <div>
            <label htmlFor="username" className="block text-left text-sm font-medium text-teal-900">
              Full Name
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              required
              className="mt-2 block w-full rounded-lg bg-white/40 px-3 py-2 text-teal-900 placeholder-gray-500 shadow-sm border border-white/30 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 sm:text-sm"
            />
            {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-left text-sm font-medium text-teal-900">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-2 block w-full rounded-lg bg-white/40 px-3 py-2 text-teal-900 placeholder-gray-500 shadow-sm border border-white/30 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 sm:text-sm"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-left text-sm font-medium text-teal-900">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="mt-2 block w-full rounded-lg bg-white/40 px-3 py-2 text-teal-900 placeholder-gray-500 shadow-sm border border-white/30 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 sm:text-sm"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full flex justify-center rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-teal-700 transition-all duration-300"
          >
            Sign Up
          </motion.button>
        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-sm text-teal-900">
          Already have an account?{" "}
          <a href="/login" className="font-semibold text-teal-700 hover:underline">
            Log in
          </a>
        </p>
      </motion.div>

      {/* Toast container */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* CSS for shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(50%); }
        }
        .animate-shimmer {
          animation: shimmer 6s linear infinite;
        }
      `}</style>
    </div>
  );
}
