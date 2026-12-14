const User = require("../model/userSchema");

const getAllUsers = () => User.find().select("-password").sort({ createdAt: -1 });
const getUserById = (id) => User.findById(id).select("-password");
const updateUser = (id, updates) => {
  const allowed = {};
  ["name", "email", "age"].forEach((key) => {
    if (updates[key] !== undefined) allowed[key] = updates[key];
  });
  return User.findByIdAndUpdate(id, allowed, { new: true, runValidators: true }).select("-password");
};
const deleteUser = (id) => User.findByIdAndDelete(id);

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };
