import React, { useState, useEffect } from "react";
import axios from "axios";
import GuestPage from "../components/AdminPanel/GuestPage/Index";
import GuestList from "../components/StaffPanel/GuestProfile/Index";
export const Guest = () => {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/users");
      console.log("Data:", res.data);
      if (res.data.users) {
        setUsers(res.data.users); // backend se sab users
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return <GuestPage users={users} setUsers={setUsers}  />;
};
export const ViewGuest = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/users"); // fetch all users
        if (res.data.users) {
          const guestsOnly = res.data.users.filter(u => u.role === "guest");
          setUsers(guestsOnly);
        }
      } catch (err) {
        console.log(err);
      }
    };
    getUsers();
  }, []);

  return <GuestList users={users} setUsers={setUsers} />;
};


