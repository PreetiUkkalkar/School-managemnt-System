import { useState } from "react";
import { loginUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ email: "", password: "" });

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginUser({ ...form, role });

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("user", JSON.stringify(user));

      // 🔥 navigate triggers navbar update automatically
      if (user.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/studentdashboard");
      }

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-gray-900 to-gray-700 text-white items-center justify-center">
        <div className="text-center px-10">
          <h1 className="text-4xl font-bold mb-4">EduManage</h1>
          <p className="text-gray-300">
            Smart School Management System for the future 🚀
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-100 px-6">
        <div className="w-full max-w-md bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold text-center mb-6">
            Welcome Back
          </h2>

          <div className="flex mb-6 bg-gray-200 rounded-full p-1">
            <button
              onClick={() => setRole("student")}
              className={`w-1/2 py-2 rounded-full ${
                role === "student" ? "bg-black text-white" : "text-gray-600"
              }`}
            >
              Student
            </button>

            <button
              onClick={() => setRole("admin")}
              className={`w-1/2 py-2 rounded-full ${
                role === "admin" ? "bg-black text-white" : "text-gray-600"
              }`}
            >
              Admin
            </button>
          </div>

          <input
            placeholder="Email"
            className="w-full border p-3 mb-3 rounded-lg"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 mb-5 rounded-lg"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button
            onClick={handleLogin}
            className="w-full bg-black text-white p-3 rounded-lg"
          >
            Login as {role}
          </button>

        </div>
      </div>
    </div>
  );
}