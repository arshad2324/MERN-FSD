
const express = require("express");

const {
  register,
  login,
  logout,
  me
} = require("../controller/authController");

const { authMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

// Register a new user
router.post("/register", register);

// Login
router.post("/login", login);

// Logout
router.post("/logout", logout);

// Get logged-in user
router.get("/me", authMiddleware, me);

module.exports = router;
