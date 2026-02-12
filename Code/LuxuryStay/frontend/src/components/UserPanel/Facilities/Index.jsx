import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";
import { FaWifi, FaSwimmer, FaDumbbell, FaConciergeBell, FaUtensils, FaSpa, FaCar, FaTv, FaBed, FaBath, FaSnowflake, FaCoffee, FaParking, FaShieldAlt, FaWind } from "react-icons/fa";

const FACILITIES = [
  { icon: <FaWifi size={32} className="text-[#20b2aa] mx-auto" />, name: "Free WiFi", desc: "Stay connected with high-speed internet throughout your stay." },
  { icon: <FaSwimmer size={32} className="text-[#20b2aa] mx-auto" />, name: "Infinity Pool", desc: "Relax and unwind in our rooftop infinity pool with stunning views." },
  { icon: <FaDumbbell size={32} className="text-[#20b2aa] mx-auto" />, name: "Gym & Fitness", desc: "State-of-the-art gym equipment to keep you energized." },
  { icon: <FaConciergeBell size={32} className="text-[#20b2aa] mx-auto" />, name: "24/7 Concierge", desc: "Personalized service to cater to every need around the clock." },
  { icon: <FaUtensils size={32} className="text-[#20b2aa] mx-auto" />, name: "Fine Dining", desc: "Savor gourmet meals curated by award-winning chefs." },
  { icon: <FaSpa size={32} className="text-[#20b2aa] mx-auto" />, name: "Spa & Wellness", desc: "Indulge in rejuvenating treatments and therapies." },
  { icon: <FaCar size={32} className="text-[#20b2aa] mx-auto" />, name: "Valet Parking", desc: "Secure and convenient parking for all guests." },
    { icon: <FaTv size={32} className="text-[#20b2aa] mx-auto" />, name: "Smart TV & Entertainment", desc: "Enjoy premium entertainment with smart TVs in all rooms." },

];

const FacilitiesPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 scroll-smooth">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-r from-[#e0f7f5] to-white">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold text-[#20b2aa] mb-4"
          >
            Explore Our Luxurious Facilities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-700 text-lg"
          >
            From wellness to fine dining, our hotel offers premium amenities designed for comfort, indulgence, and unforgettable experiences.
          </motion.p>
        </div>
      </section>

      {/* Facilities Grid */}
 <section className="py-16 relative overflow-hidden">
  {/* Animated Background */}
  <motion.div
    className="absolute inset-0"
    initial={{ backgroundColor: "#e0f7f5" }}
    animate={{ backgroundColor: ["#e0f7f5", "#f0fdfa", "#e0f7f5"] }}
    transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
  />

  <div className="relative container mx-auto px-4 lg:px-8">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-3xl font-bold mb-12 text-center text-[#20b2aa]"
    >
      Our Facilities
    </motion.h2>

    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
      {FACILITIES.map((fac, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: idx * 0.05 }}
          className="relative flex flex-col items-center text-center bg-white rounded-2xl shadow-xl p-6 overflow-hidden transform hover:scale-105 hover:-translate-y-1 transition duration-500 group"
        >
          {fac.icon}
          <p className="mt-2 text-gray-700 font-semibold">{fac.name}</p>
          <p className="mt-1 text-gray-500 text-sm">{fac.desc}</p>

          {/* Shine Effect */}
          <div
            className="absolute top-0 left-[-75%] w-1/2 h-full 
            bg-gradient-to-r from-transparent via-white/40 to-transparent 
            skew-x-[-25deg] transition-all duration-700 
            group-hover:left-[125%] pointer-events-none"
          />
        </motion.div>
      ))}
    </div>
  </div>
</section>



      {/* Accordion Section */}
      <section className="py-16 bg-gradient-to-b from-white to-[#e0f7f5]">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Detailed Facility Highlights</h2>
          {FACILITIES.map((fac, idx) => (
            <div key={idx} className="mb-4 border-b border-gray-200">
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full flex justify-between items-center py-4 text-left text-gray-900 font-semibold focus:outline-none"
              >
                <span className="flex items-center gap-2">
                  {fac.icon}
                  {fac.name}
                </span>
                <span className="text-2xl">{activeIndex === idx ? "-" : "+"}</span>
              </button>
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: activeIndex === idx ? "auto" : 0, opacity: activeIndex === idx ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden text-gray-600 text-sm"
              >
                <p className="pb-4">{fac.desc} </p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

   <section className="py-16 relative overflow-hidden">
  {/* Animated Sea Green Gradient Background */}
  <motion.div
    className="absolute inset-0"
    style={{
      zIndex: -1,
      background: "linear-gradient(270deg, #20b2aa, #ffffff, #20b2aa)",
      backgroundSize: "600% 600%",
    }}
    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
  />

  <div className="container mx-auto px-4 lg:px-8 relative">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-3xl font-bold mb-12 text-center text-black"
    >
      Our Premium Facilities
    </motion.h2>

    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
      {[
        { title: "Infinity Pool", img: "https://i.pinimg.com/736x/30/0b/68/300b68c84286ae7c57fa6e1e78e734f0.jpg" },
        { title: "Gourmet Dining", img: "https://i.pinimg.com/1200x/d0/aa/7e/d0aa7e7249f47831d1a04f849c34b269.jpg" },
        { title: "Free Wifi", img: "https://i.pinimg.com/736x/76/4a/69/764a697b7fb4c43f587ce5a62a7df348.jpg" },
        { title: "Rooftop Lounge", img: "https://i.pinimg.com/736x/6d/36/97/6d3697d762b47fd65c5e09738927deec.jpg" },
        { title: "24/7 Concierge", img: "https://i.pinimg.com/1200x/d9/b5/cb/d9b5cb4a6019606fe91f4ebcd9db453a.jpg" },
        { title: "Valet Parking", img: "https://i.pinimg.com/1200x/e6/48/91/e64891b801ac90916c4aa7386a2eddae.jpg" },
        { title: "Smart Tv", img: "https://i.pinimg.com/1200x/fd/ea/15/fdea156f516ab982fdaf3d82954d3048.jpg" },
        { title: "Luxury Washroom", img: "https://i.pinimg.com/1200x/c8/7d/9d/c87d9d09b1f593f4f3f67b19c27cbf8b.jpg" },
      ].map((fac, idx) => (
      <motion.div
  key={idx}
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: idx * 0.05 }}
  className="relative rounded-2xl overflow-hidden transform hover:scale-105 hover:-translate-y-1 transition duration-500 group bg-white"
  style={{
    boxShadow: "0 10px 25px rgba(32, 178, 170, 0.3)" // soft sea green shadow
  }}
>
  <img
    src={fac.img}
    alt={fac.title}
    className="w-full h-56 object-cover rounded-2xl"
  />
  {/* Shine Effect */}
  <div
    className="absolute top-0 left-[-75%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent
               skew-x-[-25deg] transition-all duration-700 group-hover:left-[125%] pointer-events-none"
  />
  <div className="absolute bottom-4 left-4 bg-white/70 rounded-lg px-3 py-1">
    <h3 className="text-sm font-semibold text-[#20b2aa]">{fac.title}</h3>
  </div>
</motion.div>

      ))}
    </div>
  </div>
</section>



      <Footer />
    </div>
  );
};

export default FacilitiesPage;
