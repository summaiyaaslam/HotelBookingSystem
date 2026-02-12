import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";

const faqs = [
  { question: "What is your cancellation policy?", answer: "You can cancel your booking up to 24 hours before your scheduled arrival without any charges." },
  { question: "Do you offer free Wi-Fi?", answer: "Yes, we provide high-speed Wi-Fi free of charge in all rooms and public areas." },
  { question: "Can I request a late check-out?", answer: "Late check-out may be available depending on availability. Please contact reception for assistance." },
  { question: "Are pets allowed?", answer: "Unfortunately, pets are not allowed on the property to ensure comfort for all our guests." },
  { question: "Is breakfast included in the room rate?", answer: "Yes, all room rates include a complimentary breakfast." },
  { question: "Do you provide airport shuttle services?", answer: "Yes, airport shuttle services are available upon request. Additional charges may apply." },
  { question: "Are parking facilities available?", answer: "We offer free on-site parking for all our guests." },
  { question: "Can I make a group booking?", answer: "Yes, we accommodate group bookings. Please contact us directly for special arrangements." },
  { question: "Do you have a fitness center?", answer: "Yes, our fitness center is open 24/7 for all guests." },
  { question: "Is room service available?", answer: "Room service is available from 7 AM to 11 PM." },
  { question: "Are there family-friendly rooms?", answer: "Yes, we have rooms specifically designed for families, including cribs and extra beds." },
  { question: "Do you offer special packages for couples?", answer: "Yes, we offer romantic getaway packages. Please check our website for details." },
  { question: "Can I request extra amenities?", answer: "Additional amenities like pillows, blankets, and toiletries can be requested from the front desk." },
  { question: "Do you have conference facilities?", answer: "Yes, we provide fully equipped conference and meeting rooms for business events." },
  { question: "How do I contact customer support?", answer: "You can contact our support team via phone, email, or live chat on our website." },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (<>
  <Navbar/>
  <section className="py-24 bg-[#f0f7f8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl font-bold text-[#20b2aa] mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <motion.button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-5 flex justify-between items-center focus:outline-none hover:bg-[#e0f7f5] transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                <span className="text-[#20b2aa] text-2xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </motion.button>

              <AnimatePresence>
  {openIndex === index && (
    <motion.div
      key="content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        layout
        className="px-5 pb-5 text-gray-700"
      >
        {faq.answer}
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

            </motion.div>
          ))}
        </div>
      </div>
    </section><Footer/></>
  );
};

export default FAQ;
