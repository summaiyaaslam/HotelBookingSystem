import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import axios from "axios";
import AdminFooter from "../Footer/Index";
import { useNavigate } from "react-router-dom";
import {
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  UsersIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  CreditCardIcon,
  ClipboardDocumentListIcon,
  WrenchIcon,
  ChartBarIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  Cog6ToothIcon,
  BellIcon, // 👈 Notification icon
} from "@heroicons/react/24/outline";

const AdminNav = ({ children }) => {
   const user = JSON.parse(localStorage.getItem("user"));
  const adminName = user?.username || "Admin";

   const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [openNotif, setOpenNotif] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const pages = [
    { name: "Dashboard", icon: HomeIcon, path: "/admin" },
    { name: "Staff", icon: UsersIcon, path: "/admin/staff" },
    { name: "Guests", icon: UserCircleIcon, path: "/admin/guests" },
    { name: "Rooms", icon: BuildingOffice2Icon, path: "/admin/rooms" },
    { name: "Reservations", icon: CalendarIcon, path: "/admin/reservation" },
    { name: "Billing", icon: CreditCardIcon, path: "/admin/billing" },
    { name: "Housekeeping", icon: ClipboardDocumentListIcon, path: "/admin/housekeeping" },
    { name: "Reports", icon: ChartBarIcon, path: "/admin/reports" },
    { name: "Feedback", icon: ChatBubbleOvalLeftEllipsisIcon, path: "/admin/feedback" },
    { name: "Settings", icon: Cog6ToothIcon, path: "/admin/settings" },
  ];

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  // ✅ Fetch notifications
useEffect(() => {
  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:3000/notifications", {
        params: { role: "admin" }, // 🔹 sirf admin wali notifications
      });
      setNotifications(res.data.notifications || []);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
  };

  fetchNotifications();
}, []);


  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <motion.div
        animate={{ width: sidebarOpen ? 240 : 80 }}
        className="relative z-20 inset-y-0 left-0 h-screen transition-all duration-300 
        bg-gradient-to-br from-[#e6f7f6] via-[#84CECAFF] to-[#4CA19DFF] shadow-2xl"
      >
        {/* Brand */}
        <div className="flex items-center justify-center h-16 bg-teal-600 shadow-lg">
          <span className="font-heading text-white font-bold uppercase text-xl tracking-wide">
            {sidebarOpen ? "LuxuryStay" : "LS"}
          </span>
          <button className="text-teal-100" onClick={toggleSidebar}>
            {sidebarOpen ? (
              <XMarkIcon className=" ms-4 h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Links */}
        <nav className="font-navlinks  text-lg flex-1 px-2 py-4 space-y-2">
          {pages.map((page) => (
            <motion.div key={page.name} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to={page.path}
                className="flex items-center w-full px-4 py-2 rounded-lg text-teal-900 font-bold 
                font-medium hover:bg-[#20b2aa] hover:text-white transition-all duration-300"
              >
                <page.icon className=" h-6 w-6 mr-2 flex-shrink-0" />
                {sidebarOpen && page.name}
              </Link>
            </motion.div>
          ))}
        </nav>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between bg-gradient-to-br from-[#e6f7f6]  to-[#A4EBE7FF] h-16 px-4 sticky top-0 z-10 shadow-md">
          <div className="flex items-center space-x-4">
            <span className="font-heading text-2xl font-bold text-teal-700 tracking-wide hidden md:block">
              Admin Dashboard
            </span>
          </div>
          <div className="flex items-center space-x-4 relative">
    {/* 🔔 Notification Button */}
<div className="relative">
  <button
    className="relative text-teal-700 hover:text-[#20b2aa]"
    onClick={async () => {
      const newState = !openNotif;
      setOpenNotif(newState);

      if (newState) {
        try {
          await axios.put("http://localhost:3000/notifications/mark-all-read");
          setNotifications((prev) =>
            prev.map((notif) => ({ ...notif, is_read: true }))
          );
        } catch (err) {
          console.error("Failed to mark all as read", err);
        }
      }
    }}
  >
    <BellIcon className="h-7 w-7" />
    {notifications.some((n) => !n.is_read) && (
      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
        {notifications.filter((n) => !n.is_read).length}
      </span>
    )}
  </button>

  {/* 🔽 Dropdown */}
  {openNotif && (
    <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg rounded-lg border border-gray-200 z-50">
      <div className="max-h-60 overflow-y-auto">
        {notifications.length > 0 ? (
          notifications.map((n, i) => (
            <div
              key={i}
              className={`p-3 border-b last:border-0 text-sm ${
                n.is_read
                  ? "bg-white text-gray-800"
                  : "bg-teal-50 font-semibold text-teal-700"
              }`}
            >
              <span className="block">{n.message}</span>
              <span className="text-xs text-gray-400 mt-1 block">
                {new Date(n.createdAt).toLocaleString()}
              </span>
            </div>
          ))
        ) : (
          <p className="p-3 text-gray-500 text-sm text-center">No notifications</p>
        )}
      </div>
    </div>
  )}
</div>



            {/* User */}
            <UserCircleIcon className="h-8 w-8 text-teal-700" />
            <span className="text-teal-700 font-semibold font-subheading">{adminName}</span>
            <button
              className="font-subheading flex items-center space-x-1 text-teal-700 hover:text-[#20b2aa] font-semibold"
              onClick={handleLogout}
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Dashboard content */}
        <main className="flex-1 p-6 overflow-y-auto bg-[#f9fdfd]">{children}</main>
        <AdminFooter />
      </div>
    </div>
  );
};

export default AdminNav;
