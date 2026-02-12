import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import StaffNav from "../StaffNav/Index";
import { Link } from "lucide-react";
import {
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  BellIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

const StaffDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookingsRes = await axios.get("http://localhost:3000/bookings");
        setBookings(bookingsRes.data.bookings || []);

        const tasksRes = await axios.get("http://localhost:3000/tasks");
        setTasks(tasksRes.data.tasks || []);

        const notifRes = await axios.get("http://localhost:3000/notifications?role=staff");
        setNotifications(notifRes.data.notifications || []);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      }
    };
    fetchData();
  }, []);

  // 📊 Stats for bookings
  const totalBookings = bookings.length;
  const approved = bookings.filter((b) => b.status === "approved").length;
  const cancelled = bookings.filter((b) => b.status === "cancelled").length;
  const pending = bookings.filter((b) => b.status === "pending").length;

  return (
    <StaffNav>
      <div className="p-6 space-y-8">
        <h1 className="text-3xl font-bold text-[#20b2aa]">Staff Dashboard</h1>

        {/* 📊 Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl shadow-lg bg-white flex items-center gap-4"
          >
            <ClipboardDocumentListIcon className="w-10 h-10 text-[#20b2aa]" />
            <div>
              <p className="text-gray-500 text-sm">Total Bookings</p>
              <h2 className="text-2xl font-bold">{totalBookings}</h2>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl shadow-lg bg-white flex items-center gap-4"
          >
            <CheckCircleIcon className="w-10 h-10 text-green-500" />
            <div>
              <p className="text-gray-500 text-sm">Approved</p>
              <h2 className="text-2xl font-bold">{approved}</h2>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl shadow-lg bg-white flex items-center gap-4"
          >
            <XCircleIcon className="w-10 h-10 text-red-500" />
            <div>
              <p className="text-gray-500 text-sm">Cancelled</p>
              <h2 className="text-2xl font-bold">{cancelled}</h2>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl shadow-lg bg-white flex items-center gap-4"
          >
            <ClockIcon className="w-10 h-10 text-yellow-500" />
            <div>
              <p className="text-gray-500 text-sm">Pending</p>
              <h2 className="text-2xl font-bold">{pending}</h2>
            </div>
          </motion.div>
        </div>

        {/* 📌 Recent Reservations + Recent Tasks + Notifications */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Reservations */}
          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-4 text-[#20b2aa] flex justify-between">
              Recent Reservations
              <button
                onClick={() => navigate("/staff/booking")}
                className="text-sm text-[#20b2aa] hover:underline"
              >
                View More
              </button>
            </h3>
            <div className="space-y-3">
              {bookings.slice(0, 5).map((b) => (
                <motion.div
                  key={b._id}
                  whileHover={{ scale: 1.02 }}
                  className="p-3 border-l-4 border-[#20b2aa] bg-gray-50 rounded shadow"
                >
                  <p className="font-semibold">{b.user_id?.username || "Guest"}</p>
                  <p className="text-xs text-gray-600">
                    Room #{b.room_id?.number} – {b.status}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(b.check_in_date).toLocaleDateString()} →{" "}
                    {new Date(b.check_out_date).toLocaleDateString()}
                  </p>
                </motion.div>
              ))}
              {bookings.length === 0 && (
                <p className="text-gray-500 text-sm">No reservations yet.</p>
              )}
            </div>
          </div>

          {/* Recent Tasks */}
          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-4 text-[#20b2aa] flex justify-between">
              Recent Tasks
              <button
                onClick={() => navigate("/staff/housekeeping")}
                className="text-sm text-[#20b2aa] hover:underline"
              >
                View More
              </button>
            </h3>
            <div className="space-y-3">
              {tasks.slice(0, 5).map((task) => (
                <motion.div
                  key={task._id}
                  whileHover={{ scale: 1.02 }}
                  className="p-3 border-l-4 border-[#20b2aa] bg-gray-50 rounded shadow flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold">
                      Room #{task.roomId?.number || "N/A"} – {task.taskType}
                    </p>
                    <p className="text-xs text-gray-600">
                      Assigned To: {task.assignedTo?.username || "Unassigned"}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      task.priority === "urgent"
                        ? "bg-red-200 text-red-800"
                        : task.priority === "high"
                        ? "bg-yellow-200 text-yellow-800"
                        : "bg-green-200 text-green-800"
                    }`}
                  >
                    {task.priority}
                  </span>
                </motion.div>
              ))}
              {tasks.length === 0 && (
                <p className="text-gray-500 text-sm">No tasks yet.</p>
              )}
            </div>
          </div>

       {/* Notifications Preview */}
<div className="bg-white shadow-lg rounded-2xl p-6">
  <h3 className="text-xl font-semibold mb-4 text-[#20b2aa] flex justify-between items-center">
    Notifications
    {notifications.length > 0 && (
      <Link
        to="/staff/notifications"
        className="text-sm text-[#20b2aa] hover:underline font-medium"
      >
        View All
      </Link>
    )}
  </h3>

  <div className="space-y-3">
    {notifications
      .filter((n) => n.recipient_type === "manager") // ✅ sirf Manager ki
      .slice(0, 5)
      .map((n) => (
        <motion.div
          key={n._id}
          whileHover={{ scale: 1.02 }}
          className="p-3 bg-gray-50 rounded shadow flex items-center gap-3"
        >
          <BellIcon className="w-5 h-5 text-[#20b2aa]" />
          <p className="text-sm">{n.message}</p>
        </motion.div>
      ))}

    {notifications.filter((n) => n.recipient_type === "manager").length === 0 && (
      <p className="text-gray-500 text-sm">No manager notifications yet.</p>
    )}
  </div>
</div>

        </div>
      </div>
    </StaffNav>
  );
};

export default StaffDashboard;
