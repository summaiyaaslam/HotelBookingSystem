import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCalendarAlt, FaUser, FaTimes } from "react-icons/fa";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";

const BLOGS = [
  {
    id: 1,
    title: "Luxury Rooms & Suites 🛏️",
    author: "Admin",
    date: "Sep 7, 2025",
    image: "https://i.pinimg.com/1200x/39/e8/3c/39e83c62998f844528c186d4a2c4d4aa.jpg",
    excerpt:
      "Experience the elegance and comfort of our luxury rooms and suites with panoramic views and state-of-the-art amenities...",
    content: `Our hotel rooms and suites are designed to provide an unforgettable stay, blending modern comfort with timeless elegance. 
Each suite offers spacious interiors, luxurious bedding, smart room controls, and personalized 24/7 butler service. 
Whether traveling for business, romance, or family leisure, our rooms redefine luxury hospitality.`
  },
  {
    id: 2,
    title: "Rooftop Dining & City Views 🌆",
    author: "Chef Michel",
    date: "Sep 5, 2025",
    image: "https://i.pinimg.com/1200x/3f/67/39/3f6739c5a54ce6998f76a87de6ca2ee4.jpg",
    excerpt:
      "Savor gourmet dishes with breathtaking rooftop views, blending traditional Pakistani flavors with international cuisine...",
    content: `Enjoy a one-of-a-kind dining experience at our rooftop restaurant, offering panoramic city views and a romantic ambiance. 
The menu features both traditional Pakistani delicacies and international cuisine, curated by our award-winning chefs. 
Live music and soft lighting enhance the dining experience, making every meal memorable.`
  },
  {
    id: 3,
    title: "Shahi Khana (Royal Dining) 🍽️",
    author: "Chef Rehman",
    date: "Sep 3, 2025",
    image: "https://i.pinimg.com/1200x/86/76/49/867649572f9d97bc64c1f478b415078a.jpg",
    excerpt:
      "Indulge in royal dining with Mughal-inspired décor, slow-cooked delicacies, and traditional desserts served in grandeur...",
    content: `Shahi Khana offers a regal dining experience inspired by Pakistan’s royal culinary heritage. 
Guests can enjoy slow-cooked handi, traditional BBQ, and exquisite desserts served with royal-style presentation. 
The dining hall is adorned with chandeliers, intricate carvings, and majestic décor, creating a luxurious cultural ambiance.`
  },
];


const BlogPage = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [openFAQ, setOpenFAQ] = useState(null);

  return (
    <div className="min-h-screen bg-white text-gray-900 scroll-smooth">
      <Navbar />

      {/* Intro Section */}
      <section className="py-20 bg-gradient-to-r from-[#e0f7f5] to-white">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl font-bold mb-4 text-[#20b2aa] leading-snug">
             Stories of Elegance & Hospitality

            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Step inside the world of unmatched hospitality, curated stories,
              and experiences that define our hotel. From luxury suites to fine
              dining and wellness journeys, explore how we bring elegance to
              every detail of your stay.
            </p>
            <button className="rounded-xl bg-[#20b2aa] text-white px-6 py-3 text-sm font-semibold shadow hover:bg-[#1b9991] transition">
              Explore More
            </button>
          </motion.div>
          <motion.img
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            src="https://i.pinimg.com/1200x/a1/c6/2b/a1c62b0cd380259c76620237723530b9.jpg"
            alt="Luxury Hotel"
            className="rounded-3xl shadow-2xl w-full lg:w-1/2 object-cover"
          />
        </div>
      </section>

      {/* Blog Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Latest Blogs
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {BLOGS.map((blog, idx) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition relative flex flex-col"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-2 line-clamp-1">
                    {blog.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 mb-3 gap-4">
                    <span className="flex items-center gap-1">
                      <FaUser /> {blog.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt /> {blog.date}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  <button
                    onClick={() => setSelectedBlog(blog)}
                    className="mt-auto self-start rounded-lg bg-[#20b2aa] text-white px-4 py-2 text-sm font-semibold hover:bg-[#1b9991] transition"
                  >
                    Read More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="py-16 bg-gradient-to-b from-white to-[#e0f7f5]">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center text-[#20b2aa]">
            Travel Tips & FAQs
          </h2>
          {[
            {
              q: "Best time to visit our city?",
              a: "Spring and autumn are perfect with pleasant weather and scenic beauty.",
            },
            {
              q: "Do we offer airport pickup?",
              a: "Yes, complimentary airport transfers are included in our premium packages.",
            },
            {
              q: "Is breakfast included?",
              a: "Absolutely, we serve a luxury breakfast buffet with local and international options.",
            },
          ].map((faq, idx) => (
            <motion.div
              key={idx}
              initial={false}
              animate={{}}
              className="mb-4 bg-white rounded-xl shadow"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                className="w-full flex justify-between items-center px-5 py-4 font-semibold text-left"
              >
                {faq.q}
                <span
                  className={`transform transition-transform ${
                    openFAQ === idx ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              <AnimatePresence>
                {openFAQ === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="px-5 pb-4 text-gray-600 text-sm leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl max-w-3xl w-full shadow-lg overflow-hidden relative"
            >
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-4 right-4 text-gray-600 hover:text-red-500"
              >
                <FaTimes size={24} />
              </button>
              <img
                src={selectedBlog.image}
                alt={selectedBlog.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">
                  {selectedBlog.title}
                </h3>
                <div className="flex items-center text-sm text-gray-500 mb-4 gap-4">
                  <span className="flex items-center gap-1">
                    <FaUser /> {selectedBlog.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt /> {selectedBlog.date}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {selectedBlog.content}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default BlogPage;
