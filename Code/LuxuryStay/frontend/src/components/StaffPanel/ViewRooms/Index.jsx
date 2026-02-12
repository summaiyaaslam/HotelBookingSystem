// ViewRooms.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import StaffNav from "../StaffNav/Index";
import { ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/solid";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ViewRooms = ({ rooms }) => {
  const [amountPaid, setAmountPaid] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
const [sortOpen, setSortOpen] = useState(false);
const [sortOrder, setSortOrder] = useState("Default");
  const [typeOpen, setTypeOpen] = useState(false);
const [filterStatus, setFilterStatus] = useState("available");
  const [filterType, setFilterType] = useState("All");

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [totalAmount, setTotalAmount] = useState(0);
  const remainingAmount = totalAmount - (amountPaid || 0);
  const [guestSearch, setGuestSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const roomTypes = [...new Set(rooms.map((room) => room.type))];
  const statuses = ["All", "Available", "Occupied", "Maintenance"];

  const filteredRooms = rooms.filter((room) => {
    const statusMatch = filterStatus === "All" || room.status === filterStatus;
    const typeMatch = filterType === "All" || room.type === filterType;
    return statusMatch && typeMatch;
  });
const sortedRooms = [...filteredRooms].sort((a, b) => {
  if (sortOrder === "Low to High") return a.price - b.price;
  if (sortOrder === "High to Low") return b.price - a.price;
  return 0;
});
  const openBooking = (room) => {
    setSelectedRoom(room);
    setIsBookingOpen(true);
    setCheckIn("");
    setCheckOut("");
    setGuests(1);
    setTotalAmount(0);
    setGuestSearch("");
    setSearchResults([]);
    setSelectedUser(null);
  };

  const closeBooking = () => {
    setSelectedRoom(null);
    setIsBookingOpen(false);
  };

  useEffect(() => {
    if (checkIn && checkOut && selectedRoom) {
      const d1 = new Date(checkIn);
      const d2 = new Date(checkOut);
      const oneDay = 24 * 60 * 60 * 1000;
      const nights = Math.max(0, Math.round((d2 - d1) / oneDay));
      setTotalAmount(nights * selectedRoom.price);
    }
  }, [checkIn, checkOut, selectedRoom]);

  useEffect(() => {
    if (guestSearch.trim() === "") {
      setSearchResults([]);
      return;
    }

    const fetchGuests = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/users/search?query=" + guestSearch
        );
        setSearchResults(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchGuests();
  }, [guestSearch]);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    if (!checkIn || !checkOut) return toast.error("Select check-in and check-out dates");
    if (!selectedUser) return toast.error("Select a guest from search");

    const loggedInStaffId = JSON.parse(localStorage.getItem("user"))._id;

    const bookingData = {
      staff_id: loggedInStaffId,
      user_id: selectedUser._id,
      room_id: selectedRoom._id,
      check_in_date: checkIn,
      check_out_date: checkOut,
      number_of_guests: guests,
      status: "pending",
      payment_status: paymentStatus || "pending",
      payment_method: paymentMethod || "cash",
      total_amount: totalAmount,
      amount_paid: amountPaid,
       source: "staff",
    };

    try {
      const res = await axios.post("http://localhost:3000/addbooking", bookingData);
      if (res.data.addedBooking) {
        toast.success("Booking successful!");
        closeBooking();
      } else {
        toast.error("Booking failed!");
      }
    } catch (error) {
      toast.error("Error: " + error.message);
    }
  };

  return (
    <StaffNav>
      <Toaster position="top-right" />
      <div className="bg-[#f0f7f7] shadow-xl rounded-2xl p-6 overflow-x-auto">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-6 mb-6">



          {/* Type Dropdown */}
          <div className="relative w-48">
            <label className="block text-gray-700 font-medium mb-1">Type</label>
            <button
              onClick={() => setTypeOpen(!typeOpen)}
              className="w-full bg-white border border-[#20b2aa] rounded-lg shadow-md px-4 py-2 flex justify-between items-center hover:bg-[#e0f7f5] transition"
            >
              <span className="text-[#20b2aa] font-semibold">{filterType}</span>
              <motion.span
                animate={{ rotate: typeOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDownIcon className="w-5 h-5 text-[#20b2aa]" />
              </motion.span>
            </button>
            <AnimatePresence>
              {typeOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute w-full bg-white border border-[#20b2aa] rounded-lg shadow-md mt-1 max-h-60 overflow-auto z-10"
                >
                  {["All", ...roomTypes].map((option) => (
                    <li
                      key={option}
                      onClick={() => {
                        setFilterType(option);
                        setTypeOpen(false);
                      }}
                      className={`px-4 py-2 cursor-pointer hover:bg-[#20b2aa]/20 ${
                        filterType === option ? "bg-[#20b2aa]/30 font-semibold" : ""
                      }`}
                    >
                      {option}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Price Filter */}
<div className="relative w-48">
  <label className="block text-gray-700 font-medium mb-1">Sort by Price</label>
  <button
    onClick={() => setSortOpen(!sortOpen)}
    className="w-full bg-white border border-[#20b2aa] rounded-lg shadow-md px-4 py-2 flex justify-between items-center hover:bg-[#e0f7f5] transition"
  >
    <span className="text-[#20b2aa] font-semibold">{sortOrder}</span>
    <motion.span
      animate={{ rotate: sortOpen ? 180 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <ChevronDownIcon className="w-5 h-5 text-[#20b2aa]" />
    </motion.span>
  </button>
  <AnimatePresence>
    {sortOpen && (
      <motion.ul
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute w-full bg-white border border-[#20b2aa] rounded-lg shadow-md mt-1 z-10"
      >
        {["Default", "Low to High", "High to Low"].map((option) => (
          <li
            key={option}
            onClick={() => {
              setSortOrder(option);
              setSortOpen(false);
            }}
            className={`px-4 py-2 cursor-pointer hover:bg-[#20b2aa]/20 ${
              sortOrder === option ? "bg-[#20b2aa]/30 font-semibold" : ""
            }`}
          >
            {option}
          </li>
        ))}
      </motion.ul>
    )}
  </AnimatePresence>
</div>
        </div>

        {/* Rooms Table */}
        {filteredRooms.length === 0 ? (
          <p className="text-gray-500 text-center text-lg">
            No rooms match the selected filters
          </p>
        ) : (
          <table className="min-w-full border-collapse shadow-lg rounded-lg overflow-hidden bg-white">
            <thead className="bg-gradient-to-r from-[#20b2aa] to-[#3cbac8] text-white">
                            {/* Status Filter Buttons Row */}
    <tr className="bg-[#e0f7f5]">
      <td colSpan={6} className="px-6 py-2">
        <div className="flex gap-2 justify-start">
          {[ "available", "occupied", "maintenance"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1 rounded-lg text-sm font-semibold shadow-md transition ${
                filterStatus === status
                  ? "bg-[#20b2aa] text-white"
                  : "bg-white border border-[#20b2aa] text-[#20b2aa] hover:bg-[#20b2aa]/20"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </td>
    </tr>
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Image</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Room No</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Price</th>
                <th className="px-6 py-3 text-center text-sm font-semibold uppercase">Action</th>
              </tr>

            </thead>
            <tbody>
 {sortedRooms.map((room, index) => (
                  <motion.tr
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="border-b last:border-none hover:bg-[#e0f7f5]/50 transition-all"
                >
                  <td className="px-6 py-4">
                    <img
                      src={
                        room.images?.[0]
                          ? `http://localhost:3000${room.images[0]}`
                          : "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?w=740&q=80"
                      }
                      alt="Room"
                      className="w-16 h-16 object-cover rounded-lg shadow-sm"
                    />
                  </td>
                  <td className="px-6 py-4 text-gray-800 font-medium">{room.number}</td>
                  <td className="px-6 py-4 text-gray-600">{room.type}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        room.status === "available"
                          ? "bg-[#20b2aa]/20 text-[#20b2aa]"
                          : room.status === "Occupied"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {room.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-800">Rs. {room.price}</td>
                  <td className="px-6 py-4 text-center flex justify-center gap-2">
                    <Link
                      to={`/staff/roomdetail/${room._id}`}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#20b2aa] to-[#3cbac8] text-white font-semibold shadow-md hover:scale-105 transition-transform duration-300"
                    >
                      More
                    </Link>
                    {room.status === "available" && 
 JSON.parse(localStorage.getItem("user"))?.role !== "Housekeeping" && (
  <button
    onClick={() => openBooking(room)}
    className="px-4 py-2 rounded-lg bg-[#20b2aa] text-white font-semibold shadow-md hover:scale-105 transition-transform duration-300"
  >
    Book
  </button>
)}

                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Booking Modal */}
        <AnimatePresence>
          {isBookingOpen && selectedRoom && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            >
              <motion.div className="bg-white rounded-xl p-6 w-full max-w-xl relative shadow-xl">
                <button
                  onClick={closeBooking}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
                <h2 className="text-2xl font-semibold mb-4 text-[#20b2aa]">
                  Book Room {selectedRoom.number}
                </h2>
                <form
                  onSubmit={handleBookingSubmit}
                  className="grid grid-cols-2 gap-4"
                >
                  {/* Guest Search */}
                  <div className="col-span-2">
                    <label className="font-medium text-gray-700">Guest</label>
                    <input
                      type="text"
                      value={guestSearch}
                      onChange={(e) => setGuestSearch(e.target.value)}
                      placeholder="Search guest by name/email"
                      className="w-full border border-[#20b2aa] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
                    />
                    {searchResults.length > 0 && (
                      <ul className="border border-[#20b2aa] rounded mt-1 max-h-40 overflow-auto">
                        {searchResults.map((user) => (
                          <li
                            key={user._id}
                            onClick={() => {
                              setSelectedUser(user);
                              setGuestSearch(user.username + " (" + user.email + ")");
                              setSearchResults([]);
                            }}
                            className="px-2 py-1 hover:bg-[#20b2aa]/20 cursor-pointer"
                          >
                            {user.username} ({user.email})
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                {/* Dates */}
<div className="flex gap-4">
  {/* Check-in */}
  <div className="flex-1">
    <label className="font-medium text-gray-700">Check-in Date</label>
    <DatePicker
      selected={checkIn ? new Date(checkIn) : null}
      onChange={(date) => setCheckIn(date.toISOString().split("T")[0])}
      minDate={new Date()} // Past dates disable
      placeholderText="Select check-in date"
      className="w-full border border-[#20b2aa] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
    />
  </div>

  {/* Check-out */}
  <div className="flex-1">
    <label className="font-medium text-gray-700">Check-out Date</label>
    <DatePicker
      selected={checkOut ? new Date(checkOut) : null}
      onChange={(date) => setCheckOut(date.toISOString().split("T")[0])}
      minDate={checkIn ? new Date(checkIn) : new Date()} // Can't be before check-in
      placeholderText="Select check-out date"
      className="w-full border border-[#20b2aa] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
    />
  </div>
</div>


                  {/* Guests */}
                  <div>
                    <label className="font-medium text-gray-700">Guests</label>
                    <input
                      type="number"
                      min={1}
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full border border-[#20b2aa] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
                    />
                  </div>

                  {/* Amount Paid */}
                  <div>
                    <label className="font-medium text-gray-700">Amount Paid</label>
                    <input
                      type="number"
                      min={""}
                      value={amountPaid}
                      onChange={(e) => setAmountPaid(Number(e.target.value) || "")}
                      className="w-full border border-[#20b2aa] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
                    />
                  </div>

                  {/* Payment Status */}
                  <div>
                    <label className="font-medium text-gray-700">Payment Status</label>
                    <select
                      value={paymentStatus}
                      onChange={(e) => setPaymentStatus(e.target.value)}
                      className="w-full border border-[#20b2aa] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
                    >
                     
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="partial">Partial</option>
                    </select>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="font-medium text-gray-700">Payment Method</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full border border-[#20b2aa] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa]"
                    >
                       <option value="cash">Cash</option>
                      <option value="card">Card</option>
                      <option value="online">Online</option>
                    </select>
                  </div>

                  {/* Totals */}
                  <div className="col-span-2 font-semibold text-gray-700">
                    <p>Total Amount: Rs. {totalAmount}</p>
                    <p>Remaining: Rs. {remainingAmount}</p>
                  </div>

                  {/* Submit */}
                  <div className="col-span-2">
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#20b2aa] to-[#3cbac8] text-white py-2 rounded-lg font-semibold shadow-md hover:scale-105 transition-transform duration-300"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StaffNav>
  );
};

export default ViewRooms;
