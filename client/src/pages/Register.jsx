import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleRegister = () => {
    console.log(form);
    // connect backend later
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 flex justify-center">
      <div className="bg-white shadow-lg rounded w-full max-w-md p-8">

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Student Registration
        </h2>

        {/* FORM */}
        <input
          placeholder="Full Name"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          onClick={handleRegister}
          className="w-full bg-green-500 text-white p-2 rounded"
        >
          Register
        </button>

        <p className="text-center mt-4 text-sm text-gray-500">
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}