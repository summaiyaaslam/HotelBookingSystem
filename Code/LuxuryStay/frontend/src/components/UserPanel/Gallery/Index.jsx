import { motion } from "framer-motion";
import Navbar from "../Navbar/Index";
import Footer from "../Footer/Index";
const GalleryPage = () => {
  const GALLERY = [
"https://i.pinimg.com/736x/f9/4f/ac/f94fac8a91e7b37d2e7b6f2b1e7c80a0.jpg",
    "https://i.pinimg.com/1200x/3d/37/da/3d37da76f7f8ed38555a2c0f97842549.jpg",
    "https://i.pinimg.com/736x/25/b0/14/25b014e2cb89e541dca1ace730f5ab41.jpg",
    "https://i.pinimg.com/1200x/49/61/43/4961430347abb631ac3e2f86c74dc71b.jpg",
    "https://i.pinimg.com/1200x/b1/35/a6/b135a6547ae2ff4862c8eb6cb3edb085.jpg",
    "https://i.pinimg.com/1200x/08/1c/77/081c77e9f019732c423a3f951b0cf591.jpg",
    "https://i.pinimg.com/736x/0a/c2/0d/0ac20d97f7610d1a9560793b3a095c96.jpg",
    "https://i.pinimg.com/1200x/e1/10/43/e11043b5389e607cbea55e51f37b5bd8.jpg",
    "https://i.pinimg.com/736x/7d/a8/f6/7da8f6140b44ed10467044df346278b7.jpg",
    "https://i.pinimg.com/736x/2a/ee/ee/2aeeeefa993842936adf3b7ed6a534f2.jpg",
    "https://i.pinimg.com/1200x/0e/92/59/0e9259bf9e065286187e7e30b7dd3639.jpg",
    "https://i.pinimg.com/736x/8f/87/5f/8f875f312bf6c4fe7f6ed03cdc743c6d.jpg",
    "https://i.pinimg.com/1200x/4d/98/fc/4d98fc8509318202efeb43c670a1903b.jpg",
    "https://i.pinimg.com/1200x/05/ea/35/05ea3536d90b7b77828d2af5a110f814.jpg",
    "https://i.pinimg.com/736x/ca/1f/cf/ca1fcfc1cfbfb358f5309c89a520eb56.jpg",
    "https://i.pinimg.com/736x/71/1f/35/711f3569acd83542a5ac6c87c23596ee.jpg",
    "https://i.pinimg.com/1200x/76/f9/22/76f9226619b99ab7c61345993a4c9475.jpg",
    "https://i.pinimg.com/1200x/2d/41/8f/2d418f76947946d5b7a78dc046191b4e.jpg",
    "https://i.pinimg.com/1200x/75/46/45/754645bd1b403b9da1aa875991807a77.jpg",
    "https://i.pinimg.com/1200x/a1/c6/2b/a1c62b0cd380259c76620237723530b9.jpg",
    "https://i.pinimg.com/736x/e6/30/db/e630db9e931df9ea09a6090cf5dbfa89.jpg",
    "https://i.pinimg.com/1200x/12/49/7d/12497d0d0d6ff262dac8a6ff6939497e.jpg",
    "https://i.pinimg.com/1200x/c3/7e/56/c37e56019791791056147c87280426e5.jpg",
  ];

  return (
        <div className="min-h-screen bg-white text-gray-900 scroll-smooth">

     <Navbar />

     {/* Intro Section */}
           <section className="py-20 bg-gradient-to-r from-[#e0f7f5] to-white">
             <div className="container mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-center gap-10">
               <motion.div
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ duration: 0.8 }}
                 className="flex-1 text-center md:text-left"
               >
                 <h1 className="text-4xl md:text-5xl font-bold text-[#20b2aa] mb-6">
Memories Captured in Every Corner
                 </h1>
                 <p className="text-lg text-gray-600 mb-6">
From breathtaking views to intimate moments, our gallery showcases the essence of luxury, comfort, and unforgettable experiences at our hotel. Explore the spaces where elegance meets serenity.

                 </p>
                
               </motion.div>
     
               <motion.div
                 initial={{ opacity: 0, x: 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ duration: 0.8 }}
                 className="flex-1"
               >
                 <img
                   src="https://i.pinimg.com/1200x/a1/c6/2b/a1c62b0cd380259c76620237723530b9.jpg"
                   alt="Luxury"
                   className="rounded-2xl shadow-xl"
                 />
               </motion.div>
             </div>
           </section>
  <section className="py-16 relative overflow-hidden bg-white">
  {/* Local CSS keyframes for wave animation */}
  <style>
    {`
      @keyframes wave {
        0% { transform: translateX(0) translateY(0) rotate(0deg); }
        50% { transform: translateX(-10%) translateY(5%) rotate(180deg); }
        100% { transform: translateX(0) translateY(0) rotate(360deg); }
      }
      .animate-wave {
        animation: wave 18s ease-in-out infinite;
      }
    `}
  </style>

  <div className="container mx-auto px-4 lg:px-8 relative z-10">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false, amount: 0.3 }}
      className="text-4xl font-heading uppercase font-bold mb-12 text-center text-[#20b2aa]"
    >
      Memories Captured at Our Hotel
    </motion.h2>

    {/* Gallery */}
    <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
      {GALLERY.map((src, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }}
          className="relative overflow-hidden rounded-2xl shadow-xl group"
        >
          <img
            src={src}
            alt={`Gallery ${idx}`}
            className="w-full rounded-2xl object-cover"
          />
          {/* Shine Effect on hover */}
          <div
            className="absolute top-0 left-[-75%] w-1/2 h-full 
            bg-gradient-to-r from-transparent via-white/40 to-transparent 
            skew-x-[-25deg] transition-all duration-700 
            group-hover:left-[125%]"
          />
        </motion.div>
      ))}
    </div>
  </div>

  {/* Moving Gradient Waves Background */}
  <div className="absolute inset-0 -z-0 pointer-events-none">
    <div className="absolute inset-0 bg-[conic-gradient(at_top_left,_#20b2aa,_#00ffd5,_#ff00ff,_#20b2aa)] opacity-20 blur-3xl animate-wave" />
  </div>
</section>

      <Footer />
    </div>
  );
};

export default GalleryPage;
