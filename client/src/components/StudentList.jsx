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
} from "recharts";

export default function StudentList({ students, onDelete, onEdit }) {

  const [tasks, setTasks] = useState([]);
  const [activeStudentId, setActiveStudentId] = useState(null); // ✅ track open graph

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

  // ✅ GET GRAPH DATA FOR ONE STUDENT
  const getStudentProgress = (studentId) => {
    const studentTasks = tasks.filter(
      (t) => t.student?._id === studentId
    );

    return [
      {
        name: "Tasks",
        completed: studentTasks.filter(t => t.status === "completed").length,
        pending: studentTasks.filter(t => t.status === "pending").length,
      },
    ];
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
          {students.map((student) => (
            <>
              {/* MAIN ROW */}
              <tr key={student._id} className="border-t hover:bg-gray-50">
                
                <td className="px-6 py-4 font-medium">{student.name}</td>
                <td className="px-6 py-4">{student.class}</td>
                <td className="px-6 py-4">{student.email}</td>
                <td className="px-6 py-4">{student.phone}</td>
                <td className="px-6 py-4">{student.gender}</td>

                <td className="px-6 py-4 text-right space-x-2">
                  
                  {/* ✏️ EDIT */}
                  <button
                    onClick={() => onEdit(student)}
                    className="p-2 hover:bg-blue-100 rounded"
                  >
                    <PencilIcon className="w-5 h-5 text-blue-500" />
                  </button>

                  {/* ❌ DELETE */}
                  <button
                    onClick={() => handleDelete(student._id)}
                    className="p-2 hover:bg-red-100 rounded"
                  >
                    <TrashIcon className="w-5 h-5 text-red-500" />
                  </button>

                  {/* 📊 PROGRESS */}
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

              {/* 📊 GRAPH ROW */}
              {activeStudentId === student._id && (
                <tr>
                  <td colSpan="6" className="p-6 bg-gray-50">

                    <div style={{ width: "100%", height: 250 }}>
                      <ResponsiveContainer>
                        <BarChart data={getStudentProgress(student._id)}>
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />

                          <Bar dataKey="completed" />
                          <Bar dataKey="pending" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                  </td>
                </tr>
              )}

            </>
          ))}
        </tbody>

      </table>
    </div>
  );
}