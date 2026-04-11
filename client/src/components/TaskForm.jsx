import { useEffect, useState } from "react";
import { createTask, updateTask } from "../api/taskApi";
import { getStudents } from "../api/studentApi";

export default function TaskForm({ onSuccess, editingTask, clearEdit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [student, setStudent] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setDescription(editingTask.description || "");
      setDueDate(editingTask.dueDate?.split("T")[0] || "");
      setStudent(editingTask.student?._id || "");
    }
  }, [editingTask]);

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingTask) {
        await updateTask(editingTask._id, {
          title,
          description,
          dueDate,
          student,
        });
      } else {
        await createTask({
          title,
          description,
          dueDate,
          student,
        });
      }

      onSuccess?.();
      clearEdit?.();

      setTitle("");
      setDescription("");
      setDueDate("");
      setStudent("");

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>

      {/* TITLE */}
      <input
        className="border p-3 rounded"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      {/* DUE DATE */}
      <input
        type="date"
        className="border p-3 rounded"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        required
      />

      {/* DESCRIPTION */}
      <textarea
        className="border p-3 rounded md:col-span-2"
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      {/* STUDENT */}
      <select
        className="border p-3 rounded"
        value={student}
        onChange={(e) => setStudent(e.target.value)}
        required
      >
        <option value="">Select Student</option>
        {students.map((s) => (
          <option key={s._id} value={s._id}>
            {s.name}
          </option>
        ))}
      </select>

      {/* BUTTONS */}
      <div className="md:col-span-2 flex justify-end gap-2">
        <button className="bg-black text-white px-6 py-2 rounded">
          {loading
            ? "Saving..."
            : editingTask
            ? "Update Task"
            : "Assign Task"}
        </button>

        {editingTask && (
          <button
            type="button"
            onClick={clearEdit}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>

    </form>
  );
}