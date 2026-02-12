import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RoomInventoryPage from '../components/AdminPanel/Rooms/Index';
import ViewRooms from '../components/StaffPanel/ViewRooms/Index';
export const Room = () => {
    const [rooms, setRooms] = useState([]);

  const getRooms = async () => {
    try {
      const res = await axios.get("http://localhost:3000/rooms");
      console.log("Data:", res.data);
      if (res.data.rooms) {
        setRooms(res.data.rooms); // backend se sab users
      } 
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getRooms();
  }, []);

  return (
    <div>
      <RoomInventoryPage rooms={rooms} setRooms={setRooms}  />
    </div>
  );
};
export const ViewRoom = () => {
  const [rooms, setRooms] = useState([]);

  const getRooms = async () => {
    try {
      const res = await axios.get("http://localhost:3000/rooms");
      console.log("Data:", res.data);

      if (Array.isArray(res.data)) {
        setRooms(res.data); // ✅ agar array aata hai
      } else if (res.data.rooms) {
        setRooms(res.data.rooms); // ✅ agar object ke andar rooms hai
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getRooms();
  }, []);

  return (
    <div>

      <ViewRooms rooms={rooms} /> {/* sirf show karwana hai */}
    </div>
  );
};

