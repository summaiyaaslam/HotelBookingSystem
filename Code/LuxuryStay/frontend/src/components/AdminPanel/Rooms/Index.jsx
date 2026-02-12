// RoomInventoryPage.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AdminNav from "../AdminNav/Index";
import { XMarkIcon, TrashIcon } from "@heroicons/react/24/outline";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AdminFooter from "../Footer/Index";

const RoomInventoryPage = ({ rooms, setRooms }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    number: "",
    type: "single",
    status: "Available",
    price: "",
    description: "",
  });
  const [files, setFiles] = useState([]);
  const [confirmDeleteRoomId, setConfirmDeleteRoomId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all"); // ✅ filter toggle state
  const navigate = useNavigate();

  const handleFileChange = (e) => setFiles(e.target.files);
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const addRoom = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("number", formData.number);
    data.append("type", formData.type);
    data.append("status", formData.status);
    data.append("price", formData.price);
    data.append("description", formData.description);
    for (let i = 0; i < files.length; i++) data.append("images", files[i]);

    try {
      const res = await axios.post("http://localhost:3000/addroom", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.addedRoom) {
        setRooms([...rooms, res.data.addedRoom]);
        setFormData({
          number: "",
          type: "single",
          status: "Available",
          price: "",
          description: "",
        });
        setFiles([]);
        setShowModal(false);
        toast.success("Room added successfully!", {
          style: {
            background: "linear-gradient(90deg, #20b2aa, #138f85)",
            color: "#fff",
          },
        });
      } else toast.error("Failed to add room");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Server error");
    }
  };

  const handleDeleteRoom = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:3000/deleteroom/${id}`);
      if (res.data.deletedRoom) {
        setRooms(rooms.filter((room) => room._id !== id));
        toast.success("Room deleted successfully!");
        setConfirmDeleteRoomId(null);
      } else toast.error("Failed to delete room");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Server error");
    }
  };

  // ✅ Filter rooms by status
  const filteredRooms =
    statusFilter === "all"
      ? rooms
      : rooms.filter(
          (room) => room.status.toLowerCase() === statusFilter.toLowerCase()
        );

  return (<>
    <AdminNav>
      <Toaster position="top-right" reverseOrder={false} />
      <div className="min-h-screen p-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-center font-heading text-4xl font-bold text-teal-700">Room Inventory</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="px-5 py-2 bg-gradient-to-r from-[#20b2aa] to-[#138f85] text-white font-medium rounded-lg shadow-lg"
          >
            Add Room
          </motion.button>
        </div>

        {/* ✅ Status Filter Toggle */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center gap-3 mb-6"
        >
          {["all", "Available", "Occupied", "Maintenance"].map((status) => (
            <motion.button
              key={status}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-full text-sm font-semibold shadow-md transition 
                ${
                  statusFilter === status
                    ? "bg-[#20b2aa] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.length > 0 ? (
            filteredRooms.map((room) => {
              let statusColor = "bg-gray-400";
              if (room.status.toLowerCase() === "available")
                statusColor = "bg-[#138f85]";
              else if (room.status.toLowerCase() === "occupied")
                statusColor = "bg-blue-500";
              else if (room.status.toLowerCase() === "maintenance")
                statusColor = "bg-red-500";

              return (
                <motion.div
                  key={room._id}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 250, damping: 20 }}
                  className="relative p-5 rounded-2xl bg-white/70 backdrop-blur-md shadow-md 
                            border border-lightseagreen/30 hover:shadow-2xl hover:border-lightseagreen/60 
                            cursor-pointer flex items-center gap-5 transition-all"
                  onClick={() => navigate(`/admin/roomdetail/${room._id}`)}
                >
                  {/* Image */}
                  <div className="w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 shadow-md">
                    <img
                      src={
                        room.images?.[0]
                          ? `http://localhost:3000${room.images[0]}`
                          : "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?w=740&q=80"
                      }
                      alt={`Room ${room.number}`}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between flex-grow">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-lightseagreen">
                        Room #{room.number}
                      </h3>
                      <span
                        className={`px-3 py-1 text-xs rounded-full font-semibold text-white shadow ${statusColor}`}
                      >
                        {room.status.charAt(0).toUpperCase() +
                          room.status.slice(1).toLowerCase()}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 capitalize mt-1">
                      {room.type}
                    </p>
                    <p className="text-lg font-semibold text-teal-700">
                      Rs. {room.price}
                    </p>
                  </div>

                  {/* Trash Icon */}
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    className="absolute top-3 right-3 text-red-600 bg-white p-2 rounded-full shadow hover:shadow-lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      setConfirmDeleteRoomId(room._id);
                    }}
                  >
                    <TrashIcon className="h-5 w-5" />
                  </motion.button>
                </motion.div>
              );
            })
          ) : (
            <p className="text-gray-500 col-span-full text-center mt-8">
              No rooms available
            </p>
          )}
        </div>

        {/* Add Room Modal */}
        <AnimatePresence>
          {showModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ y: -80, opacity: 0, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -80, opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl shadow-2xl p-6 w-full max-w-lg relative border-2 border-[#20b2aa]"
              >
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>

                <h3 className="text-2xl font-bold mb-5 text-[#20b2aa] text-center animate-pulse">
                  Add New Room
                </h3>

                <form className="flex flex-col gap-4">
                  <input
                    type="number"
                    name="number"
                    placeholder="Room Number"
                    value={formData.number}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#138f85] shadow-inner placeholder:text-gray-400"
                  />

                  <div className="relative">
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="appearance-none w-full border rounded-lg px-4 py-2 pr-10 bg-white shadow-inner focus:outline-none focus:ring-2 focus:ring-[#138f85] cursor-pointer transition-all"
                    >
                      <option value="single">Single</option>
                      <option value="double">Double</option>
                      <option value="suite">Suite</option>
                      <option value="deluxe">Deluxe</option>
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                      <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </div>

                  {/* ✅ Status toggle is only for filter, form ke liye normal dropdown rehne do */}
                  <div className="relative">
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="appearance-none w-full border rounded-lg px-4 py-2 pr-10 bg-white shadow-inner focus:outline-none focus:ring-2 focus:ring-[#138f85] cursor-pointer transition-all"
                    >
                      <option value="Available">Available</option>
                      <option value="Occupied">Occupied</option>
                      <option value="Maintenance">Maintenance</option>
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                      <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </div>

                  <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#138f85] shadow-inner placeholder:text-gray-400"
                  />

                  <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#138f85] shadow-inner placeholder:text-gray-400"
                  />

                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="text-sm text-gray-500"
                  />

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={addRoom}
                    className="mt-3 bg-gradient-to-r from-[#20b2aa] to-[#138f85] text-white py-2 rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all"
                  >
                    Add Room
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {confirmDeleteRoomId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ y: -50, opacity: 0, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -50, opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm relative border-2 border-red-500"
              >
                <h3 className="text-xl font-bold text-red-600 text-center mb-4">
                  Are you sure?
                </h3>
                <p className="text-gray-700 text-center mb-6">
                  You are about to delete this room. This action cannot be
                  undone.
                </p>
                <div className="flex justify-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setConfirmDeleteRoomId(null)}
                    className="px-4 py-2 rounded-lg bg-gray-200 font-semibold hover:bg-gray-300"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleDeleteRoom(confirmDeleteRoomId)}
                    className="px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700"
                  >
                    Delete
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AdminNav>
        
    </>
  );
};

export default RoomInventoryPage;
