import React, { useState, useEffect } from "react";
import axios from "axios";
import StaffPage from "../components/AdminPanel/StaffPage/Index";
import StaffList from "../components/StaffPanel/StaffProfile/Index";

export const Staff = () => {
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

  return <StaffPage users={users} setUsers={setUsers}  />;
};

export const ViewStaff = () => {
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

  return <StaffList users={users} setUsers={setUsers}  />;
};


