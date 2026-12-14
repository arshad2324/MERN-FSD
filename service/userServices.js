const mongoose = require("mongoose");
const User = require("../model/userSchema");

const createUser = async userData => {
  const user = await User.create(userData);
  return user;
};

const getAllUsers = async () => User.find().sort({ createdAt: -1 });

const getUserById = async id => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid user id");
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findById(id);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }
  return user;
};

const updateUser = async (id, updates) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid user id");
    error.statusCode = 400;
    throw error;
  }

  const allowedFields = ["name", "email", "password", "age", "role"];
  const keys = Object.keys(updates);
  if (keys.length === 0) {
    const error = new Error("Request body cannot be empty");
    error.statusCode = 400;
    throw error;
  }

  const invalidFields = keys.filter(key => !allowedFields.includes(key));
  if (invalidFields.length) {
    const error = new Error(`Unknown field(s): ${invalidFields.join(", ")}`);
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findById(id).select("+password");
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  for (const key of keys) user.set(key, updates[key]);
  await user.save(); // Runs validators and hashes a changed password.
  return user;
};

const deleteUser = async id => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid user id");
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findByIdAndDelete(id);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }
  return user;
};

module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser };
