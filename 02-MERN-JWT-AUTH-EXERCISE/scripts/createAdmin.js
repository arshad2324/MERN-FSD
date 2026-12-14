require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../model/userSchema");
const connectDB = require("../config/db");

const createAdmin = async () => {
  try {
    await connectDB();
    const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
    const existing = await User.findOne({ email });
    if (existing) {
      console.log(`An account with ${email} already exists. No admin was created.`);
      return;
    }
    if (!process.env.ADMIN_PASSWORD) throw new Error("Set ADMIN_PASSWORD in .env before creating an admin.");
    const admin = await User.create({
      name: process.env.ADMIN_NAME || "Admin",
      email,
      age: Number(process.env.ADMIN_AGE || 22),
      password: process.env.ADMIN_PASSWORD,
      role: "ADMIN"
    });
    console.log(`Admin created successfully: ${admin.email}`);
  } catch (error) {
    console.error(`Admin creation failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
