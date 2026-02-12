import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Home from "./pages/Home";

import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import {Staff,ViewStaff} from "./pages/Staff";
import {Guest,ViewGuest} from "./pages/guest";
import Staffdetails from "./pages/Staffdetails";
import Guestdetails from "./pages/Guestdetails";
import Admin from "./pages/Admin";
import {Room,ViewRoom} from "./pages/Room";
import {Roomdetail,ViewRoomDetails,UserPanelRoomDetail} from "./pages/Roomdetail";
import Sdetails from "./components/StaffPanel/StaffProfile/Sdetails";
import Gdetails from "./components/StaffPanel/GuestProfile/Gdetails";
import Booking from "./pages/Bookings";
import BookingDetail from "./components/StaffPanel/Bookings/Bookingdetails";
import Housekeeping from "./components/StaffPanel/Housekeeping/Index";
import YourReservations from "./components/UserPanel/Bookings/Index";
import RoomsPage from "./components/UserPanel/Room/Index";
import Gallery from "./components/UserPanel/Gallery/Index";
import BlogPage from "./components/UserPanel/Blog/Index";
import FacilitiesPage from "./components/UserPanel/Facilities/Index";
import ContactPage from "./components/UserPanel/Contact/Index";
import AboutUsPage from "./components/UserPanel/About/Index";
import Reviews from "./components/UserPanel/Reviews/Index";
import FAQ from "./components/UserPanel/FAQ/Index";
import Reservation from "./components/AdminPanel/Reservations/Index";
import Billing from "./components/AdminPanel/Billing/Index";
import Housekeepings from "./components/AdminPanel/Housekeeping/Index";
import Reports from "./components/AdminPanel/Reports/Index";
import FeedbackPage from "./components/AdminPanel/Feedback/Index";
import AdminSettings from "./components/AdminPanel/AdminSetting/Index";
import Billings from "./components/StaffPanel/Billing/Index";
import Report from "./components/StaffPanel/Reports/Index";
import StaffDashboard from "./components/StaffPanel/StaffDashboard/Index";
import EditProfile from "./components/UserPanel/EditUser/Index";
import StaffSettings from "./components/StaffPanel/StaffSettings/Index";
function App() {
  return (
    <>
      <Routes>
           <Route path="/" element={<Login />} />
           <Route path="/login" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/viewroomdetail/:id" element={<UserPanelRoomDetail />} />
        <Route path="/reservations" element={<YourReservations />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/faq" element={<FAQ />} />
        



        {/* admin */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/staff" element={<Staff />} />
        <Route path="/staff/:id" element={<Staffdetails />} /> 
        <Route path="/guest/:id" element={<Guestdetails />} />
        <Route path="/admin/guests" element={<Guest />} />
        <Route path="/admin/rooms" element={<Room />} />
        <Route path="/admin/roomdetail/:id" element={<Roomdetail />} />
        <Route path="/admin/reservation" element={<Reservation />} />
        <Route path="/admin/billing" element={<Billing />} />
                        <Route path="/admin/housekeeping" element={<Housekeepings />} /> 
                        <Route path="/admin/reports" element={<Reports />} /> 
                        <Route path="/admin/feedback" element={<FeedbackPage />} /> 
                        <Route path="/admin/settings" element={<AdminSettings />} /> 

        {/* staff  */}
 
            <Route path="/staff" element={<StaffDashboard />} />
             <Route path="/staff/rooms" element={<ViewRoom />} /> 
             <Route path="/staff/roomdetail/:id" element={<ViewRoomDetails />} />
              <Route path="/staff/staff" element={<ViewStaff />} />
                <Route path="/staff/staff/:id" element={<Sdetails />} /> 
                 <Route path="/staff/guest" element={<ViewGuest/>} />
                <Route path="/staff/guest/:id" element={<Gdetails />} /> 
                <Route path="/staff/booking" element={<Booking />} /> 
                <Route path="/booking/:id" element={<BookingDetail />} />
                <Route path="/staff/housekeeping" element={<Housekeeping />} /> 
                <Route path="/staff/billing" element={<Billings />} /> 
                <Route path="/staff/reports" element={<Report />} /> 
                <Route path="/staff/settings" element={<StaffSettings />} /> 



     
      </Routes>
    </>
  );
}

export default App;
