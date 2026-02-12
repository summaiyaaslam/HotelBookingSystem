import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { ArrowsRightLeftIcon, UserIcon } from "@heroicons/react/24/outline";
import StaffNav from "../StaffNav/Index";
import { Link } from "react-router-dom";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [activeSection, setActiveSection] = useState("staff"); // toggle
const loggedInUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:3000/bookings");
        setBookings(res.data.bookings || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load reservations");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:3000/editbooking/${id}`, { status: "approved" });
      setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, status: "approved" } : b)));
      toast.success("Booking Approved ✅");
    } catch (err) {
      toast.error("Failed to approve booking");
    }
  };

  const handleCancel = async (id) => {
    try {
      await axios.put(`http://localhost:3000/editbooking/${id}`, { status: "cancelled" });
      setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, status: "cancelled" } : b)));
      toast.success("Booking Cancelled ❌");
    } catch (err) {
      toast.error("Failed to cancel booking");
    }
  };

  // ✅ Filter bookings by section & status
  const displayedBookings = bookings
    .filter((b) => b.source === activeSection)
    .filter((b) => (statusFilter === "all" ? true : b.status === statusFilter));

  return (
    <StaffNav>
      <Toaster position="top-center" reverseOrder={false} />
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-[#20b2aa] mb-6"
      >
        Reservations
      </motion.h2>

      {/* Toggle Sections */}
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setActiveSection("staff")}
          className={`px-4 py-2 rounded-lg font-semibold ${
            activeSection === "staff" ? "bg-[#20b2aa] text-white" : "bg-gray-100 text-gray-700"
          }`}
        >
          Staff Bookings
        </button>
        <button
          onClick={() => setActiveSection("website")}
          className={`px-4 py-2 rounded-lg font-semibold ${
            activeSection === "website" ? "bg-[#20b2aa] text-white" : "bg-gray-100 text-gray-700"
          }`}
        >
          Website Bookings
        </button>
      </div>

      {/* Status Filter */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap items-center gap-3 mb-6"
      >
        {["all", "approved", "pending", "cancelled"].map((status) => (
          <motion.button
            key={status}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-full text-sm font-semibold shadow-md transition ${
              statusFilter === status
                ? "bg-[#20b2aa] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </motion.button>
        ))}
      </motion.div>

      {loading ? (
        <p className="text-gray-600">Loading reservations...</p>
      ) : displayedBookings.length === 0 ? (
        <p className="text-gray-500">No reservations found for this section.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-lg rounded-2xl">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-[#20b2aa] to-[#2e8b57] text-white">
                <th className="px-6 py-3 text-left">Guest</th>
                {activeSection === "staff" && <th className="px-6 py-3 text-left">Staff</th>}
                <th className="px-6 py-3 text-left">Room</th>
                <th className="px-6 py-3 text-left text-sm">Check-In <br /> Check-Out</th>
                <th className="px-6 py-3 text-left text-sm">Current <br />Status</th>
                <th className="px-6 py-3 text-left">Amount</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayedBookings.map((booking, idx) => {
                const totalAmount = booking.total_amount || 0;
                const paid = booking.amount_paid || 0;
                const pendingAmount = totalAmount - paid;

                return (
                  <motion.tr
                    key={booking._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-[#e6f7f7] transition"
                  >
                    <td className="px-6 py-3 border-b text-gray-700 flex items-center gap-2">
                      <UserIcon className="w-5 h-5 text-[#20b2aa]" />
                      {booking.user_id?.username || "N/A"}
                    </td>

                    {activeSection === "staff" && (
                      <td className="px-6 py-3 border-b text-gray-700">
                        {booking.staff_id
                          ? `${booking.staff_id.username} (${booking.staff_id.role})`
                          : "Not Assigned"}
                      </td>
                    )}

                    <td className="px-6 py-3 border-b text-gray-700">
                      Room #{booking.room_id?.number || "N/A"} | {booking.room_id?.type} | Rs.
                      {booking.room_id?.price}
                    </td>

                    <td className="px-6 py-3 border-b text-gray-600">
                      {new Date(booking.check_in_date).toLocaleDateString()}
                      <br />
                      {new Date(booking.check_out_date).toLocaleDateString()}
                    </td>
{/* currentStatus */}
<td className="px-8 py-3 border-b text-gray-700">
  <div className="flex flex-col">
    <span
      className={`capitalize text-sm font-semibold px-3 py-1 rounded-lg w-fit
        ${
          booking.currentStatus === "reserved"
            ?  "bg-gray-100 text-gray-500"
            : booking.currentStatus === "checked-in"
            ? "bg-[#A9E9E7FF] text-[#145E5AFF]"
            : booking.currentStatus === "checked-out"
            ? "bg-green-200 text-green-700"
            : booking.currentStatus === "cancelled"
            ? "bg-red-100 text-red-700"
            : "bg-gray-100 text-gray-500"
        }
      `}
    >
      {booking.currentStatus || "N/A"}
    </span>
  </div>
</td>

                    <td className="px-6 py-3 border-b font-semibold text-[#2e8b57]">
                      Rs.{paid}
                      <br />
                      <span
                        className={`text-sm font-medium ${
                          pendingAmount > 0 ? "text-red-500" : "text-green-600"
                        }`}
                      >
                        {pendingAmount > 0 ? `Pending: Rs.${pendingAmount}` : "Fully Paid"}
                      </span>
                    </td>

                    <td className="px-6 py-3 border-b flex items-center justify-between gap-2">
                      <div className="flex gap-2">
                      {booking.status === "pending" && loggedInUser?.role !== "Receptionist" && (
                          <>
                            <button
                              onClick={() => handleApprove(booking._id)}
                              className="px-3 py-1 text-sm rounded-lg bg-green-500 text-white hover:bg-green-600"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleCancel(booking._id)}
                              className="px-5 py-1 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600"
                            >
                              Cancel
                            </button>
                          </>
                        )}

                        {booking.status === "approved" && (
                          <span className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-lg font-semibold">
                            Approved
                          </span>
                        )}

                        {booking.status === "cancelled" && (
                          <span className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg font-semibold">
                            Cancelled
                          </span>
                        )}
                      </div>

                      <Link
                        to={`/booking/${booking._id}`}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#20b2aa] text-white hover:bg-[#1fa79a] transition shadow-md"
                      >
                        <ArrowsRightLeftIcon className="w-4 h-4" /> View
                      </Link>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </StaffNav>
  );
};

export default Bookings;
