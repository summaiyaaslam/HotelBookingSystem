import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Link } from "react-router";

const YourReservations = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [newCheckIn, setNewCheckIn] = useState(null);
  const [newCheckOut, setNewCheckOut] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return;
      try {
        const res = await axios.get("http://localhost:3000/bookings");
        const userBookings = res.data.bookings.filter(
          (b) => b.user_id._id === user._id
        );
        setBookings(userBookings);
      } catch (err) {
        setError(err.response?.data?.msg || "Error fetching reservations");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user]);

  const handleCancel = (id) => {
    toast((t) => (
      <div className="p-3">
        <p className="text-[#20b2aa] font-semibold mb-2">Are you sure?</p>
        <div className="flex space-x-2">
          <button
            onClick={async () => {
              try {
                await axios.delete(`http://localhost:3000/deletebooking/${id}`);
                setBookings((prev) => prev.filter((b) => b._id !== id));
                toast.dismiss(t.id);
                toast.success("Booking cancelled successfully!", {
                  style: {
                    background: "#e6f7f6",
                    color: "#0f766e",
                    border: "1px solid #20b2aa",
                  },
                });
              } catch (err) {
                toast.dismiss(t.id);
                toast.error("Failed to cancel booking", {
                  style: {
                    background: "#ffeaea",
                    color: "#b91c1c",
                  },
                });
              }
            }}
            className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#20b2aa] to-[#4fd1c5] text-white text-sm hover:opacity-90 transition"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1 rounded-lg bg-gray-300 text-gray-800 text-sm hover:bg-gray-400 transition"
          >
            No
          </button>
        </div>
      </div>
    ));
  };

  const isTooClose = (checkInDate) => {
    const today = new Date();
    const checkIn = new Date(checkInDate);
    const diff = (checkIn - today) / (1000 * 60 * 60 * 24);
    return diff < 1;
  };

  const saveModification = async () => {
    if (!newCheckIn || !newCheckOut) {
      toast.error("Please select both check-in and check-out dates");
      return;
    }
    try {
      await axios.put(`http://localhost:3000/editbooking/${selectedBooking._id}`, {
        ...selectedBooking,
        check_in_date: newCheckIn,
        check_out_date: newCheckOut,
      });
      setBookings((prev) =>
        prev.map((b) =>
          b._id === selectedBooking._id
            ? { ...b, check_in_date: newCheckIn, check_out_date: newCheckOut }
            : b
        )
      );
      toast.success("Booking modified successfully!");
      setSelectedBooking(null);
      setNewCheckIn(null);
      setNewCheckOut(null);
    } catch (err) {
      toast.error("Failed to modify booking");
    }
  };

  if (!user)
    return (
      <>
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-[#20b2aa] mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Login to see your reservations
          </motion.h2>
          <p className="text-gray-600 mb-6">
            Please login to view, modify, or cancel your bookings.
          </p>
          <Link
            to="/login"
            className="px-6 py-2 bg-gradient-to-r from-[#20b2aa] to-[#4fd1c5] text-white rounded-lg hover:opacity-90 transition"
          >
            Go to Login
          </Link>
        </div>
        <Footer />
      </>
    );

  if (loading)
    return (
      <p className="text-center py-10 text-lg text-gray-600">
        Loading your reservations...
      </p>
    );

  if (error)
    return (
      <p className="text-center py-10 text-red-500 font-semibold">{error}</p>
    );

  if (bookings.length === 0)
    return (
      <>
        <Navbar />
        <p className="text-center py-10 text-gray-600">
          No reservations found.
        </p>
        <Footer />
      </>
    );

  return (
    <>
      <Navbar />
      <Toaster position="top-right" reverseOrder={false} />
      <div className="max-w-5xl mx-auto mt-11 p-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-8 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-[#20b2aa] to-[#4fd1c5]"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Your Reservations
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {bookings.map((booking, index) => {
            const { room_id } = booking;
            const nights =
              (new Date(booking.check_out_date) -
                new Date(booking.check_in_date)) /
              (1000 * 60 * 60 * 24);

            return (
            <motion.div
  key={booking._id}
  className="bg-gradient-to-br from-white to-[#e6f7f6] rounded-2xl shadow-xl border border-gray-100 p-5 hover:shadow-2xl transition relative overflow-hidden"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: index * 0.2 }}
>
  {/* Gradient top bar */}
  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#20b2aa] to-[#4fd1c5]" />

  <h3 className="text-xl font-bold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-[#20b2aa] to-[#4fd1c5] mb-2">
    Room #{room_id.number} - {room_id.type.charAt(0).toUpperCase() + room_id.type.slice(1)} 
    <span className={`ms-2 text-sm px-2 py-0.5 rounded-full text-white ${
        booking.status === "approved" ? "bg-green-500" :
   
        "bg-red-500"
      }`}>
        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)} 
      </span>
  </h3>

  <p className="text-gray-700 mb-3 italic">{room_id.description}</p>

  <div className="text-sm text-gray-700 space-y-2">
 
    <p className="flex items-center gap-1">
      <span className="font-semibold text-[#20b2aa]">Price/Night:</span>
      <span className="text-gray-800">Rs.{room_id.price}</span>
    </p>
    <p className="flex items-center gap-1">
      <span className="font-semibold text-[#20b2aa]">Check-in:</span>
      <span className="text-gray-800">{new Date(booking.check_in_date).toLocaleDateString()}</span>
    </p>
    <p className="flex items-center gap-1">
      <span className="font-semibold text-[#20b2aa]">Check-out:</span>
      <span className="text-gray-800">{new Date(booking.check_out_date).toLocaleDateString()}</span>
    </p>
    <p className="flex items-center gap-1">
      <span className="font-semibold text-[#20b2aa]">Nights:</span>
      <span className="text-gray-800">{nights}</span>
    </p>
    <p className="flex items-center gap-1">
      <span className="font-semibold text-[#20b2aa]">Total Amount:</span>
      <span className="text-gray-800">Rs. {booking.total_amount}</span>
    </p>
    <p className="flex items-center gap-1">
      <span className="font-semibold text-[#20b2aa]">Amount Paid:</span>
      <span className="text-gray-800">Rs.{booking.amount_paid} </span>
    </p>
    <p className="flex items-center gap-1">
  <span className="font-semibold text-[#20b2aa]">Remaining:</span>
  <span className="text-red-500 font-semibold">
    Rs. {booking.total_amount - booking.amount_paid}
     <span className={` ms-3 text-sm px-2 py-0.5 rounded-full font-semibold text-white ${
        booking.payment_status === "paid" ? "bg-green-500" :
        booking.payment_status === "partial" ? "bg-yellow-500" :
        "bg-red-500"
      }`}>
        {booking.payment_status.charAt(0).toUpperCase() + booking.payment_status.slice(1)} 
      </span>
  </span>
</p>

  </div>
 
  <div className="mt-3 border-t pt-3 text-sm text-gray-700 space-y-1">
    <h4 className="font-semibold text-[#20b2aa]">Guest Info</h4>
    <p>👤 {booking.user_id.username}</p>
    <p>📍 {booking.user_id.address}</p>
    <p>📞 {booking.user_id.phone}</p>
  </div>

<div className="mt-4 flex justify-end space-x-2">
  {booking.status === "pending" ? (
    <>
      <button
        onClick={() => handleCancel(booking._id)}
        className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#ff5f6d] to-[#ffc371] text-white text-sm hover:opacity-90 transition"
      >
        Cancel Booking
      </button>
      <button
        onClick={() => setSelectedBooking(booking)}
        className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#20b2aa] to-[#4fd1c5] text-white text-sm hover:opacity-90 transition"
      >
        Modify Booking
      </button>
        
    </>
    
  ) : (
<p className="text-sm italic mt-2">
  {booking.status === "approved" && (
    <span className="text-green-600 font-medium">
       Booking approved. If you want to change or cancel, please contact hotel
      management.
    </span>
  )}
  {booking.status === "cancelled" && (
    <span className="text-red-600 font-medium">
        Your booking has been cancelled.
    </span>
  )}
  
</p>

  )}
</div>

  

</motion.div>

            );
          })}
        </div>
      </div>

      {/* Modify Modal */}
      {selectedBooking && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md relative">
            {isTooClose(selectedBooking.check_in_date) ? (
              <div>
                <h3 className="text-xl font-bold mb-4 text-red-500">
                  Cannot Modify
                </h3>
                <p className="mb-4 text-gray-700">
                  You can't modify your booking because the check-in date is too
                  close. <br />
                  For further queries, email us at <b>support@hotel.com</b> or
                  call <b>+123456789</b>.
                </p>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-bold mb-4 text-[#20b2aa]">
                  Modify Booking
                </h3>
                <label className="block mb-2 text-sm font-medium">
                  Check-in Date
                </label>
                <DatePicker
                  selected={newCheckIn}
                  onChange={(date) => setNewCheckIn(date)}
                  minDate={new Date()}
                  dateFormat="yyyy-MM-dd"
                  placeholderText="Select new check-in"
                  className="w-full mb-4 p-2 border rounded-lg focus:ring-2 focus:ring-[#20b2aa] outline-none cursor-pointer"
                />

                <label className="block mb-2 text-sm font-medium">
                  Check-out Date
                </label>
                <DatePicker
                  selected={newCheckOut}
                  onChange={(date) => setNewCheckOut(date)}
                  minDate={newCheckIn || new Date()}
                  dateFormat="yyyy-MM-dd"
                  placeholderText="Select new check-out"
                  className="w-full mb-4 p-2 border rounded-lg focus:ring-2 focus:ring-[#20b2aa] outline-none cursor-pointer"
                />

                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveModification}
                    disabled={!newCheckIn || !newCheckOut}
                    className="px-4 py-2 bg-gradient-to-r from-[#20b2aa] to-[#4fd1c5] text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
      <Footer />
    </>
  );
};

export default YourReservations;
