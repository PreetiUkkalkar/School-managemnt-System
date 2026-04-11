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
        
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Total Students</p>
          <h2 className="text-3xl font-bold mt-2">{students.length}</h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Total Tasks</p>
          <h2 className="text-3xl font-bold mt-2">{tasks.length}</h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Completed</p>
          <h2 className="text-3xl font-bold mt-2 text-green-600">
            {completedTasks.length}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Pending</p>
          <h2 className="text-3xl font-bold mt-2 text-red-500">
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
            {students.slice(0, 5).map((s) => (
              <div
                key={s._id}
                className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50"
              >
                <div>
                  <p className="font-medium">{s.name}</p>
                  <p className="text-sm text-gray-500">
                    Class {s.class}
                  </p>
                </div>

                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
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
            {tasks.slice(0, 5).map((t) => (
              <div
                key={t._id}
                className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50"
              >
                <div>
                  <p className="font-medium">{t.title}</p>
                  <p className="text-sm text-gray-500">
                    {t.student?.name || "No student"}
                  </p>
                </div>

                <span
                  className={`text-xs px-2 py-1 rounded ${
                    t.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}