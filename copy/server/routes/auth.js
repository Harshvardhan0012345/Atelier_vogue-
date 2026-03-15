import { Router } from "express";
import bcrypt from "bcryptjs";
import {
  createUser,
  findUserByEmail,
  getPublicUser,
} from "../data/store.js";
import { generateToken, requireAuth } from "../middleware/auth.js";

const router = Router();

// Register
router.post("/signup", (req, res) => {
  const { fullName, email, phone, password } = req.body;

  if (!fullName || !email || !phone || !password) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const user = createUser({ fullName, email, phone, password });
    const token = generateToken(user);
    return res.status(201).json({ user: getPublicUser(user), token });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const valid = bcrypt.compareSync(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = generateToken(user);
  return res.json({ user: getPublicUser(user), token });
});

// Current user
router.get("/me", requireAuth, (req, res) => {
  return res.json({ user: req.user });
});

export default router;

