import express from "express";
import { auth } from "../middlewares/auth.middleware.ts";
import { signUp, login, logOut, resetPasswordToken, resetPassword } from "../controllers/auth.controller.ts";

const router = express.Router();

// --- Public Routes ---
router.post('/signup', signUp);

router.post('/login', login);

router.post('/reset-password/token', resetPasswordToken);

router.post('/reset-password', resetPassword);

// --- Private Routes ---
router.post('/logout', auth, logOut);

export default router;