import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import StaffNav from "../StaffNav/Index";
import { XMarkIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/solid";
import toast, { Toaster } from "react-hot-toast";

const Housekeeping = () => {
  const loggedInStaffId = JSON.parse(localStorage.getItem("user"))._id;
const [statusFilter, setStatusFilter] = useState("all");
const role = localStorage.getItem("role")?.toLowerCase();
const [selectedTask, setSelectedTask] = useState(null);

  // Rooms
  const [rooms, setRooms] = useState([]);

  // Modals
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const isRoomAssigned = (roomId) =>
    tasks.some(
      (t) => t.roomId?._id === roomId && t.status.toLowerCase() === "pending"
    );
  
  // Form
  const [formData, setFormData] = useState({
    roomId: "",
    taskType: "General Cleaning",
    priority: "normal",
    description: "",
    assignedTo: "",
    createdBy: loggedInStaffId,
  });

  // Staff search
  const [staffSearch, setStaffSearch] = useState("");
  const [staffResults, setStaffResults] = useState([]);

  // Tasks
  const [tasks, setTasks] = useState([]);
  const [showTasks, setShowTasks] = useState(false);

  const taskTypes = [
    "General Cleaning",
    "Deep Cleaning",
    "Maintenance Check",
    "Laundry",
    "Restocking Supplies",
  ];

  const priorities = ["normal", "high", "urgent"];

  const primaryColor = "#20b2aa"; // Light Seagreen
  const hoverColor = "#159c91";

  // Fetch rooms
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get("http://localhost:3000/rooms");
        const filtered = res.data.rooms.filter(
          (r) =>
            r.status.toLowerCase() === "maintenance" ||
            r.status.toLowerCase() === "cleaning"
        );
        setRooms(filtered);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch rooms");
      }
    };
    fetchRooms();
  }, []);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:3000/tasks");
      setTasks(res.data.tasks || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch tasks");
    }
  };

  // Staff search
  useEffect(() => {
    if (!staffSearch.trim()) return setStaffResults([]);

    const fetchStaff = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/tasks/search?query=" + staffSearch
        );
        setStaffResults(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch staff");
      }
    };
    fetchStaff();
  }, [staffSearch]);

  // --- Handlers ---
  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:3000/addtasks",
        { ...formData, createdBy: loggedInStaffId },
        { headers: { "Content-Type": "application/json" } }
      );
      toast.success("Task added successfully!");
      setIsAssignModalOpen(false);
      setFormData({
        roomId: "",
        taskType: "General Cleaning",
        priority: "normal",
        description: "",
        assignedTo: "",
        createdBy: loggedInStaffId,
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Failed to add task");
    }
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setFormData({
      roomId: task.roomId?._id || "",
      taskType: task.taskType || "General Cleaning",
      priority: task.priority || "normal",
      description: task.description || "",
      assignedTo: task.assignedTo?._id || "",
      createdBy: task.createdBy || loggedInStaffId,
    });
  };

  const handleEditTask = async (e) => {
    e.preventDefault();
    if (!editingTask) return;
    try {
      await axios.put(
        `http://localhost:3000/edittask/${editingTask._id}`,
        formData,
        { headers: { "Content-Type": "application/json" } }
      );
      toast.success("Task updated!");
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update task");
    }
  };

  const handleDeleteTask = (taskId) => {
    const confirmDelete = toast((t) => (
      <div className="flex flex-col gap-2">
        <span>Are you sure you want to delete this task?</span>
        <div className="flex justify-end gap-2 mt-2">
          <button
            onClick={async () => {
              try {
                await axios.delete(`http://localhost:3000/deletetask/${taskId}`);
                toast.success("Task deleted!");
                fetchTasks();
              } catch (err) {
                toast.error("Failed to delete task");
              }
              toast.dismiss(t.id);
            }}
            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
          >
            No
          </button>
        </div>
      </div>
    ));
  };
