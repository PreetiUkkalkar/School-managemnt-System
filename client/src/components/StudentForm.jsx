import { useState, useEffect } from "react";
import { addStudent, updateStudent } from "../api/studentApi";

export default function StudentForm({ onSuccess, editingStudent, clearEdit }) {
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ THIS IS THE MAIN FIX
  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name || "");
      setStudentClass(editingStudent.class || "");
      setEmail(editingStudent.email || "");
      setPhone(editingStudent.phone || "");
      setGender(editingStudent.gender || "");
      setPassword(""); // don't show password
    }
  }, [editingStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingStudent) {
        // ✏️ UPDATE
        await updateStudent(editingStudent._id, {
          name,
          class: studentClass,
          email,
          phone,
          gender,
        });
      } else {
        // ➕ ADD
        await addStudent({
          name,
          class: studentClass,
          email,
          phone,
          gender,
          password,
        });
      }

      onSuccess();

      // reset
      setName("");
      setStudentClass("");
      setEmail("");
      setPhone("");
      setGender("");
      setPassword("");
      clearEdit();

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md space-y-4">

      <h2 className="text-lg font-semibold">
        {editingStudent ? "Edit Student" : "Add Student"}
      </h2>

      <input
        className="w-full border p-3 rounded"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        className="w-full border p-3 rounded"
        placeholder="Class"
        value={studentClass}
        onChange={(e) => setStudentClass(e.target.value)}
        required
      />

      <input
        className="w-full border p-3 rounded"
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        className="w-full border p-3 rounded"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />

      <select
        className="w-full border p-3 rounded"
        value={gender}
        onChange={(e) => setGender(e.target.value)}
        required
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>

      {/* Only for Add */}
      {!editingStudent && (
        <input
          className="w-full border p-3 rounded"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      )}

      <button
        type="submit"
        className="bg-black text-white px-6 py-2 rounded"
        disabled={loading}
      >
        {loading ? "Saving..." : editingStudent ? "Update Student" : "Add Student"}
      </button>

    </form>
  );
}