import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { CalendarDaysIcon, UserIcon, TrashIcon } from "@heroicons/react/24/outline";
import AdminNav from "../AdminNav/Index";
import Datepicker from "../../Datepicker";

const Reservation = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("staff"); // toggle state

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:3000/bookings");
        setBookings(res.data.bookings || []);
      } catch (err) {
        console.error(err);
        toast.error("No reservations");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:3000/editbooking/${id}`, { status: "approved" });
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: "approved" } : b))
      );
      toast.success("Booking Approved ✅");
    } catch (err) {
      toast.error("Failed to approve booking");
    }
  };

  const handleCancel = async (id) => {
    try {
      await axios.put(`http://localhost:3000/editbooking/${id}`, { status: "cancelled" });
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: "cancelled" } : b))
      );
      toast.success("Booking Cancelled ❌");
    } catch (err) {
      toast.error("Failed to cancel booking");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/deletebooking/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
      toast.success("Booking Deleted 🗑");
    } catch (err) {
      toast.error("Failed to delete booking");
    }
  };

  // Filter bookings by section
  const displayedBookings = bookings.filter(
    (b) => b.source === activeSection
  );

  return (<>
    <AdminNav>
      <Toaster position="top-center" reverseOrder={false} />
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-5xl font-bold text-teal-700 mb-6"
      >
        Reservations
      </motion.h2>

      {/* Toggle Buttons */}
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setActiveSection("staff")}
          className={`font-subheading px-4 py-2 rounded-lg font-semibold ${
            activeSection === "staff"
              ? "bg-[#20b2aa] text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Staff Bookings
        </button>
        <button
          onClick={() => setActiveSection("website")}
          className={`font-subheading  px-4 py-2 rounded-lg font-semibold ${
            activeSection === "website"
              ? "bg-[#20b2aa] text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Website Bookings
        </button>
      </div>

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
                {activeSection === "staff" && (
                  <th className="px-6 py-3 text-left">Staff</th>
                )}
                <th className="px-6 py-3 text-left">Room</th>
                <th className="px-6 py-3 text-left text-sm">
                  Check-In <br /> Check-Out
                </th>
                <th className="px-6 py-3 text-left text-sm">
                 Current <br /> Status
                </th>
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
                    {/* Guest */}
                    <td className="px-6 py-3 border-b text-gray-700">
                      <div className="flex items-center gap-2">
                        <UserIcon className="w-5 h-5 text-[#20b2aa]" />
                        <span>{booking.user_id?.username || "N/A"}</span>
                      </div>
                    </td>

                    {/* Staff (only for staff section) */}
                    {activeSection === "staff" && (
                      <td className="px-6 py-3 border-b text-gray-700">
                        {booking.staff_id
                          ? `${booking.staff_id.username} (${booking.staff_id.role})`
                          : "Not Assigned"}
                      </td>
                    )}

                    {/* Room */}
                    <td className="px-6 py-3 border-b text-gray-700">
                      <div className="flex flex-col">
                        <span className="font-medium text-[#20b2aa]">
                          Room #{booking.room_id?.number || "N/A"}
                        </span>
                        <span className="text-sm text-gray-500">
                          {booking.room_id?.type} | Rs.{booking.room_id?.price}
                        </span>
                      </div>
                    </td>

                    {/* Dates */}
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
            ? "bg-gray-100 text-gray-500"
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
                    {/* Amount */}
                    <td className="px-6 py-3 border-b font-semibold text-[#2e8b57]">
                      Rs.{paid}
                      <br />
                      <span
                        className={`text-sm font-medium ${
                          pendingAmount > 0
                            ? "text-red-500"
                            : "text-green-600"
                        }`}
                      >
                        {pendingAmount > 0
                          ? `Pending: Rs.${pendingAmount}`
                          : "Fully Paid"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-5 border-b flex items-center gap-2">
                      {booking.status === "pending" && (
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
                        <span className="px-3 py-1 rounded-lg text-sm bg-green-100 text-green-700 font-semibold">
                          Approved
                        </span>
                      )}

                      {booking.status === "cancelled" && (
                        <span className="px-3 py-1 rounded-lg text-sm bg-red-100 text-red-700 font-semibold">
                          Cancelled
                        </span>
                      )}

                       <td className="px-6 py-4 text-right">
    <button
      onClick={() => handleDelete(booking._id)}
      className="p-2 rounded-lg bg-gray-100 hover:bg-red-100 "
      title="Delete Booking"
    >
      <TrashIcon className="w-5 h-5 text-red-500" />
    </button>
  </td>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </AdminNav>
    </>
  );
};

export default Reservation;
