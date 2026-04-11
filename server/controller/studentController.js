import Student from "../models/Student.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

// ➕ Create Student
export const createStudent = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { name, class: studentClass, email, phone, gender, password } = req.body;

    if (!name || !studentClass || !email || !phone || !gender || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ check duplicate in Student
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // ✅ check duplicate in User
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 🔐 hash password
    const hashed = await bcrypt.hash(password, 10);

    // ✅ create student
    const student = await Student.create({
      name,
      class: studentClass,
      email,
      phone,
      gender,
      password: hashed,
    });

    // ✅ create login account
    await User.create({
      name,
      email,
      password: hashed,
      role: "student",
    });

    student.password = undefined;

    res.status(201).json(student);

  } catch (error) {
    console.error("CREATE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// 📋 Get All Students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔍 Get One Student
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ Delete Student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (student) {
      // also delete from User
      await User.findOneAndDelete({ email: student.email });
    }

    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ Update Student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔍 Get Student By Email
export const getStudentByEmail = async (req, res) => {
  try {
    const student = await Student.findOne({
      email: req.params.email,
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};