const filteredTasks = tasks.filter((task) => {
  // Agar housekeeping role hai → sirf apne tasks dekh sakta hai
  if (role === "housekeeping") {
    if (task.assignedTo?._id !== loggedInStaffId) return false;
  }

  // Status filter apply karo
  if (statusFilter === "all") return true;
  return task.status.toLowerCase() === statusFilter.toLowerCase();
});


  return (
    <StaffNav>
      <div className="space-y-8">
        <Toaster position="top-center" />

        {/* Header + Toggle Tasks */}
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold text-[#20b2aa]">
            Rooms Needing Attention
          </h1>

          <button
            onClick={() => {
              setShowTasks(!showTasks);
              if (!showTasks) fetchTasks();
            }}
            className="px-4 py-2 rounded-lg bg-[#20b2aa] text-white hover:bg-[#159c91]"
          >
            {showTasks ? "Hide Tasks" : "Show All Tasks"}
          </button>
        </div>

        {/* Tasks Panel */}
             <AnimatePresence>
               {showTasks && (
                 <motion.div
                   key="tasks-panel"
                   initial={{ x: "100%" }}
                   animate={{ x: 0 }}
                   exit={{ x: "100%" }}
                   transition={{ duration: 0.4 }}
                   className="fixed top-0 right-0 h-full w-full md:w-2/5 bg-white shadow-2xl z-50 p-6 overflow-auto"
                 >
                   <button
                     onClick={() => setShowTasks(false)}
                     className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                   >
                     <XMarkIcon className="w-6 h-6" />
                   </button>
                   <h2 className="text-2xl font-bold text-[#20b2aa] mb-4 flex justify-between items-center">
  <span>All Tasks</span>

  {/* ✅ Status Filter Dropdown */}
<select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
  className="border text-sm rounded px-3 py-2"
>
 
  <option value="pending">Pending</option>
  <option value="completed">Completed</option>
</select>

</h2>

                 {filteredTasks.length > 0 ? (
  filteredTasks.map((task) => (
    <div key={task._id} className="p-4 border rounded-lg shadow-sm bg-white">
                       <motion.div
                         key={task._id}
                         initial={{ opacity: 0, y: 10 }}
                         animate={{ opacity: 1, y: 0 }}
                         exit={{ opacity: 0, y: -10 }}
                         className="p-4 border-l-4 border-[#20b2aa] bg-gray-50 rounded shadow flex justify-between items-center"
                       >
                         <div>
                           <p className="font-semibold">Room #{task.roomId?.number || "N/A"} - {task.taskType}</p>
                           <p className="text-sm text-gray-600">Assigned To: {task.assignedTo?.username || "Unassigned"}</p>
                         </div>
                      <div className="flex items-center gap-2">
  <span
    className={`px-2 py-1 rounded-full text-sm ${
      task.status === "pending"
        ? "bg-red-200 text-red-800"
        : "bg-green-200 text-green-800"
    }`}
  >
    {task.status}
  </span>

  {/* ✅ If role is housekeeping → show Complete button */}
{role === "housekeeping" && task.status !== "completed" && (
  <button
    onClick={async () => {
      try {
        // 1. Update task status → completed
        await axios.put(
          `http://localhost:3000/edittask/${task._id}`,
          { ...task, status: "completed" },
          { headers: { "Content-Type": "application/json" } }
        );

        // 2. Update related room status → available
        if (task.roomId?._id) {
          await axios.put(
            `http://localhost:3000/editroom/${task.roomId._id}`,
            { status: "available" },
            { headers: { "Content-Type": "application/json" } }
          );
        }

        toast.success("Task marked as completed ");
        fetchTasks(); // refresh tasks
        // Optionally refresh rooms also
        // fetchRooms();
      } catch (err) {
        toast.error("Failed to update task or room");
      }
    }}
    className="px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700 text-sm"
  >
    Mark Completed
  </button>
)}


  {/* ✅ If role is admin/manager → show Edit + Delete */}
  {(role === "manager" || role === "admin") && (
    <>
      <button
        onClick={() => openEditModal(task)}
        className="text-blue-600 hover:text-blue-800"
      >
        <PencilIcon className="w-5 h-5" />
      </button>
      <button
        onClick={() => handleDeleteTask(task._id)}
        className="text-red-600 hover:text-red-800"
      >
        <TrashIcon className="w-5 h-5" />
      </button>
    </>
  )}
</div>

                       </motion.div>
                       </div>
  ))
) : (
  <p className="text-gray-500 text-center">No tasks found</p>
)}
                   
                 </motion.div>
               )}
             </AnimatePresence>

        {/* Rooms List */}
        {role === "housekeeping" ? (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {/* Pending Tasks */}
    <div className="p-6 bg-white shadow-md rounded-xl border-l-4 border-yellow-400">
      <h3 className="text-lg font-bold text-gray-800">Pending Tasks</h3>
      <p className="text-2xl font-semibold text-yellow-600">
        {tasks.filter(
          (t) =>
            t.assignedTo?._id === loggedInStaffId &&
            t.status.toLowerCase() === "pending"
        ).length}
      </p>
    </div>

    {/* Completed Tasks */}
    <div className="p-6 bg-white shadow-md rounded-xl border-l-4 border-green-400">
      <h3 className="text-lg font-bold text-gray-800">Completed Tasks</h3>
      <p className="text-2xl font-semibold text-green-600">
        {tasks.filter(
          (t) =>
            t.assignedTo?._id === loggedInStaffId &&
            t.status.toLowerCase() === "completed"
        ).length}
      </p>
    </div>

    {/* Urgent Tasks */}
    <div className="p-6 bg-white shadow-md rounded-xl border-l-4 border-red-400">
      <h3 className="text-lg font-bold text-gray-800">Urgent Priority</h3>
      <p className="text-2xl font-semibold text-red-600">
        {tasks.filter(
          (t) =>
            t.assignedTo?._id === loggedInStaffId &&
            t.priority.toLowerCase() === "urgent"
        ).length}
      </p>
    </div>
  </div>
) : (
  // 🔹 Manager/Admin → Rooms Grid (aapka purana code)
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {rooms.map((room, index) => (
      <motion.div
        key={room._id}
        initial={{ opacity: 0, y: 20, rotateX: -5 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ scale: 1.05, rotateX: 3, rotateY: 2 }}
        className="border p-4 rounded-lg shadow-md bg-white"
      >
        <h2 className="font-bold text-lg text-[#20b2aa]">Room #{room.number}</h2>
        <p>Status: {room.status}</p>
        {isRoomAssigned(room._id) ? (
  <span
    onClick={() => {
      const task = tasks.find(
        (t) => t.roomId?._id === room._id && t.status.toLowerCase() === "pending"
      );
      setSelectedTask(task);
    }}
    className="inline-block mt-2 px-3 py-1 rounded-full bg-yellow-200 text-yellow-800 text-sm font-medium cursor-pointer hover:bg-yellow-300 transition"
  >
    Already Assigned
  </span>
) : (
  <button
    onClick={() => {
      setFormData({ ...formData, roomId: room._id });
      setIsAssignModalOpen(true);
    }}
    className="mt-2 px-3 py-1 rounded-lg bg-[#20b2aa] text-white hover:bg-[#159c91]"
  >
    Assign Task
  </button>
)}


      </motion.div>
    ))}
  </div>
)}

        {/* Assign Task Modal */}
        <AnimatePresence>
          {isAssignModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md relative"
              >
                <button
                  onClick={() => setIsAssignModalOpen(false)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-bold text-[#20b2aa] mb-4">
                  Assign Task
                </h2>

                <form onSubmit={handleAddTask} className="space-y-4">
                  <select
                    value={formData.taskType}
                    onChange={(e) =>
                      setFormData({ ...formData, taskType: e.target.value })
                    }
                    className="w-full border px-4 py-2 rounded-lg"
                  >
                    {taskTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>

                  <select
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value })
                    }
                    className="w-full border px-4 py-2 rounded-lg"
                  >
                    {priorities.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>

                  <textarea
                    placeholder="Description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full border px-4 py-2 rounded-lg"
                  />

                  <div>
                    <label>Assign To (Housekeeping)</label>
                    <input
                      type="text"
                      value={staffSearch}
                      onChange={(e) => setStaffSearch(e.target.value)}
                      placeholder="Search staff"
                      className="w-full border rounded px-3 py-2"
                    />
                    {staffResults.length > 0 && (
                      <ul className="border rounded mt-1 max-h-40 overflow-auto">
                        {staffResults.map((staff) => (
                          <li
                            key={staff._id}
                            onClick={() => {
                              setFormData({
                                ...formData,
                                assignedTo: staff._id,
                              });
                              setStaffSearch(
                                `${staff.username} (${staff.email})`
                              );
                              setStaffResults([]);
                            }}
                            className="px-2 py-1 hover:bg-gray-100 cursor-pointer"
                          >
                            {staff.username} ({staff.email})
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex justify-end gap-4">
                    <button
                      type="button"
                      onClick={() => setIsAssignModalOpen(false)}
                      className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#20b2aa] text-white hover:bg-[#159c91] transition"
                    >
                      Save Task
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Edit Task Modal */}
        <AnimatePresence>
          {editingTask && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md relative"
              >
                <button
                  onClick={() => setEditingTask(null)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-bold text-[#20b2aa] mb-4">
                  Edit Task
                </h2>

                <form onSubmit={handleEditTask} className="space-y-4">
                  <select
                    value={formData.taskType}
                    onChange={(e) =>
                      setFormData({ ...formData, taskType: e.target.value })
                    }
                    className="w-full border px-4 py-2 rounded-lg"
                  >
                    {taskTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>

                  <select
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value })
                    }
                    className="w-full border px-4 py-2 rounded-lg"
                  >
                    {priorities.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>

                  <textarea
                    placeholder="Description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full border px-4 py-2 rounded-lg"
                  />

                  <div>
                    <label>Assign To (Housekeeping)</label>
                    <input
                      type="text"
                      value={staffSearch}
                      onChange={(e) => setStaffSearch(e.target.value)}
                      placeholder="Search staff"
                      className="w-full border rounded px-3 py-2"
                    />
                    {staffResults.length > 0 && (
                      <ul className="border rounded mt-1 max-h-40 overflow-auto">
                        {staffResults.map((staff) => (
                          <li
                            key={staff._id}
                            onClick={() => {
                              setFormData({
                                ...formData,
                                assignedTo: staff._id,
                              });
                              setStaffSearch(
                                `${staff.username} (${staff.email})`
                              );
                              setStaffResults([]);
                            }}
                            className="px-2 py-1 hover:bg-gray-100 cursor-pointer"
                          >
                            {staff.username} ({staff.email})
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex justify-end gap-4">
                    <button
                      type="button"
                      onClick={() => setEditingTask(null)}
                      className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#20b2aa] text-white hover:bg-[#159c91] transition"
                    >
                      Update Task
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>

        {selectedTask && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-6 shadow-2xl w-[420px] animate-fadeIn">
      
      {/* Header */}
      <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        📋 Task Details
      </h2>

      <div className="space-y-3">
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">Task Type</p>
          <p className="font-medium text-gray-800">{selectedTask.taskType}</p>
        </div>

        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">Description</p>
          <p className="font-medium text-gray-800">{selectedTask.description}</p>
        </div>

        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">Assigned To</p>
          <p className="font-medium text-gray-800">{selectedTask.assignedTo?.username || "N/A"}</p>
          <p className="text-sm text-gray-600">{selectedTask.assignedTo?.email || "N/A"}</p>
          <p className="text-sm text-gray-600">{selectedTask.assignedTo?.shiftTiming || "N/A"}</p>
        </div>

        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">Status</p>
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
              selectedTask.status === "pending"
                ? "bg-yellow-100 text-yellow-800"
                : selectedTask.status === "completed"
                ? "bg-green-100 text-green-800"
                : "bg-blue-100 text-blue-800"
            }`}
          >
            {selectedTask.status}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-end mt-6">
        <button
          onClick={() => setSelectedTask(null)}
          className="px-5 py-2 rounded-lg bg-[#20b2aa] text-white font-medium shadow hover:bg-[#159c91] transition"
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}

  </AnimatePresence>
      </div>
    </StaffNav>
  );
};

export default Housekeeping;
