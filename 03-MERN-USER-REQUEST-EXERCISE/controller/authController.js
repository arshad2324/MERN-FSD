const asyncHandler = require("../middleware/asyncHandler");
const { createUser, findUserByEmailWithPassword } = require("../service/authServices");
const generateToken = require("../utils/generateToken");

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 24 * 60 * 60 * 1000
});

const register = asyncHandler(async (req, res) => {
  const { name, email, password, age } = req.body;

  if (!name || !email || !password || age === undefined) {
    return res.status(400).json({ success: false, message: "Please provide name, email, password and age" });
  }
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    return res.status(400).json({
      success: false,
      message: "Password must be 8+ characters and include uppercase, lowercase and special character"
    });
  }

  const existing = await findUserByEmailWithPassword(email);
  if (existing) return res.status(409).json({ success: false, message: "Email already exists" });

  const user = await createUser({ name, email, password, age });
  const token = generateToken(user._id);
  res.cookie("token", token, cookieOptions());

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: { _id: user._id, name: user.name, email: user.email, age: user.age, role: user.role }
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Please provide email and password" });
  }

  const user = await findUserByEmailWithPassword(email);
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  const token = generateToken(user._id);
  res.cookie("token", token, cookieOptions());

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: { _id: user._id, name: user.name, email: user.email, age: user.age, role: user.role }
  });
});

const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
  });
  res.status(200).json({ success: true, message: "Logout successful" });
};

const me = asyncHandler(async (req, res) => {
  const { _id, name, email, age, role } = req.user;
  res.status(200).json({
    success: true,
    message: "User fetched successfully",
    data: { _id, name, email, age, role }
  });
});

module.exports = { register, login, logout, me };
