import { updateTask, deleteTask } from "../api/taskApi";

export default function TaskList({ tasks, refreshTasks, onEdit }) {

  const markComplete = async (id) => {
    await updateTask(id, { status: "completed" });
    refreshTasks(); // ✅ refresh
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete task?")) return;
    await deleteTask(id);
    refreshTasks(); // ✅ refresh
  };

  return (
    <table className="w-full">
      <thead>
        <tr>
          <th className="text-left p-3">Title</th>
          <th className="text-left p-3">Description</th>
          <th className="text-left p-3">Due Date</th>
          <th className="text-left p-3">Student</th>
          <th className="text-left p-3">Status</th>
          <th className="text-right p-3">Action</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map((task) => (
          <tr key={task._id} className="border-t">
            <td className="p-3">{task.title}</td>
            <td className="p-3">{task.description}</td>
            <td className="p-3">
              {task.dueDate
                ? new Date(task.dueDate).toLocaleDateString()
                : "-"}
            </td>
            <td className="p-3">{task.student?.name}</td>
            <td className="p-3">{task.status}</td>

            <td className="p-3 text-right">
              <button
                onClick={() => onEdit(task)}
                className="px-3 py-1 mr-2 bg-blue-600 text-white rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(task._id)}
                className="px-3 py-1 mr-2 bg-red-600 text-white rounded"
              >
                Delete
              </button>

              {task.status === "pending" && (
                <button
                  onClick={() => markComplete(task._id)}
                  className="px-3 py-1 bg-black text-white rounded"
                >
                  Complete
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}