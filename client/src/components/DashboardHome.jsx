import { useEffect, useState } from "react";
import { getStudents } from "../api/studentApi";
import { getTasks } from "../api/taskApi";

export default function DashboardHome() {
  const [students, setStudents] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchStudents();
    fetchTasks();
  }, []);

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  const completedTasks = tasks.filter(t => t.status === "completed");
  const pendingTasks = tasks.filter(t => t.status === "pending");

  return (
    <div className="space-y-8">

      {/* 🔷 TOP CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-6 rounded-2xl shadow hover:scale-105 transition">
          <p className="text-sm opacity-80">Total Students</p>
          <h2 className="text-3xl font-bold mt-2">{students.length}</h2>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-2xl shadow hover:scale-105 transition">
          <p className="text-sm opacity-80">Total Tasks</p>
          <h2 className="text-3xl font-bold mt-2">{tasks.length}</h2>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-2xl shadow hover:scale-105 transition">
          <p className="text-sm opacity-80">Completed</p>
          <h2 className="text-3xl font-bold mt-2">
            {completedTasks.length}
          </h2>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 rounded-2xl shadow hover:scale-105 transition">
          <p className="text-sm opacity-80">Pending</p>
          <h2 className="text-3xl font-bold mt-2">
            {pendingTasks.length}
          </h2>
        </div>

      </div>

      {/* 🔷 BOTTOM SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* 👨‍🎓 RECENT STUDENTS */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-lg">Recent Students</h3>
            <span className="text-sm text-gray-400">Top 5</span>
          </div>

          <div className="space-y-3">
            {students
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) // ✅ newest first
              .slice(0, 5)
              .map((s) => (
                <div
                  key={s._id}
                  className="flex justify-between items-center p-3 rounded-xl border hover:shadow-sm transition"
                >
                  <div>
                    <p className="font-semibold text-gray-800">{s.name}</p>
                    <p className="text-sm text-gray-500">
                      Class {s.class}
                    </p>
                  </div>

                  <span className="text-xs bg-gray-100 px-3 py-1 rounded-full font-medium">
                    {s.gender}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* 📝 RECENT TASKS */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-lg">Recent Tasks</h3>
            <span className="text-sm text-gray-400">Top 5</span>
          </div>

          <div className="space-y-3">
            {tasks
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) // ✅ newest first
              .slice(0, 5)
              .map((t) => (
                <div
                  key={t._id}
                  className="flex justify-between items-center p-4 rounded-xl border hover:shadow-sm transition"
                >
                  {/* LEFT */}
                  <div>
                    <p className="font-semibold text-gray-800">
                      {t.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {t.student?.name || "No student"}
                    </p>
                  </div>

                  {/* RIGHT */}
                  <div className="flex items-center gap-3">

                    {/* STATUS BADGE */}
                    <span
                      className={`flex items-center gap-1 text-xs px-3 py-1 rounded-full font-semibold ${
                        t.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {t.status === "completed" ? "✔ Done" : "⏳ Pending"}
                    </span>

                  </div>
                </div>
              ))}
          </div>
        </div>

      </div>

    </div>
  );
}