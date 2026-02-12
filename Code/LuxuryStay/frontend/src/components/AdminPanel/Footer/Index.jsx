import React from "react";

const AdminFooter = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 shadow-sm py-3 px-6 text-sm text-gray-600 text-center">
    © {new Date().getFullYear()} LuxuryStay Admin Panel | Developed by IT Team
  </footer>

  );
};

export default AdminFooter;
