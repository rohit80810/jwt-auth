import express from "express";
import { register, login, refreshToken, logout } from "./controller.js";
import { auth } from "./auth-middleware.js";
import loginLimiter from "./rateLimit.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", loginLimiter, login);
router.get("/refresh", refreshToken);
router.post("/logout", logout);

// protected example route
router.get("/me", auth, (req, res) => {
  res.json({ message: "Protected route", userId: req.user });
});

export default router;