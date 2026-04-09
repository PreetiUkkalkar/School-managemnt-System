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

      // SAVE TOKEN
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      // REDIRECT BASED ON ROLE
      if (res.data.user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/student-dashboard");
      }

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 flex justify-center">
      <div className="bg-white shadow rounded w-full max-w-md p-8">

        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        {/* ROLE SWITCH */}
        <div className="flex mb-6">
          <button
            onClick={() => setRole("student")}
            className={`w-1/2 p-2 ${
              role === "student" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            Student
          </button>

          <button
            onClick={() => setRole("admin")}
            className={`w-1/2 p-2 ${
              role === "admin" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            Admin
          </button>
        </div>

        <input
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Login as {role}
        </button>

      </div>
    </div>
  );
}