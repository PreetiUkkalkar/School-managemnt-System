import { useState, useEffect } from "react";
import { deleteStudent } from "../api/studentApi";
import { getTasks } from "../api/taskApi";
import { TrashIcon, PencilIcon } from "@heroicons/react/24/outline";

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

export default function StudentList({ students, onDelete, onEdit }) {

  const [tasks, setTasks] = useState([]);
  const [activeStudentId, setActiveStudentId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      await deleteStudent(id);
      onDelete();
    } catch (err) {
      console.error(err);
    }
  };

  const COLORS = ["#3b82f6", "#22c55e", "#ef4444"]; // blue, green, red

  const getStudentProgress = (studentId) => {
    const studentTasks = tasks.filter(
      (t) => t.student?._id === studentId
    );

    const total = studentTasks.length;
    const completed = studentTasks.filter(t => t.status === "completed").length;
    const pending = studentTasks.filter(t => t.status === "pending").length;

    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    return {
      barData: [
        { name: "Total", value: total },
        { name: "Completed", value: completed },
        { name: "Pending", value: pending },
      ],
      lineData: [
        { name: "Progress", percentage },
      ],
      percentage,
    };
  };

  if (students.length === 0) {
    return <p className="text-center py-10 text-gray-500">No students found</p>;
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <table className="w-full text-sm">
        
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left">Name</th>
            <th className="px-6 py-3 text-left">Class</th>
            <th className="px-6 py-3 text-left">Email</th>
            <th className="px-6 py-3 text-left">Phone</th>
            <th className="px-6 py-3 text-left">Gender</th>
            <th className="px-6 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => {
            const progress = getStudentProgress(student._id);

            return (
              <>
                <tr key={student._id} className="border-t hover:bg-gray-50">
                  
                  <td className="px-6 py-4 font-medium">{student.name}</td>
                  <td className="px-6 py-4">{student.class}</td>
                  <td className="px-6 py-4">{student.email}</td>
                  <td className="px-6 py-4">{student.phone}</td>
                  <td className="px-6 py-4">{student.gender}</td>

                  <td className="px-6 py-4 text-right space-x-2">
                    
                    <button
                      onClick={() => onEdit(student)}
                      className="p-2 hover:bg-blue-100 rounded"
                    >
                      <PencilIcon className="w-5 h-5 text-blue-500" />
                    </button>

                    <button
                      onClick={() => handleDelete(student._id)}
                      className="p-2 hover:bg-red-100 rounded"
                    >
                      <TrashIcon className="w-5 h-5 text-red-500" />
                    </button>

                    <button
                      onClick={() =>
                        setActiveStudentId(
                          activeStudentId === student._id ? null : student._id
                        )
                      }
                      className="px-3 py-1 bg-black text-white rounded text-xs"
                    >
                      Progress
                    </button>

                  </td>
                </tr>

                {activeStudentId === student._id && (
                  <tr>
                    <td colSpan="6" className="p-6 bg-gray-50">

                      <div className="flex gap-6">

                        {/* 🔵 COLORFUL BAR CHART */}
                        <div style={{ width: "50%", height: 250 }}>
                          <h4 className="text-sm font-semibold mb-2">Task Overview</h4>

                          <ResponsiveContainer>
                            <BarChart data={progress.barData}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="name" />
                              <YAxis />
                              <Tooltip />
                              <Legend />

                              <Bar dataKey="value" radius={[8,8,0,0]}>
                                {progress.barData.map((entry, index) => (
                                  <Cell key={index} fill={COLORS[index]} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        </div>

                        {/* 🟢 LINE CHART */}
                        <div style={{ width: "50%", height: 250 }}>
                          <h4 className="text-sm font-semibold mb-2">
                            Completion % ({progress.percentage}%)
                          </h4>

                          <ResponsiveContainer>
                            <LineChart data={progress.lineData}>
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

                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}