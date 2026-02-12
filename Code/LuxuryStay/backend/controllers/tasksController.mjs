import Task from "../models/task.mjs";
import User from "../models/user.mjs";

const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("createdBy", "username email role phone address") // manager/receptionist info
      .populate("assignedTo", "username email role address shiftTiming") // staff info
      .populate("roomId", "number type price status"); // room info

    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ msg: "No task found" });
    }

    res.json({ msg: "Showing all Tasks", tasks });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ msg: error.message });
  }
};

const getTaskById = async (req, res) => {
  try {
    const id = req.params.id;

    const task = await Task.findOne({ _id: id })
      .populate("createdBy", "username email role phone address")
      .populate("assignedTo", "username email role address shiftTiming")
      .populate("roomId", "number type price status");

    if (task) {
      res.json({ msg: "Task Found!", task });
    } else {
      res.status(404).json({ msg: "No task found" });
    }
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const addTask = async (req, res) => {
  try {
    let newTask = {
      roomId: req.body.roomId,
      taskType: req.body.taskType,
      priority: req.body.priority || "normal",
      description: req.body.description,
      status: req.body.status || "pending",
      assignedTo: req.body.assignedTo, // staffId
      createdBy: req.body.createdBy,   // managerId
      createdAt: new Date(),
    };

    const addedTask = await Task.insertOne(newTask);

    if (addedTask) {
      res.json({ msg: "Task added!", addedTask });
    } else {
      res.status(404).json({ msg: "Failed to add task" });
    }
  } catch (error) {
   console.error(error);
res.status(500).json({ msg: error.message });

  }
};

const editTask = async (req, res) => {
  try {
    const id = req.params.id;

    const updatedTask = {
      ...(req.body.roomId && { roomId: req.body.roomId }),
      ...(req.body.taskType && { taskType: req.body.taskType }),
      ...(req.body.priority && { priority: req.body.priority }),
      ...(req.body.description && { description: req.body.description }),
      ...(req.body.status && { status: req.body.status }),
      ...(req.body.assignedTo && { assignedTo: req.body.assignedTo }),
      ...(req.body.completedAt && { completedAt: req.body.completedAt }),
    };

    const result = await Task.updateOne({ _id: id }, { $set: updatedTask });

    if (result.modifiedCount > 0) {
      res.json({ msg: "Task updated!" });
    } else {
      res.status(404).json({ msg: "Task not found or no changes made" });
    }
  } catch (error) {
    console.error("Edit Task Error:", error);
    res.status(500).json({ msg: "Server error", error });
  }
};


const deleteTask = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedTask = await Task.deleteOne({ _id: id });

    if (deletedTask.deletedCount > 0) {
      res.json({ msg: "Task deleted!", deletedTask });
    } else {
      res.status(404).json({ msg: "Failed to delete Task" });
    }
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

export const staffSearch = async (req, res) => {
  try {
    const query = req.query.query || "";

    if (!query.trim()) {
      return res.json([]); // avoid full collection fetch
    }

    const users = await User.find({
      role: "Housekeeping", // only guests (if your schema has role)
      $or: [
        { username: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } }
      ]
    }).limit(10);

    res.json(users);
  } catch (error) {
    console.error("Search Users Error:", error.message);
    res.status(500).json({ msg: "Server error while searching users" });
  }
};

const taskController = { getAllTasks, getTaskById, addTask, editTask, deleteTask,staffSearch };
export default taskController;
