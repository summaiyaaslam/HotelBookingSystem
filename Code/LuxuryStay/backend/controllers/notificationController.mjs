import express from "express";
import Notification from "../models/notification.mjs";



const getNotifications = async (req, res) => {
  try {
    const { userId, role } = req.query;
    let query = {};

  if (role === "admin") {
      query.recipient_type = "admin";
    } else if (role === "manager") {
      query.recipient_type = "manager";
    } else if (userId) {
      query.recipient_type = "user";
      query.user_id = userId;
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(20);

    // ❌ Pehle yahan 404 bhej rahe the
    // ✅ Always send 200 (even if empty)
    res.json({
      msg: "Showing latest notifications!",
      notifications: notifications || [],
    });
  } catch (error) {
    res
      .status(500)
      .json({ msg: error.message || "Failed to fetch notifications" });
  }
};




const markAsRead = async (req, res) => {
  try {
    await Notification.updateMany({ is_read: false }, { is_read: true });
    res.json({ msg: "All notifications marked as read" });
  } catch (error) {
    res.status(500).json({ msg: "Failed to update notifications" });
  }
};

 const deleteNotification = async (req, res) => {
  try {
    await Notification.findByIdAndDelete(req.params.id);
    res.json({ msg: "Notification deleted" });
  } catch (error) {
    res.status(500).json({ msg: "Failed to delete notification" });
  }
};

const notificationController ={getNotifications,markAsRead,deleteNotification}
export default notificationController
