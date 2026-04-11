import axios from "axios";

const API = axios.create({
  baseURL: "https://school-backend-qtla.onrender.com/api/auth",
});

// 🔐 Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// REGISTER
export const registerUser = (data) => API.post("/register", data);

// LOGIN
export const loginUser = (data) => API.post("/login", data);

// 👤 GET PROFILE
export const getProfile = () => API.get("/me");