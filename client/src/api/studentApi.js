import axios from "axios";

const API = axios.create({
  baseURL: "https://school-backend-qtla.onrender.com/api",
});

// ➕ Add Student
export const addStudent = (data) => API.post("/students", data);

// 📋 Get All Students
export const getStudents = () => API.get("/students");

// 🔍 Get One Student
export const getStudentById = (id) => API.get(`/students/${id}`);

// ✏️ Update Student
export const updateStudent = (id, data) =>
  API.put(`/students/${id}`, data);

// ❌ Delete Student
export const deleteStudent = (id) =>
  API.delete(`/students/${id}`);

// 🔐 Student Login
export const loginStudent = (data) =>
  API.post("/students/login", data); 