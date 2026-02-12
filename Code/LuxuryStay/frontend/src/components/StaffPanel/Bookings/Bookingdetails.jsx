// BookingDetail.jsx (Teal Theme)
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import StaffNav from "../StaffNav/Index";
import toast, { Toaster } from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
const BookingDetail = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    check_in_date: null,
    check_out_date: null,
  });
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/bookings/${id}`);
        setBooking(res.data.booking);
        setFormData(res.data.booking);
      } catch (err) {
        console.error("Error fetching booking:", err);
      }
    };
    fetchBooking();
  }, [id]);

  if (!booking) return <p className="p-6 text-gray-500 text-lg">Loading booking details...</p>;

  const pending = booking.total_amount - booking.amount_paid;

  const calculateTotal = (checkIn, checkOut, pricePerNight) => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays * pricePerNight : 0;
  };

  const calculatePending = (total, paid) => {
    return total - paid >= 0 ? total - paid : 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedForm = { ...formData, [name]: value };

    if (name === "check_in_date" || name === "check_out_date") {
      const roomPrice = booking?.room_id?.price || 0;
      updatedForm.total_amount = calculateTotal(
        name === "check_in_date" ? value : formData.check_in_date,
        name === "check_out_date" ? value : formData.check_out_date,
        roomPrice
      );
    }

    if (name === "amount_paid" || updatedForm.total_amount) {
      updatedForm.pending = calculatePending(
        updatedForm.total_amount || formData.total_amount,
        name === "amount_paid" ? value : formData.amount_paid
      );
    }

    if ((updatedForm.pending || 0) === 0) {
      updatedForm.payment_status = "paid";
    } else if ((updatedForm.amount_paid || 0) > 0) {
      updatedForm.payment_status = "partial";
    } else {
      updatedForm.payment_status = "pending";
    }

    setFormData(updatedForm);
  };

  const handleCheckInChange = (date) => {
    setFormData((prev) => ({
      ...prev,
      check_in_date: date,
      // agar check-out date choti hai check-in se, to null kar do
      check_out_date:
        prev.check_out_date && date >= prev.check_out_date
          ? null
          : prev.check_out_date,
    }));
  };

  const handleCheckOutChange = (date) => {
    setFormData((prev) => ({
      ...prev,
      check_out_date: date,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.put(`http://localhost:3000/editbooking/${id}`, formData);

    // Option 1: agar backend populated object bhejta hai
    if (res.data.updatedBooking) {
      setBooking(res.data.updatedBooking);
      setFormData(res.data.updatedBooking);
    }

    // Option 2: safe way -> dobara fetch karo
    else {
      const refetch = await axios.get(`http://localhost:3000/bookings/${id}`);
      setBooking(refetch.data.booking);
      setFormData(refetch.data.booking);
    }

    setIsModalOpen(false);
    toast.success("Booking updated successfully!");
  } catch (err) {
    console.error("Error updating booking:", err.response?.data || err.message);
    toast.error("Failed to update booking!");
  }
};



  return (
    <StaffNav>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center p-6 mb-6">
            <div>
              <h1 className="text-4xl font-extrabold text-[#20b2aa] tracking-wide drop-shadow-sm">
                Booking Details
              </h1>
              <p className="text-gray-600 mt-1 font-medium italic">
                Room {booking.room_id?.number} booked by {booking.staff_id?.username}
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                to="/staff/booking"
                className="px-6 py-2 bg-gray-200 text-gray-700 font-medium rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-transform duration-300"
              >
                Back to Bookings
              </Link>
              <button
              onClick={() => {
    setFormData(booking); // current booking values set
    setIsModalOpen(true);
  }}

                className="px-6 py-2 bg-[#20b2aa] text-white font-medium rounded-lg shadow-md hover:bg-[#1a9a96] hover:shadow-xl hover:-translate-y-1 transition-transform duration-300"
              >
                Edit Booking
              </button>
            </div>
          </div>

          {/* Booking Info Cards */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-8 space-y-6">
              <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
                <h2 className="font-bold text-2xl text-[#20b2aa] tracking-wide mb-4 drop-shadow-sm">
                  Guest Information
                </h2>
                <div className="grid grid-cols-2 gap-4 text-gray-700">
                  <p className="font-medium leading-relaxed"><strong>Name:</strong> {booking.user_id?.username}</p>
                  <p className="font-medium leading-relaxed"><strong>Email:</strong> {booking.user_id?.email}</p>
                  <p className="font-medium leading-relaxed"><strong>Phone:</strong> {booking.user_id?.phone || "N/A"}</p>
                  <p className="font-medium leading-relaxed"><strong>Address:</strong> {booking.user_id?.address || "N/A"}</p>
                </div>
              </div>

              <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
                <h2 className="font-bold text-2xl text-[#20b2aa] tracking-wide mb-4 drop-shadow-sm">
                  Staff Information
                </h2>
                <div className="grid grid-cols-2 gap-4 text-gray-700">
                  <p className="font-medium leading-relaxed"><strong>Name:</strong> {booking.staff_id?.username}</p>
                  <p className="font-medium leading-relaxed"><strong>Email:</strong> {booking.staff_id?.email}</p>
                  <p className="font-medium leading-relaxed"><strong>Role:</strong> {booking.staff_id?.role}</p>
                  <p className="font-medium leading-relaxed"><strong>Shift Timing:</strong> {booking.staff_id?.shiftTiming}</p>
                </div>
              </div>
            </div>

            <div className="col-span-4">
              <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
                <h2 className="font-bold text-2xl text-[#20b2aa] tracking-wide mb-4 drop-shadow-sm">
                  Room & Payment Summary
                </h2>
                <div className="space-y-2 text-gray-700">
                  <p className="font-medium leading-relaxed"><strong>Room Number:</strong> {booking.room_id?.number}</p>
                  <p className="font-medium leading-relaxed"><strong>Check-in:</strong> {new Date(booking.check_in_date).toLocaleDateString()}</p>
                  <p className="font-medium leading-relaxed"><strong>Check-out:</strong> {new Date(booking.check_out_date).toLocaleDateString()}</p>
                  <p className="font-medium leading-relaxed"><strong>Total Amount:</strong> RS {booking.total_amount}</p>
                  <p className="font-medium leading-relaxed"><strong>Amount Paid:</strong> RS {booking.amount_paid}</p>
                  <p className="text-red-600 font-bold leading-relaxed"><strong>Pending:</strong> RS {pending}</p>
                  <p className="font-medium leading-relaxed"><strong>Status:</strong> {booking.status}</p>
                  <p className="font-medium leading-relaxed"><strong>Payment Status:</strong> {booking.payment_status}</p>
                  <p className="font-medium leading-relaxed"><strong>Current Status:</strong> {booking.currentStatus}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Edit Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
              <div className="bg-white rounded-2xl w-11/12 max-w-lg p-6 shadow-2xl relative animate-fadeIn">
                <h2 className="text-2xl font-bold text-[#20b2aa] mb-4">Edit Booking</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium mb-1">Room Number</label>
                      <input
                        type="text"
                        value={booking?.room_id?.number || ""}
                        readOnly
                        className="w-full p-2 border rounded-lg bg-gray-100 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block font-medium mb-1">Status</label>
                      <select
                        name="currentStatus"
                        value={formData.currentStatus || "reserved"}
                        onChange={handleChange}
                        className="w-full p-2 border rounded-lg"
                      >
                        <option value="reserved">Reserved</option>
                        <option value="checked-in">Checked-in</option>
                        <option value="checked-out">Checked-out</option>
                       </select>
                    </div>
                  </div>

         <div className="grid grid-cols-2 gap-4">
      {/* ✅ Check-in Date */}
      <div>
        <label className="block font-medium mb-1">Check-in</label>
        <DatePicker
          selected={formData.check_in_date}
          onChange={handleCheckInChange}
          minDate={new Date()} // past date disable
          dateFormat="dd/MM/yyyy"
          placeholderText="Select check-in date"
          className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#20b2aa]"
        />
      </div>

      {/* ✅ Check-out Date */}
      <div>
        <label className="block font-medium mb-1">Check-out</label>
        <DatePicker
          selected={formData.check_out_date}
          onChange={handleCheckOutChange}
      minDate={
  formData.check_in_date
    ? new Date(
        (formData.check_in_date instanceof Date
          ? formData.check_in_date
          : new Date(formData.check_in_date)
        ).getTime() + 24 * 60 * 60 * 1000
      )
    : new Date()
}

          dateFormat="dd/MM/yyyy"
          placeholderText="Select check-out date"
          className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#20b2aa]"
        />
      </div>
    </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium mb-1">Total Amount</label>
                      <input
                        type="number"
                        value={formData.total_amount || 0}
                        readOnly
                        className="w-full p-2 border rounded-lg bg-gray-100 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block font-medium mb-1">Amount Paid</label>
                      <input
                        type="number"
                        name="amount_paid"
                        value={formData.amount_paid || ""}
                        onChange={handleChange}
                        className="w-full p-2 border rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium mb-1">Pending</label>
                      <input
                        type="number"
                        value={formData.pending || 0}
                        readOnly
                        className="w-full p-2 border rounded-lg bg-gray-100 cursor-not-allowed"
                      />
                    </div>
                    {(formData.pending || 0) > 0 && (
                      <div>
                        <label className="block font-medium mb-1">Payment Status</label>
                        <select
                          name="payment_status"
                          value={formData.payment_status || "pending"}
                          onChange={handleChange}
                          className="w-full p-2 border rounded-lg"
                        >
                          <option value="pending">Pending</option>
                          <option value="partial">Partial</option>
                          <option value="paid">Paid</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#20b2aa] text-white hover:bg-[#1a9a96]"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </StaffNav>
  );
};

export default BookingDetail;
