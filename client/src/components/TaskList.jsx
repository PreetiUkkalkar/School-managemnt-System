import { updateTask, deleteTask } from "../api/taskApi";

export default function TaskList({ tasks, refreshTasks, onEdit }) {

  const markComplete = async (id) => {
    await updateTask(id, { status: "completed" });
    refreshTasks();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete task?")) return;
    await deleteTask(id);
    refreshTasks();
  };

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-sm">

        {/* HEADER */}
        <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
          <tr>
            <th className="text-left p-3">Title</th>
            <th className="text-left p-3">Description</th>
            <th className="text-left p-3">Due Date</th>
            <th className="text-left p-3">Student</th>
            <th className="text-left p-3">Status</th>
            <th className="text-right p-3">Action</th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id} className="border-t hover:bg-gray-50">

              {/* TITLE */}
              <td className="p-3 font-medium text-gray-800">
                {task.title}
              </td>

              {/* DESCRIPTION */}
              <td className="p-3 text-gray-600">
                {task.description}
              </td>

              {/* DATE */}
              <td className="p-3 text-gray-500">
                {task.dueDate
                  ? new Date(task.dueDate).toLocaleDateString()
                  : "-"}
              </td>

              {/* STUDENT */}
              <td className="p-3 text-gray-700">
                {task.student?.name || "-"}
              </td>

              {/* STATUS */}
              <td className="p-3">
                <span
                  className={`text-xs ${
                    task.status === "completed"
                      ? "text-green-600 font-medium"
                      : "text-gray-500"
                  }`}
                >
                  {task.status}
                </span>
              </td>

              {/* ACTIONS */}
              <td className="p-3 text-right">
                <div className="flex flex-col items-end gap-1 text-sm">

                  <button
                    onClick={() => onEdit(task)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(task._id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>

                  {task.status === "pending" && (
                    <button
                      onClick={() => markComplete(task._id)}
                      className="text-green-600 hover:underline"
                    >
                      Complete
                    </button>
                  )}

                </div>
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}