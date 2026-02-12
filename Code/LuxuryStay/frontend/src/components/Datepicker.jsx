// DatepickerToast.jsx
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { motion } from "framer-motion";
import { Toaster, toast } from "react-hot-toast";

const Datepicker = ({ selectedDate, onChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <Toaster position="top-center" reverseOrder={false} />

      <motion.button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#20b2aa] to-[#2e8b57] text-white font-medium shadow hover:scale-105 transition"
        whileTap={{ scale: 0.95 }}
      >
        📅 {selectedDate ? selectedDate.toLocaleDateString() : "Select Date"}
      </motion.button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute z-50 mt-2 shadow-lg rounded-2xl bg-white p-3"
        >
          <DatePicker
            selected={selectedDate}
            onChange={(date) => {
              onChange(date);
             
              setOpen(false);
            }}
            inline
            calendarClassName="rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
            dayClassName={(date) =>
              selectedDate && date.toDateString() === selectedDate.toDateString()
                ? "bg-gradient-to-r from-[#20b2aa] to-[#2e8b57] text-white rounded-full"
                : "hover:bg-[#20b2aa]/20 rounded-full"
            }
          />
        </motion.div>
      )}
    </div>
  );
};

export default Datepicker;
