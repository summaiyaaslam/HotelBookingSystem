import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { FaDollarSign, FaBed, FaCheckCircle, FaTimesCircle ,FaWifi,FaConciergeBell,FaUtensils,FaSnowflake} from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

const UserRoomDetail = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [openPicker, setOpenPicker] = useState(false);

  const today = new Date();

  const [formData, setFormData] = useState({
    number_of_guests: 1,
    check_in_date: "",
    check_out_date: "",
    payment_method: "cash",
    amount_paid: 0,
    total_amount: 0,
    payment_status: "pending",
    status: "pending",
  });

  // Fetch room
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/room/${id}`);
        setRoom(res.data.room);
      } catch (err) {
        setError(err.response?.data?.msg || "Error fetching room");
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  // Calculate nights
  const calculateNights = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0;
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diff = (outDate - inDate) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  // Update total amount and status
  useEffect(() => {
    if (!room) return;
    const nights = calculateNights(formData.check_in_date, formData.check_out_date);
    const total = nights * Number(room.price);

    let status = "pending";
    if (Number(formData.amount_paid) >= total && total > 0) status = "paid";
    else if (Number(formData.amount_paid) > 0 && Number(formData.amount_paid) < total)
      status = "partial";

    setFormData((prev) => ({
      ...prev,
      total_amount: total,
      payment_status: status,
    }));
  }, [formData.check_in_date, formData.check_out_date, formData.amount_paid, room]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      toast.error("Please login to book a room!");
      return;
    }
    const userId = user._id;
    const WEBSITE_STAFF_ID = "68b2083af05d67f7442afdc6";

    const { staff_id, ...dataWithoutStaff } = formData;
    const bookingData = {
      ...dataWithoutStaff,
      staff_id: WEBSITE_STAFF_ID,
      user_id: userId,
      room_id: room._id,
    };

    try {
      await axios.post("http://localhost:3000/addbooking", bookingData);
      toast.success("Room booked successfully!");
      setShowModal(false);
    } catch (err) {
      toast.error(err.response?.data?.msg || "Booking failed");
    }
  };

  if (loading) return <p className="text-center py-20">Loading room...</p>;
  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;
  if (!room) return <p className="text-center py-20">Room not found</p>;

  return (
    <>
      <Navbar />
      <Toaster position="top-right" reverseOrder={false} />
  <motion.h2
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="text-4xl font-heading uppercase font-bold text-center text-[#20b2aa]"
  style={{ marginTop: "5rem" }} // or marginTop: 8 for 8px
>
   Room Details
</motion.h2>

      <div className="mt-6 max-w-5xl mx-auto p-6">
        {/* Room Header */}
        <div className="flex flex-col md:flex-row gap-6 bg-white shadow-lg rounded-2xl overflow-hidden">
          {/* Image Gallery */}
          <div className="md:w-1/2">
            {room.images && room.images.length > 0 ? (
              <img
                src={`http://localhost:3000${room.images[0]}`}
                alt={room.type}
                className="w-full h-96 object-cover"
              />
            ) : (
              <div className="w-full h-96 flex items-center justify-center bg-gray-200">
                No Image Available
              </div>
            )}
          </div>

       {/* Room Details */}
<div className="md:w-1/2 p-6 flex flex-col justify-between">
  <div>
    <h2 className="text-3xl font-bold text-[#20b2aa] mb-2">
      {room.type.charAt(0).toUpperCase() + room.type.slice(1)} Room #{room.number}
    </h2>
    <p className="text-gray-700 mb-4">{room.description}</p>

    <p className="text-xl font-semibold flex items-center gap-1 mb-2">
      <FaDollarSign className="text-[#20b2aa]" /> {room.price}/night
    </p>

    <p className="flex items-center gap-2 mb-4">
      Status:{" "}
      {room.status.toLowerCase() === "available" ? (
        <FaCheckCircle className="text-green-500" />
      ) : (
        <FaTimesCircle className="text-red-500" />
      )}
      {room.status}
    </p>

    {/* Amenities */}
    <div className="mb-4 space-y-1">
      <p className="flex items-center gap-2 text-gray-700">
        <FaWifi className="text-[#20b2aa]" /> Free WiFi
      </p>
      <p className="flex items-center gap-2 text-gray-700">
        <FaConciergeBell className="text-[#20b2aa]" /> 24/7 Service
      </p>
      <p className="flex items-center gap-2 text-gray-700">
        <FaUtensils className="text-[#20b2aa]" /> Room Service
      </p>
      <p className="flex items-center gap-2 text-gray-700">
        <FaSnowflake className="text-[#20b2aa]" /> Air Conditioning
      </p>
    </div>
  </div>

  {/* Book Button */}
  <button
    onClick={() => setShowModal(true)}
    className="mt-4 px-6 py-2 rounded-xl bg-[#20b2aa] text-white font-semibold hover:bg-[#1b9991] transition"
  >
    Book Room
  </button>

  {/* Note */}
  <p className="mt-3 text-sm text-gray-500 italic">
    Note: Bookings cannot be modified if the check-in date is within 1 day.
  </p>
</div>

        </div>

        {/* Booking Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
              <h3 className="text-xl font-bold text-[#20b2aa] mb-4">Book Room  {room.number}</h3>

              <form onSubmit={handleBooking} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label>Guests</label>
                    <input
                      type="number"
                      name="number_of_guests"
                      value={formData.number_of_guests}
                      onChange={handleChange}
                      className="w-full border rounded p-2"
                    />
                  </div>
                  <div>
                   <label>Price Per night</label>
                    <input
                      type="text"
                      value={room.price}
                      readOnly
                      className=" uppercase  w-full border rounded p-2  bg-[#D0F5F3FF]  font-semibold"
                    />
                  </div>
                </div>

   <div className="grid grid-cols-2 gap-3">
      {/* Check-in */}
      <div>
        <label className="block mb-1 font-medium">Check-in *</label>
        <DatePicker
          selected={formData.check_in_date}
          onChange={(date) => setFormData({ ...formData, check_in_date: date })}
          selectsStart
          startDate={formData.check_in_date}
          endDate={formData.check_out_date}
          minDate={today}
          dateFormat="dd/MM/yyyy"
          placeholderText="Select check-in date"
          className="w-full border rounded p-2 focus:ring-2 focus:ring-[#20b2aa]"
        />
      </div>

      {/* Check-out */}
      <div>
        <label className="block mb-1 font-medium">Check-out *</label>
        <DatePicker
          selected={formData.check_out_date}
          onChange={(date) => setFormData({ ...formData, check_out_date: date })}
          selectsEnd
          startDate={formData.check_in_date}
          endDate={formData.check_out_date}
          minDate={formData.check_in_date || today}
          dateFormat="dd/MM/yyyy"
          placeholderText="Select check-out date"
          className="w-full border rounded p-2 focus:ring-2 focus:ring-[#20b2aa]"
        />
      </div>
    </div>


                <div className="grid grid-cols-2 gap-3">
                  <div>
                     <label>Payment Status</label>
                    <input
                      type="text"
                      value={formData.payment_status}
                      readOnly
                      className=" uppercase  bg-red-300 w-full border rounded p-2   font-semibold"
                    />
                  </div>
                  <div>
                    <label>Total</label>
                    <input
                      type="number"
                      value={formData.total_amount}
                      readOnly
                      className="w-full border rounded bg-[#D0F5F3FF] p-2 bg-gray-100"
                    />
                  </div>
                </div>

          

                <div className="flex justify-end gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-[#20b2aa] text-white hover:bg-[#1b9991]"
                  >
                    Confirm
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default UserRoomDetail;
