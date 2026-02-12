import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  Legend, CartesianGrid, PieChart, Pie, Cell, LineChart, Line
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import {
  FaUsers, FaBed, FaClipboardList, FaDollarSign,
  FaPlus, FaTimes
} from "react-icons/fa";
import AdminNav from "../AdminNav/Index";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ totalRevenue: 0 });
  const [query, setQuery] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const COLORS = ["#20b2aa", "#f59e0b", "#ef4444", "#3b82f6"];

  // === Fetch ===
  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [roomsRes, bookingsRes, usersRes] = await Promise.all([
          axios.get("http://localhost:3000/rooms"),
          axios.get("http://localhost:3000/bookings"),
          axios.get("http://localhost:3000/users"),
        ]);

        setRooms(roomsRes.data.rooms || roomsRes.data || []);
        setBookings(bookingsRes.data.bookings || bookingsRes.data || []);
        setUsers(usersRes.data.users || usersRes.data || []);

        const revenue = (bookingsRes.data.bookings || bookingsRes.data || [])
          .reduce((acc, b) => acc + Number(b.total_amount || 0), 0);
        setStats({ totalRevenue: revenue });
      } catch (err) {
        toast.error("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // === Derived ===
  const bookingStatusData = useMemo(() => {
    const counts = { pending: 0, paid: 0, partial: 0 };
    bookings.forEach(b => {
      counts[b.payment_status] = (counts[b.payment_status] || 0) + 1;
    });
    return Object.keys(counts).map(k => ({ name: k, value: counts[k] }));
  }, [bookings]);

  const userGrowthData = useMemo(() => {
    const months = Array.from({ length: 12 }, (_, i) => ({
      name: new Date(0, i).toLocaleString("default", { month: "short" }),
      users: 0,
    }));
    users.forEach(u => {
      const d = new Date(u.joiningDate);
      months[d.getMonth()].users += 1;
    });
    return months;
  }, [users]);

  const chartData = useMemo(() => {
    const months = Array.from({ length: 12 }, (_, i) => ({
      name: new Date(0, i).toLocaleString("default", { month: "short" }),
      revenue: 0,
    }));
    bookings.forEach(b => {
      const d = new Date(b.check_in_date || b.createdAt);
      months[d.getMonth()].revenue += Number(b.total_amount || 0);
    });
    return months;
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    return bookings.filter(b => {
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        (b.user_id?.username || "").toLowerCase().includes(q) ||
        (b.room_id?.number && String(b.room_id.number).includes(q)) ||
        (b._id || "").toLowerCase().includes(q)
      );
    });
  }, [bookings, query]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-lg font-semibold text-gray-500">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <AdminNav>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen bg-gradient-to-r from-[#f0fdfa] to-[#f9f9f9]"
      >
        <Toaster position="top-right" />

        <main className="container mx-auto px-6 py-10 space-y-10">
          {/* === Stats === */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: "Rooms", value: rooms.length, icon: <FaBed />, color: "bg-[#20b2aa]" },
              { title: "Bookings", value: bookings.length, icon: <FaClipboardList />, color: "bg-[#ff7a59]" },
              { title: "Users", value: users.filter(u => u.role === "guest").length, icon: <FaUsers />, color: "bg-[#3b82f6]" },
              { title: "Staff", value: users.filter(u => u.role !== "guest").length, icon: <FaUsers />, color: "bg-[#3b82f6]" },
            
            ].map((c, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="rounded-2xl p-6 bg-white/70 backdrop-blur shadow-lg border border-gray-100 flex items-center gap-4"
              >
                <div className={`${c.color} p-4 rounded-full text-white text-xl`}>
                  {c.icon}
                </div>
                <div>
                  <div className="text-sm text-gray-500 font-subheading">{c.title}</div>
                  <div className="text-2xl font-bold text-gray-800">{c.value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* === Recent Bookings === */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-subheading text-lg font-semibold mb-2">Recent Bookings</h3>
              {filteredBookings.slice(0, 5).map((b, idx) => (
                <motion.div
                  key={b._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 rounded-xl bg-white shadow hover:shadow-md transition flex justify-between items-center"
                >
                  <div>
                    <div className=" font-body font-semibold text-[#20b2aa]">#{b.room_id?.number} • {b.room_id?.type}</div>
                    <div className=" font-body text-sm text-gray-600 ">{b.user_id?.username}</div>
                    <div className="text-xs text-gray-500">
                      {new Date(b.check_in_date).toLocaleDateString()} → {new Date(b.check_out_date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-800">₨ {b.total_amount}</div>
                    <div className="text-xs text-red-500">Remaining: ₨ {(b.total_amount - b.amount_paid).toFixed(2)}</div>
                    <button
                      onClick={() => setSelectedBooking(b)}
                      className="font-body mt-2 px-3 py-1 bg-[#20b2aa] text-white rounded text-xs"
                    >
                      View
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow">
                <h3 className="font-subheading font-semibold mb-3">Revenue (Year)</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#20b2aa" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow">
                <h3 className=" font-subheading font-semibold mb-3">Bookings by Status</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={bookingStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label>
                      {bookingStatusData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </motion.div>

          {/* === User Growth === */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl p-6 shadow"
          >
            <h3 className="font-subheading font-semibold mb-3">User Growth (Year)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#20b2aa" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </main>

        {/* === Booking Modal === */}
        <AnimatePresence>
          {selectedBooking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl relative"
              >
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                >
                  <FaTimes />
                </button>
                <h3 className="text-lg font-semibold mb-4">Booking Details</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-semibold">Booking ID:</span> {selectedBooking._id}</p>
                  <p><span className="font-semibold">Booking Source</span> {selectedBooking.source}</p>
                  <p><span className="font-semibold">Guest:</span> {selectedBooking.user_id?.username}</p>
                  <p><span className="font-semibold">Room:</span> #{selectedBooking.room_id?.number} • {selectedBooking.room_id?.type}</p>
                  <p><span className="font-semibold">Check-in:</span> {new Date(selectedBooking.check_in_date).toLocaleString()}</p>
                  <p><span className="font-semibold">Check-out:</span> {new Date(selectedBooking.check_out_date).toLocaleString()}</p>
                  <p><span className="font-semibold">Amount Paid:</span> ₨ {selectedBooking.amount_paid}</p>
                  <p><span className="font-semibold">Total:</span> ₨ {selectedBooking.total_amount}</p>
                  <p><span className="font-semibold">Remaining:</span> ₨ {(selectedBooking.total_amount - selectedBooking.amount_paid).toFixed(2)}</p>
                  <p><span className="font-semibold">Status:</span> {selectedBooking.payment_status}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AdminNav>
  );
}
