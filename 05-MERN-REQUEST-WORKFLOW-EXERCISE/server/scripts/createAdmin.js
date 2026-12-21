
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../model/userSchema");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required in .env");
    }

    const email = ADMIN_EMAIL.toLowerCase().trim();

    let admin = await User.findOne({ email });

    if (admin) {
      admin.name = ADMIN_NAME;
      admin.password = ADMIN_PASSWORD;
      admin.age = 18;
      admin.role = "ADMIN";

      await admin.save();

      console.log("ADMIN account updated successfully");
    } else {
      await User.create({
        name: ADMIN_NAME,
        email,
        password: ADMIN_PASSWORD,
        age: 18,
        role: "ADMIN"
      });

      console.log("ADMIN account created successfully");
    }
  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
