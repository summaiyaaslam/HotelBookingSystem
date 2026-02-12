import React, { useEffect, useState } from "react";
import AdminNav from "../AdminNav/Index";
import axios from "axios";
import { motion } from "framer-motion";
import { Pie, Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Reports = () => {
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [users, setUsers] = useState([]);

  // Fetch all data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bRes, rRes, tRes, revRes, uRes] = await Promise.all([
          axios.get("http://localhost:3000/bookings"),
          axios.get("http://localhost:3000/rooms"),
          axios.get("http://localhost:3000/tasks"),
          axios.get("http://localhost:3000/reviews"),
          axios.get("http://localhost:3000/users"),
        ]);

        setBookings(bRes.data.bookings || []);
        setRooms(rRes.data.rooms || []);
        setTasks(tRes.data.tasks || []);
        setReviews(revRes.data.myReviews || []);
        setUsers(uRes.data.users || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  // --- Prepare charts ---

  // Booking payment status
  const paymentData = {
    labels: ["Paid", "Pending", "Partial"],
    datasets: [
      {
        label: "Bookings Payment Status",
        data: [
          bookings.filter((b) => b.payment_status === "paid").length,
          bookings.filter((b) => b.payment_status === "pending").length,
          bookings.filter((b) => b.payment_status === "partial").length,
        ],
        backgroundColor: ["#20b2aa", "#facc15", "#ef4444"],
      },
    ],
  };

  // Rooms status
  const roomStatusData = {
    labels: ["Available", "Occupied", "Maintenance"],
    datasets: [
      {
        label: "Rooms Status",
        data: [
          rooms.filter((r) => r.status.toLowerCase() === "available").length,
          rooms.filter((r) => r.status.toLowerCase() === "occupied").length,
          rooms.filter((r) => r.status.toLowerCase() === "maintenance").length,
        ],
        backgroundColor: ["#22c55e", "#3b82f6", "#f87171"],
      },
    ],
  };

  // Tasks by priority
  const taskPriorityData = {
    labels: ["Normal", "High", "Urgent"],
    datasets: [
      {
        label: "Tasks by Priority",
        data: [
          tasks.filter((t) => t.priority === "normal").length,
          tasks.filter((t) => t.priority === "high").length,
          tasks.filter((t) => t.priority === "urgent").length,
        ],
        backgroundColor: ["#10b981", "#f59e0b", "#ef4444"],
      },
    ],
  };

  // Revenue over bookings (line chart)
  const revenueData = {
    labels: bookings.map((b) => new Date(b.createdAt).toLocaleDateString()),
    datasets: [
      {
        label: "Revenue",
        data: bookings.map((b) => b.amount_paid),
        borderColor: "#20b2aa",
        backgroundColor: "#20b2aa33",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  return (<>
    <AdminNav>
      <div className="space-y-10 p-6">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-heading text-4xl font-bold text-teal-700 text-center"
        >
          Reports Dashboard
        </motion.h1>

        {/* Charts Grid */}
       {/* Charts Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white shadow-lg rounded-2xl p-4 flex flex-col items-center"
  >
    <h2 className="font-semibold text-lg mb-2">Bookings Payment Status</h2>
    <div className="w-48 h-48">
      <Pie data={paymentData} />
    </div>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white shadow-lg rounded-2xl p-4 flex flex-col items-center"
  >
    <h2 className="font-semibold text-lg mb-2">Rooms Status</h2>
    <div className="w-48 h-48">
      <Pie data={roomStatusData} />
    </div>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white shadow-lg rounded-2xl p-4"
  >
    <h2 className="font-semibold text-lg mb-2">Tasks by Priority</h2>
    <div className="h-56">
      <Bar data={taskPriorityData} options={{ responsive: true }} />
    </div>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white shadow-lg rounded-2xl p-4"
  >
    <h2 className="font-semibold text-lg mb-2">Revenue over Time</h2>
    <div className="h-56">
      <Line data={revenueData} options={{ responsive: true }} />
    </div>
  </motion.div>
</div>


        {/* Recent Bookings */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="font-semibold text-xl mb-4">Recent Bookings</h2>
          <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse">
              <thead className="bg-[#20b2aa] text-white">
                <tr>
                  <th className="px-4 py-2">Guest</th>
                  <th className="px-4 py-2">Room</th>
                  <th className="px-4 py-2">Amount Paid</th>
                  <th className="px-4 py-2">Payment Status</th>
                  <th className="px-4 py-2">Booking source</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(-5).map((b) => (
                  <tr key={b._id} className="hover:bg-gray-100">
                    <td className="border px-4 py-2">{b.user_id?.username || "N/A"}</td>
                    <td className="border px-4 py-2">#{b.room_id?.number}</td>
                    <td className="border px-4 py-2">Rs.{b.amount_paid}</td>
                    <td className="border px-4 py-2">{b.payment_status}</td>
                    <td className="border px-4 py-2">{b.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Reviews */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="font-semibold text-xl mb-4">Recent Reviews</h2>
          <div className="space-y-2 max-h-64 overflow-auto">
            {reviews.slice(-5).map((r) => (
              <div key={r._id} className="border p-3 rounded-lg hover:bg-gray-50">
                <p className="font-semibold">{r.name} ({r.role}) - {r.rating}/5</p>
                <p>{r.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminNav>
    
    </>
  );
};

export default Reports;
