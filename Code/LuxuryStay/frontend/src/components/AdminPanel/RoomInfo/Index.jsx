// RoomDetail.jsx (Light Sea Green Theme)
import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import AdminNav from "../AdminNav/Index";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil, BadgeCheck, BedDouble, DollarSign } from "lucide-react";
import { XMarkIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import toast, { Toaster } from "react-hot-toast";
import AdminFooter from "../Footer/Index";

// Light Sea Green Shades
const TEAL_MAIN = "#20b2aa";
const TEAL_DARK = "#166d61";

// ----- Custom Dropdown Component -----
const ModernDropdown = ({ label, options, value, onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col relative" ref={ref}>
      <label className="font-semibold text-gray-700 mb-1">{label}</label>
      <div
        className="flex items-center justify-between cursor-pointer px-4 py-2 rounded-full 
        bg-gradient-to-r from-[#20b2aa] to-[#166d61] text-white shadow-md hover:shadow-xl transition-all"
        onClick={() => setOpen(!open)}
      >
        <span>{value}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }}>
          <ChevronDownIcon className="w-5 h-5" />
        </motion.span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute w-full mt-2 bg-white rounded-xl shadow-lg border border-[#20b2aa] overflow-hidden z-50"
          >
            {options.map((opt, idx) => (
              <motion.li
                key={idx}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(32,178,170,0.1)" }}
                className="px-4 py-2 cursor-pointer transition-colors"
              >
                {opt}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

// ----- Main Component -----
const RoomDetail = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);

  const [editFormData, setEditFormData] = useState({
    number: "",
    type: "",
    status: "Available",
    price: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    const getRoom = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/room/${id}`);
        setRoom(res.data.room || res.data.rooms);
      } catch (error) {
        console.error("Error fetching room:", error);
      }
    };
    getRoom();
  }, [id]);

  useEffect(() => {
    if (room) {
      setMainImage(
        room.images?.[0]
          ? `http://localhost:3000${room.images[0]}`
          : "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?w=740&q=80"
      );
      setEditFormData({
        number: room.number || "",
        type: room.type || "",
        status: room.status || "Available",
        price: room.price || "",
        image: room.images?.[0] || "",
        description: room.description || "",
      });
    }
  }, [room]);

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  const handleUpdateRoom = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:3000/editroom/${id}`, editFormData);
      if (res.data.updatedRoom) {
        toast.success("Room updated successfully!");
        setRoom({ ...room, ...editFormData });
        setMainImage(`http://localhost:3000${editFormData.image}`);
        setShowEditModal(false);
      } else {
        toast.error("Failed to update room.");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Server error");
    }
  };

  if (!room)
    return (
      <div className="text-center text-gray-500 py-20 animate-pulse text-xl">
        Loading room details...
      </div>
    );

  return (<>
    <AdminNav>
      <Toaster position="top-right" reverseOrder={false} />
      <div className="bg-gradient-to-tr from-teal-50 via-white to-teal-50 min-h-screen py-10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row gap-10">
          {/* Left: Main Image */}
          <div className="md:w-1/2 flex flex-col items-center">
            <motion.div
              key={mainImage}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full h-[400px] rounded-2xl overflow-hidden shadow-2xl 
              border-4 border-gradient-to-br from-[#20b2aa] to-[#166d61]"
            >
              <img
                src={mainImage}
                alt="Room"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>

             
          </div>

          {/* Right: Details Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2 bg-white rounded-3xl p-8 shadow-2xl flex flex-col gap-5 
            border-l-8 border-gradient-to-b from-[#20b2aa] to-[#166d61]"
          >
            <h2 className="text-4xl font-heading font-extrabold text-[#20b2aa] mb-2">
              Room #{room.number}
            </h2>
            <p className="text-gray-700 font-body text-md leading-relaxed">{room.description}</p>

            <div className="flex flex-col gap-3 mt-3">
              <div className="flex items-center gap-2 text-gray-800">
                <BedDouble color={TEAL_DARK} /> <span className="font-subheading font-semibold">Type:</span>{" "}
                {room.type}
              </div>
              <div className="flex items-center gap-2 text-gray-800">
  <span className="text-[#20b2aa] font-bold text-lg">₨</span>
  <span className="ms-2 font-subheading font-semibold ">Price:</span> {room.price}
</div>

              <div className="flex items-center gap-2 text-gray-800">
                <BadgeCheck color={room.status === "available" ? "green" : "red"} />{" "}
                <span className="font-semibold font-subheading ">Status:</span>{" "}
                <span
                  className={`${
                    room.status === "available" ? "text-green-600" : "text-red-500"
                  } font-medium`}
                >
{room.status.charAt(0).toUpperCase() + room.status.slice(1).toLowerCase()}

                </span>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#20b2aa] to-[#166d61] 
                text-white rounded-full shadow-lg hover:shadow-2xl font-bold transition-all"
                onClick={() => setShowEditModal(true)}
              >
                <Pencil size={18} /> Edit
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Edit Modal */}
        <AnimatePresence>
          {showEditModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ y: -50, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -50, opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bg-white rounded-3xl p-6 w-full max-w-lg backdrop-blur-md 
                border-2 border-gradient-to-r from-[#20b2aa] to-[#166d61] shadow-2xl relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setShowEditModal(false)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 transition"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>

                <h3 className="text-2xl font-bold text-center mb-5 bg-gradient-to-r from-[#20b2aa] to-[#166d61] text-white px-3 py-1 rounded-lg shadow-md">
                  Edit Room #{room.number}
                </h3>

                <form className="flex flex-col gap-4">
                  {/* Number */}
                  <div className="flex flex-col">
                    <label className="font-semibold text-gray-700">Room Number</label>
                    <input
                      type="number"
                      name="number"
                      value={editFormData.number}
                      onChange={handleEditChange}
                      className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa] shadow-inner"
                    />
                  </div>

                  {/* Type */}
                  <ModernDropdown
                    label="Type"
                    options={["single", "double", "suite", "deluxe"]}
                    value={editFormData.type}
                    onChange={(val) => setEditFormData({ ...editFormData, type: val })}
                  />

                  {/* Status */}
                  <ModernDropdown
                    label="Status"
                    options={["available", "occupied", "maintenance"]}
                    value={editFormData.status}
                    onChange={(val) => setEditFormData({ ...editFormData, status: val })}
                  />

                  {/* Price */}
                  <div className="flex flex-col">
                    <label className="font-semibold text-gray-700">Price</label>
                    <input
                      type="number"
                      name="price"
                      value={editFormData.price}
                      onChange={handleEditChange}
                      className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa] shadow-inner"
                    />
                  </div>

                  {/* Description */}
                  <div className="flex flex-col">
                    <label className="font-semibold text-gray-700">Description</label>
                    <textarea
                      name="description"
                      value={editFormData.description}
                      onChange={handleEditChange}
                      rows={4}
                      className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#20b2aa] shadow-inner resize-none"
                    />
                  </div>

                  {/* Save Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleUpdateRoom}
                    className="mt-4 bg-gradient-to-r from-[#20b2aa] to-[#166d61] text-white py-2 rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all"
                  >
                    Save Changes
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AdminNav></>
  );
};

export default RoomDetail;
