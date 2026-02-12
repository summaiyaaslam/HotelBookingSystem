import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import StaffNav from "../StaffNav/Index";
import { BedDouble, DollarSign, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const ACCENT = "#20b2aa";

const ModernDropdown = ({ label, options, value, onChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative mb-4">
      <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-200">{label}</label>
      <div
        className="px-4 py-2 rounded-full bg-gradient-to-r from-[#20b2aa]/80 to-[#3cbac8]/80 text-white cursor-pointer shadow-md backdrop-blur-sm"
        onClick={() => setOpen(!open)}
      >
        {value}
      </div>
      {open && (
        <ul className="absolute mt-1 w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg z-50">
          {options.map((opt, idx) => (
            <li
              key={idx}
              className="px-4 py-2 hover:bg-[#20b2aa]/20 dark:hover:bg-[#20b2aa]/30 cursor-pointer"
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const ViewRoomDetail = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [status, setStatus] = useState("Available");

  useEffect(() => {
    const getRoom = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/room/${id}`);
        setRoom(res.data.room || res.data.rooms);
        setStatus(res.data.room?.status || "Available");
      } catch (error) {
        console.error("Error fetching room:", error);
      }
    };
    getRoom();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    try {
      setStatus(newStatus);
      await axios.put(`http://localhost:3000/editroom/${id}`, { status: newStatus });
      toast.success("Room status updated!");
      setRoom({ ...room, status: newStatus });
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  if (!room)
    return (
      <div className="text-center py-20 text-xl text-gray-500 animate-pulse">
        Loading room details...
      </div>
    );

  return (
    <StaffNav>
      <Toaster />
      <div className="min-h-screen bg-gradient-to-br from-[#e0f7f7] via-[#b2f0eb] to-[#c3f4f0] py-12">
        <div className="container mx-auto flex flex-col md:flex-row gap-8 px-4">

          {/* Left: Image Section */}
          <div className="md:w-2/3 flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full h-[450px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={mainImage || (room.images?.[0] ? `http://localhost:3000${room.images[0]}` : "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?w=740&q=80")}
                alt="Room"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            <div className="flex gap-3 overflow-x-auto py-2">
              {room.images?.map((img, idx) => (
                <motion.img
                  key={idx}
                  src={`http://localhost:3000${img}`}
                  className="w-28 h-20 object-cover rounded-xl cursor-pointer shadow-lg hover:scale-105 transition-transform"
                  onClick={() => setMainImage(`http://localhost:3000${img}`)}
                />
              ))}
            </div>
          </div>

          {/* Right: Info Section */}
          <div className="md:w-1/3 flex flex-col gap-6 relative">
            <h2 className="text-3xl font-extrabold text-gray-900">{`Room #${room.number}`}</h2>

            {/* Info Cards */}
            <div className="flex flex-col gap-4">
              <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center gap-2 border-l-4 border-[#20b2aa]">
                <BedDouble color={ACCENT} /> <span className="font-semibold">Type:</span> {room.type}
              </div>
              <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center gap-2 border-l-4 border-[#20b2aa]">
  <span className="font-bold text-lg text-[#20b2aa]">Rs</span>
  <span className="font-semibold">Price:</span> RS {room.price.toLocaleString('en-IN')}
</div>

              <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center gap-2 justify-between border-l-4 border-[#20b2aa]">
                <div className="flex items-center gap-2">
                  <BadgeCheck color={room.status === "Available" ? "green" : room.status === "Occupied" ? "red" : "yellow"} />
                  <span className="font-semibold">Status:</span> {room.status}
                </div>
              </div>
            </div>

            {/* Floating Status Dropdown */}
            <div className="sticky top-4 mt-4">
              <ModernDropdown
                label="Update Status"
                options={["available", "Occupied", "Maintenance"]}
                value={status}
                onChange={handleStatusChange}
              />
            </div>
          </div>
        </div>
      </div>
    </StaffNav>
  );
};

export default ViewRoomDetail;
