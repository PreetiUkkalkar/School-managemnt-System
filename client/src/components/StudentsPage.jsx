import { useEffect, useState } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";
import { getStudents } from "../api/studentApi";

export default function StudentsPage() {
  const [showForm, setShowForm] = useState(false);
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null); // ✅ FIX

  const fetchStudents = async () => {
    try {
      const res = await getStudents();
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Students</h1>

        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingStudent(null); // reset edit
          }}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-xl"
        >
          {showForm ? "Close" : "Add Student"}
        </button>
      </div>

      {/* FORM */}
      {(showForm || editingStudent) && (
        <div className="mb-8">
          <StudentForm
            editingStudent={editingStudent} // ✅ PASS
            clearEdit={() => setEditingStudent(null)} // ✅ CLEAR
            onSuccess={() => {
              fetchStudents();
              setShowForm(false);
              setEditingStudent(null);
            }}
          />
        </div>
      )}

      {/* LIST */}
      <StudentList
        students={students}
        onDelete={fetchStudents}
        onEdit={(student) => {
          setEditingStudent(student); // ✅ SET EDIT
          setShowForm(true);          // ✅ SHOW FORM
        }}
      />
    </div>
  );
}