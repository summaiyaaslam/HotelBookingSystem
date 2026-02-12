// StaffPanel.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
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
  BellIcon,
} from "@heroicons/react/24/outline";
import axios from "axios";

const StaffNav = ({ children }) => {
  const role = localStorage.getItem("role");
  const user = JSON.parse(localStorage.getItem("user"));
  const staffName = user?.username || "Staff";

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [openNotif, setOpenNotif] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

 // 🔹 Fetch notifications only if Manager or Housekeeping
useEffect(() => {
  if ((role?.toLowerCase() === "manager" || role?.toLowerCase() === "housekeeping") && user?._id) {
    axios
      .get("http://localhost:3000/notifications", {
        params: { userId: user._id, role: role?.toLowerCase() },
      })
      .then((res) => {
        setNotifications(res.data.notifications || []);
      })
      .catch((err) => console.error("Failed to load notifications", err));
  }
}, [role, user]);




  // Define pages based on role
  const allPages = {
    Receptionist: [
      { name: "Dashboard", icon: HomeIcon, path: "/staff" },
      { name: "Guests", icon: UserCircleIcon, path: "/staff/guest" },
      { name: "Rooms", icon: BuildingOffice2Icon, path: "/staff/rooms" },
      { name: "Bookings", icon: CalendarIcon, path: "/staff/booking" },
      { name: "Billing", icon: CreditCardIcon, path: "/staff/billing" },
      { name: "Settings", icon: WrenchIcon, path: "/staff/settings" },

    ],
    Housekeeping: [
      { name: "Dashboard", icon: HomeIcon, path: "/staff/housekeeping" },
      { name: "Rooms", icon: BuildingOffice2Icon, path: "/staff/rooms" },
            { name: "Settings", icon: WrenchIcon, path: "/staff/settings" },
    ],
    Manager: [
      { name: "Dashboard", icon: HomeIcon, path: "/staff" },
      { name: "Staff", icon: UsersIcon, path: "/staff/staff" },
      { name: "Guests", icon: UserCircleIcon, path: "/staff/guest" },
      { name: "Rooms", icon: BuildingOffice2Icon, path: "/staff/rooms" },
      { name: "Bookings", icon: CalendarIcon, path: "/staff/booking" },
      { name: "Billing", icon: CreditCardIcon, path: "/staff/billing" },
      { name: "Housekeeping", icon: ClipboardDocumentListIcon, path: "/staff/housekeeping" },
      { name: "Reports", icon: ChartBarIcon, path: "/staff/reports" },
            { name: "Settings", icon: WrenchIcon, path: "/staff/settings" },
    ],
  };

  const pages = allPages[role] || [];

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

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
           <Link
    to="/staff"
    className="text-white font-bold uppercase text-xl tracking-wide hover:text-gray-200 transition"
  >
    {sidebarOpen ? "LuxuryStay" : "LS"}
  </Link>
          <button className="text-teal-100" onClick={toggleSidebar}>
            {sidebarOpen ? (
              <XMarkIcon className=" ms-4 h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 px-2 py-4 space-y-2">
          {pages.map((page) => (
            <motion.div
              key={page.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to={page.path}
                className="flex items-center w-full px-4 py-2 rounded-lg text-teal-900
                   font-medium hover:bg-[#20b2aa] hover:text-white transition-all duration-300"
              >
                <page.icon className="h-6 w-6 mr-2 flex-shrink-0" />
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
            <span className="text-xl font-bold text-teal-700 tracking-wide hidden md:block">
              Staff Dashboard
            </span>
          </div>
          <div className="flex items-center space-x-4 relative">
     {/* 🔔 Notification -- For Manager & Housekeeping */}
{(role  === "Manager"  ) && (
  <div className="relative">
    <button
      className="relative text-teal-700 hover:text-[#20b2aa]"
      onClick={() => setOpenNotif(!openNotif)}
    >
      <BellIcon className="h-7 w-7" />
      {notifications.some((n) => !n.is_read) && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
          {notifications.filter((n) => !n.is_read).length}
        </span>
      )}
    </button>

    {/* Notification Tab */}
    {openNotif && (
      <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg rounded-xl border border-gray-200 z-50">
        <button
          onClick={async () => {
            try {
              await axios.put("http://localhost:3000/notifications/mark-all-read", {
                userId: user._id,
                role: role,
              });
              setNotifications((prev) =>
                prev.map((n) => ({ ...n, is_read: true }))
              );
            } catch (err) {
              console.error("Failed to mark as read", err);
            }
          }}
          className="w-full text-center py-2 text-sm text-[#20b2aa] font-semibold border-t hover:bg-[#e6f7f6]"
        >
          Mark all as read
        </button>
        <div className="p-3 font-semibold text-teal-700 border-b">Notifications</div>
        <ul className="max-h-60 overflow-y-auto">
          {notifications.length > 0 ? (
            notifications.map((notif, idx) => (
              <li
                key={idx}
                className={`px-4 py-2 text-sm ${
                  notif.is_read ? "text-gray-600" : "text-teal-800 font-semibold"
                } hover:bg-gray-100 cursor-pointer`}
              >
                {notif.message}
              </li>
            ))
          ) : (
            <li className="px-4 py-2 text-sm text-gray-500">No notifications</li>
          )}
        </ul>
      </div>
    )}
  </div>
)}


            {/* User */}
            <UserCircleIcon className="h-8 w-8 text-teal-700" />
            <span className="text-teal-700 font-semibold">{staffName}</span>
            <button
              className="flex items-center space-x-1 text-teal-700 hover:text-[#20b2aa] font-semibold"
              onClick={handleLogout}
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Dashboard content */}
        <main className="flex-1 p-6 overflow-y-auto bg-[#f9fdfd]">{children}</main>
      </div>
    </div>
  );
};

export default StaffNav;
