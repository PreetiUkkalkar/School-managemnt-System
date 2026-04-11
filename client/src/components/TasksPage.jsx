import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { getTasks } from "../api/taskApi";

export default function TasksPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [tasks, setTasks] = useState([]); // ✅ MOVE HERE

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks(); // ✅ initial load
  }, []);

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
          <p className="text-gray-500 mt-1">
            Assign and track student tasks
          </p>
        </div>

        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingTask(null);
          }}
          className="px-6 py-2.5 rounded-xl bg-black text-white"
        >
          {showForm ? "Close" : "Assign Task"}
        </button>
      </div>

      {/* FORM */}
      {(showForm || editingTask) && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-semibold mb-4">
            {editingTask ? "Edit Task" : "Assign New Task"}
          </h2>

          <TaskForm
            editingTask={editingTask}
            clearEdit={() => setEditingTask(null)}
            onSuccess={() => {
              fetchTasks(); // ✅ THIS FIXES YOUR ISSUE
              setShowForm(false);
              setEditingTask(null);
            }}
          />
        </div>
      )}

      {/* LIST */}
      <div className="bg-white rounded-2xl shadow-lg">
        <div className="p-6">
          <TaskList
            tasks={tasks}              // ✅ PASS DATA
            refreshTasks={fetchTasks}  // ✅ PASS REFRESH
            onEdit={(task) => {
              setEditingTask(task);
              setShowForm(true);
            }}
          />
        </div>
      </div>

    </div>
  );
}