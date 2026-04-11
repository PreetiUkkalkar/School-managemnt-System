import axios from "axios";

const API = axios.create({
  baseURL: "https://school-backend-qtla.onrender.com/api",
});

// ➕ Create Task
export const createTask = (data) => API.post("/tasks", data);

// 📋 Get All Tasks
export const getTasks = () => API.get("/tasks");

export const getTasksByStudent = (studentId) =>
  API.get(`/tasks/student/${studentId}`);
// 🔍 Get One Task
export const getTaskById = (id) => API.get(`/tasks/${id}`);

// ✏️ Update Task
export const updateTask = (id, data) =>
  API.put(`/tasks/${id}`, data);

// ❌ Delete Task
export const deleteTask = (id) =>
  API.delete(`/tasks/${id}`);

// 📋 Get Tasks By Student
