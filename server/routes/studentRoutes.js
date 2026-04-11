import express from "express";
import { createStudent, deleteStudent, getStudentByEmail, getStudentById, getStudents, updateStudent } from "../controller/studentController.js";



const router = express.Router();

router.post("/", createStudent);
router.get("/", getStudents);
router.get("/email/:email", getStudentByEmail);
router.get("/:id", getStudentById);

router.put("/:id", updateStudent
);
router.delete("/:id", deleteStudent);
router.put("/:id", updateStudent);


export default router;