import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLogIn, FiLogOut, FiBell, FiSettings, FiUser } from "react-icons/fi";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;
  const isLoggedIn = !!token;

  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // 🔹 Fetch user notifications
  useEffect(() => {
    if (user?._id) {
      axios
        .get(`http://localhost:3000/notifications?userId=${user._id}`)
        .then((res) => {
          setNotifications(res.data.notifications || []);
        })
        .catch((err) => console.error("Failed to load notifications", err));
    }
  }, [user]);

  const handleLogout = () => {
    toast(
      (t) => (
        <div className="flex flex-col gap-2 p-2">
          <span>Are you sure you want to logout?</span>
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                toast.dismiss(t.id);
                navigate("/login");
              }}
              className="px-3 py-1 bg-[#20b2aa] text-white rounded hover:bg-[#1b9991] transition"
            >
              Logout
            </button>
          </div>
        </div>
      ),
      { duration: Infinity }
    );
  };

  const links = [
    { name: "Rooms", path: "/rooms" },
    { name: "Facilities", path: "/facilities" },
    { name: "Gallery", path: "/gallery" },
    { name: "Blog", path: "/blog" },
    { name: "Reservations", path: "/reservations" },
  ];

  return (
    <>
      <Toaster position="top-right" />
      <header className="fixed inset-x-0 top-0 z-40 backdrop-blur bg-white/70 border-b border-gray-200">
        <nav className="container lg:px-8 h-16 flex items-center justify-between">
          <Link
            to="/home"
            className="font-bold tracking-wide text-[#20b2aa] text-3xl font-heading"
          >
            LUXURYSTAY
          </Link>

          <div className="hidden md:flex gap-8 text-md font-medium font-navlinks">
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

          <div className="flex items-center gap-4">
            {/* 🔔 Notifications */}
            {isLoggedIn && (
              <div className="relative">
                <button
                  onClick={async () => {
                    const newState = !open;
                    setOpen(newState);

                    if (newState) {
                      try {
                        await axios.put(
                          "http://localhost:3000/notifications/mark-all-read"
                        );
                        setNotifications((prev) =>
                          prev.map((notif) => ({ ...notif, is_read: true }))
                        );
                      } catch (err) {
                        console.error("Failed to mark all as read", err);
                      }
                    }
                  }}
                  className="text-[#20b2aa] hover:text-[#1b9991] text-2xl relative"
                >
                  <FiBell />
                  {notifications.some((n) => !n.is_read) && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                  )}
                </button>

                {open && (
                  <div className="absolute right-0 mt-2 w-72 bg-white shadow-xl rounded-2xl border overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-2 border-b bg-gradient-to-r from-[#20b2aa] to-[#2e8b57] text-white rounded-t-2xl">
                      <span className="font-semibold">Notifications</span>
                      <Link
                        to="/reservations"
                        className="text-sm underline hover:text-gray-100"
                        onClick={() => setOpen(false)}
                      >
                        View All
                      </Link>
                    </div>

                    {/* Notifications list */}
                    <div className="max-h-60 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((n, i) => (
                          <div
                            key={i}
                            className={`p-3 border-b last:border-0 text-sm cursor-pointer transition ${
                              n.is_read
                                ? "bg-white text-gray-700 hover:bg-gray-50"
                                : "bg-teal-50 font-semibold text-gray-900 hover:bg-teal-100"
                            }`}
                          >
                            {n.message}
                          </div>
                        ))
                      ) : (
                        <p className="p-3 text-gray-500 text-sm text-center">
                          No notifications
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ⚙️ Settings Dropdown */}
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setSettingsOpen(!settingsOpen)}
                  className="text-[#20b2aa] hover:text-[#1b9991] text-2xl transition"
                  title="Settings"
                >
                  <FiSettings />
                </button>

                {settingsOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-xl border py-2">
                    <Link
                      to="/edit-profile"
                      className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                      onClick={() => setSettingsOpen(false)}
                    >
                      <FiUser /> Edit Profile
                    </Link>
                    <button
                      onClick={() => {
                        setSettingsOpen(false);
                        handleLogout();
                      }}
                      className="flex w-full items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                    >
                      <FiLogOut /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="text-[#20b2aa] hover:text-[#1b9991] text-4xl transition"
                title="Login"
              >
                <FiLogIn />
              </Link>
            )}
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
