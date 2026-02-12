import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";
import { Link } from "react-router-dom";


const AboutUsPage = () => {
  return (
    <>
      <Navbar />
  {/* Hero Section */}
      <section className="relative pt-24o bg-gradient-to-r from-[#e0f7f5] to-white">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-heading font-bold text-[#869A9CFF] mb-4"
          >
            Explore About <span className="text-[#20b2aa]">Luxury Stay</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-700 text-lg"
          >
LuxuryStay Hotel offers an unforgettable experience where comfort meets elegance. From exquisite rooms to premium amenities, every detail is designed to make your stay relaxing, indulgent, and memorable.          </motion.p>
        </div>
      </section>
      {/* Section 1 - Hero + Stats */}
      <section className="py-24 relative bg-gradient-to-br from-[#e0f7f7] to-[#FFFFFFFF]">
        <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
          <div className="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">

            {/* Images */}
            <div className="w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1 lg:order-first order-last">
              <motion.div
                className="pt-24 lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex relative overflow-hidden rounded-xl cursor-pointer"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  className="rounded-xl object-cover w-full h-full"
                  src="https://i.pinimg.com/736x/0a/c2/0d/0ac20d97f7610d1a9560793b3a095c96.jpg"
                  alt="Hotel Experience"
                />
                {/* Shine overlay */}
                <motion.div
                  className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 pointer-events-none"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>

              <motion.div
                className="sm:ml-0 ml-auto rounded-xl object-cover w-full h-full relative overflow-hidden cursor-pointer"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src="https://i.pinimg.com/736x/2a/ee/ee/2aeeeefa993842936adf3b7ed6a534f2.jpg"
                  alt="Hotel Facilities"
                  className="w-full h-full rounded-xl object-cover"
                />
                <motion.div
                  className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 pointer-events-none"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
            </div>

            {/* Content */}
            <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
              <motion.div
                className="w-full flex-col justify-center items-start gap-8 flex"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-[#20b2aa] text-4xl font-bold leading-normal lg:text-start text-center">
                  Experience Luxury & Comfort
                </h2>
                <p className="text-gray-600 text-base font-normal leading-relaxed lg:text-start text-center">
                  At LuxuryStay Hotel, we combine elegance, comfort, and world-class hospitality to make your stay unforgettable. Our team ensures every detail is perfect, from our suites to personalized services.
                </p>

                {/* Stats */}
                <div className="w-full lg:justify-start justify-center items-center sm:gap-10 gap-5 inline-flex">
                  <div className="flex-col justify-start items-start inline-flex text-center">
                    <h3 className="text-gray-900 text-4xl font-bold leading-normal">15+</h3>
                    <h6 className="text-gray-500 text-base font-normal leading-relaxed">Years of Hospitality</h6>
                  </div>
                  <div className="flex-col justify-start items-start inline-flex text-center">
                    <h4 className="text-gray-900 text-4xl font-bold leading-normal">500+</h4>
                    <h6 className="text-gray-500 text-base font-normal leading-relaxed">Successful Stays</h6>
                  </div>
                  <div className="flex-col justify-start items-start inline-flex text-center">
                    <h4 className="text-gray-900 text-4xl font-bold leading-normal">300+</h4>
                    <h6 className="text-gray-500 text-base font-normal leading-relaxed">Happy Guests</h6>
                  </div>
                </div>
              </motion.div>

              {/* Button with shine */}
               <Link to="/blog" className="w-full">
    <motion.button
      className="sm:w-fit w-full px-4 py-2 bg-[#20b2aa] text-white font-semibold rounded-lg relative overflow-hidden shadow-md mt-6 flex justify-center items-center"
      whileHover={{ scale: 1.05 }}
    >
      <span>Read More</span>
      <motion.span
        className="absolute top-0 left-0 w-1/3 h-full bg-white/30 rotate-12 pointer-events-none"
        initial={{ x: "-100%" }}
        whileHover={{ x: ["-100%", "100%"] }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </motion.button>
  </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 - Image Left, Content Right */}
      <section className="py-24 relative  bg-gradient-to-br from-[#e0f7f7] to-[#FFFFFFFF]">
        <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
          <div className="w-full justify-start items-center xl:gap-12 gap-10 grid lg:grid-cols-2 grid-cols-1">

            {/* Image Left */}
            <div className="w-full lg:justify-start justify-center items-start flex">
              <div className="sm:w-[564px] w-full sm:h-[646px] h-full sm:bg-gray-100 rounded-3xl sm:border border-gray-200 relative overflow-hidden cursor-pointer">
                <motion.img
                  className="  w-full h-full rounded-3xl object-cover"
                  src="https://i.pinimg.com/736x/71/1f/35/711f3569acd83542a5ac6c87c23596ee.jpg"
                  alt="Hotel Room"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                />
                <motion.div
                  className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 pointer-events-none"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </div>

            {/* Content Right */}
            <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
              <motion.div
                className="w-full flex-col justify-center items-start gap-8 flex"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-[#20b2aa] text-4xl font-bold leading-normal lg:text-start text-center">
                  Our Journey in Hospitality
                </h2>
                <p className="text-gray-600 text-base font-normal leading-relaxed lg:text-start text-center">
                  LuxuryStay Hotel was founded with a vision to provide world-class comfort and exceptional service to every guest. From boutique suites to gourmet dining, every experience is crafted to leave lasting memories.
                </p>

                {/* Stats Cards */}
                <div className="w-full flex-col justify-center items-start gap-6 flex mt-6">
                  <div className="w-full justify-start items-center gap-8 grid md:grid-cols-2 grid-cols-1">
                    <motion.div
                      className="w-full h-full p-3.5 rounded-xl border border-gray-200 hover:border-gray-400 transition-all duration-700 ease-in-out flex-col justify-start items-start gap-2.5 inline-flex"
                      whileHover={{ scale: 1.03 }}
                    >
                      <h4 className="text-gray-900 text-2xl font-bold leading-9">15+ Years</h4>
                      <p className="text-gray-500 text-base font-normal leading-relaxed">Serving Guests with Excellence</p>
                    </motion.div>
                    <motion.div
                      className="w-full h-full p-3.5 rounded-xl border border-gray-200 hover:border-gray-400 transition-all duration-700 ease-in-out flex-col justify-start items-start gap-2.5 inline-flex"
                      whileHover={{ scale: 1.03 }}
                    >
                      <h4 className="text-gray-900 text-2xl font-bold leading-9">500+ Stays</h4>
                      <p className="text-gray-500 text-base font-normal leading-relaxed">Guests Enjoyed Premium Comfort</p>
                    </motion.div>
                  </div>
                  <div className="w-full h-full justify-start items-center gap-8 grid md:grid-cols-2 grid-cols-1 mt-4">
                    <motion.div
                      className="w-full p-3.5 rounded-xl border border-gray-200 hover:border-gray-400 transition-all duration-700 ease-in-out flex-col justify-start items-start gap-2.5 inline-flex"
                      whileHover={{ scale: 1.03 }}
                    >
                      <h4 className="text-gray-900 text-2xl font-bold leading-9">50+ Awards</h4>
                      <p className="text-gray-500 text-base font-normal leading-relaxed">Recognized for Exceptional Service</p>
                    </motion.div>
                    <motion.div
                      className="w-full h-full p-3.5 rounded-xl border border-gray-200 hover:border-gray-400 transition-all duration-700 ease-in-out flex-col justify-start items-start gap-2.5 inline-flex"
                      whileHover={{ scale: 1.03 }}
                    >
                      <h4 className="text-gray-900 text-2xl font-bold leading-9">99% Happy Guests</h4>
                      <p className="text-gray-500 text-base font-normal leading-relaxed">Ensuring Satisfaction Every Time</p>
                    </motion.div>
                  </div>
                </div>

                {/* Button with shine */}
  <Link to="/blog" className="w-full">
    <motion.button
      className="sm:w-fit w-full px-4 py-2 bg-[#20b2aa] text-white font-semibold rounded-lg relative overflow-hidden shadow-md mt-6 flex justify-center items-center"
      whileHover={{ scale: 1.05 }}
    >
      <span>Read More</span>
      <motion.span
        className="absolute top-0 left-0 w-1/3 h-full bg-white/30 rotate-12 pointer-events-none"
        initial={{ x: "-100%" }}
        whileHover={{ x: ["-100%", "100%"] }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </motion.button>
  </Link>

              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AboutUsPage;
