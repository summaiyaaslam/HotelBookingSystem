import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const links = [
    { name: "Contact", path: "/contact" },
    { name: "FAQ", path: "/faq" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Your Reservations", path: "/reservations" },
    { name: "Reviews", path: "/reviews" },
  ];

  return (
    <footer className="py-10 bg-white">
      <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="text-sm text-gray-600 font-body">© {new Date().getFullYear()} LuxuryStay Hotel, Karachi. All rights reserved.</p>
          <p className="text-sm text-gray-600 font-body mt-1">Clifton, Karachi, Pakistan | +92 300 1234567 | info@luxurystay.pk</p>
        </div>
        <div className="flex gap-6 text-md font-medium font-navlinks">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="relative text-gray-600 hover:text-gray-900 transition group"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#20b2aa] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
