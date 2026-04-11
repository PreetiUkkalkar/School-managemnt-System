import express from "express";
import { createAdmin, getProfile, login, register } from "../controller/authController.js";
import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.post("/create-admin", createAdmin);
router.get("/me", protect, getProfile);

export default router;