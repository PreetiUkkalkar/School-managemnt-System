import express from "express";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTasksByStudent,
} from "../controller/taskController.js";

const router = express.Router();

console.log("✅ Task routes loaded");

router.get("/test", (req, res) => {
  res.send("Task route working");
});

// CRUD Routes
router.post("/", createTask);

router.get("/", getTasks);
router.get("/student/:studentId", getTasksByStudent);
router.get("/:id", getTaskById);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);


export default router;