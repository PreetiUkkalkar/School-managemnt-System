import express from "express";
import { createAdmin, login, register } from "../controller/authController.js";


const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.post("/create-admin", createAdmin);

export default router;