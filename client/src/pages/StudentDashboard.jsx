import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
  Cell,
} from "recharts";

export default function StudentDashboard() {
  const [tasks, setTasks] = useState([]);
  const [studentId, setStudentId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const BASE_URL = "https://school-backend-qtla.onrender.com/api";

  useEffect(() => {
    if (user?.email) {
      getStudentId();
    }
  }, [user]);

  const getStudentId = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/students/email/${user.email}`
      );

      const id = res.data?._id;
      if (!id) return;

      setStudentId(id);
      fetchTasks(id);
    } catch (err) {
      console.log("Student fetch error:", err);
    }
  };

  const fetchTasks = async (id) => {
    try {
      const res = await axios.get(
        `${BASE_URL}/tasks/student/${id}`
      );

      setTasks(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("Task fetch error:", err);
      setTasks([]);
    }
  };

  const markComplete = async (id) => {
    try {
      await axios.put(`${BASE_URL}/tasks/${id}`, {
        status: "completed",
      });

      fetchTasks(studentId);
    } catch (err) {
      console.log(err);
    }
  };

  // 📊 Stats
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status === "pending").length;
  const percentage =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  const barData = [
    { name: "Total", value: total },
    { name: "Completed", value: completed },
    { name: "Pending", value: pending },
  ];

  const lineData = [{ name: "Progress", percentage }];

  const COLORS = ["#3b82f6", "#22c55e", "#ef4444"];

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-8 text-gray-800"
      >
        🎓 Student Dashboard
      </motion.h1>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { label: "Total Tasks", value: total, color: "bg-purple-200" },
          { label: "Pending", value: pending, color: "bg-yellow-200" },
          { label: "Completed", value: completed, color: "bg-green-200" },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className={`${item.color} p-6 rounded-2xl shadow-lg`}
          >
            <h2 className="text-3xl font-bold text-gray-800">
              {item.value}
            </h2>
            <p className="text-gray-600">{item.label}</p>
          </motion.div>
        ))}
      </div>

      {/* 🔥 NEW GRAPH SECTION */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-10">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          📊 Task Progress
        </h2>

        <div className="flex gap-6">

          {/* 📊 BAR CHART */}
          <div style={{ width: "50%", height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 📈 LINE CHART */}
          <div style={{ width: "50%", height: 250 }}>
            <h4 className="text-sm font-semibold mb-2">
              Completion % ({percentage}%)
            </h4>

            <ResponsiveContainer>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />

                <Line
                  type="monotone"
                  dataKey="percentage"
                  stroke="#22c55e"
                  strokeWidth={4}
                  dot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold mb-6 text-gray-700">
          📋 My Tasks
        </h2>

        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks assigned</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3">Title</th>
                <th className="p-3">Description</th>
                <th className="p-3">Due Date</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task, i) => (
                <motion.tr
                  key={task._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-3 font-semibold">{task.title}</td>
                  <td className="p-3">{task.description}</td>

                  <td className="p-3">
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "No date"}
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        task.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {task.status}
                    </span>
                  </td>

                  <td className="p-3 text-right">
                    {task.status === "pending" && (
                      <button
                        onClick={() => markComplete(task._id)}
                        className="bg-green-500 text-white px-4 py-1 rounded-lg hover:bg-green-600"
                      >
                        Complete
                      </button>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}