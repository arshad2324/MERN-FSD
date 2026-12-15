
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../model/userSchema");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL.toLowerCase().trim();

    let admin = await User.findOne({ email }).select("+password");

    if (admin) {
      admin.password = process.env.ADMIN_PASSWORD;
      admin.role = "ADMIN";
      await admin.save();

      console.log("ADMIN password updated successfully!");
    } else {
      admin = await User.create({
        name: process.env.ADMIN_NAME || "Bank Admin",
        email,
        password: process.env.ADMIN_PASSWORD,
        age: Number(process.env.ADMIN_AGE || 30),
        role: "ADMIN"
      });

      console.log("ADMIN created successfully:", admin.email);
    }
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
