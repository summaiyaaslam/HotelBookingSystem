import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react"; // Hotel style icon
import toast, { Toaster } from "react-hot-toast";

export default function LoginForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    return newErrors;
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
  } else {
    setErrors({});
    try {
      let register = await axios.post("http://localhost:3000/auth/login", formData);

      if (register.data.msg) {
        const token = register.data.token;
        const user = register.data.user;
        localStorage.setItem("token", token);
        localStorage.setItem("role", user.role);
        localStorage.setItem("user", JSON.stringify(user));

        toast.success("Login successful! 🎉", {
          style: { background: "#20b2aa", color: "white" },
        });

        if (user.role === "admin") {
          navigate("/admin");
        } else if (["Receptionist", "Housekeeping", "Manager"].includes(user.role)) {
          navigate("/staff");
        } else {
          navigate("/home");
        }
      } else if (register.data.error) {
        toast.error(register.data.error, {
          style: { background: "#f87171", color: "white" },
        });
      } else if (register.data.invalidUser) {
        toast.error("Invalid user. Redirecting to signup...", {
          style: { background: "#fbbf24", color: "black" },
        });
        navigate("/signup");
      }
    } catch (error) {
      toast.error("Server error. Please try again later.", {
        style: { background: "#ef4444", color: "white" },
      });
    }
  }
};


  return (
<div className="h-screen w-screen flex items-center justify-center overflow-hidden relative bg-gradient-to-br from-teal-50 to-teal-100">
    <Toaster position="top-right" />
  {/* Shimmering Overlay */}
  <div className="absolute inset-0 overflow-hidden z-0">
    <div className="absolute top-0 left-[-50%] w-[200%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
  </div>

      {/* Login Card */}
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
          <p className="mt-2 text-teal-800/80">Welcome back! Please login</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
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
            Sign in
          </motion.button>
        </form>

        {/* Signup Link */}
        <p className="mt-6 text-center text-sm text-teal-900">
          Not a member?{" "}
          <a href="/signup" className="font-semibold text-teal-700 hover:underline">
            Create an account
          </a>
        </p>
      </motion.div>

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
