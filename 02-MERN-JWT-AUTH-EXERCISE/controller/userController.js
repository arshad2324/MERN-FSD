const userServices = require("../service/userServices");

const getAllUsers = async (req, res, next) => {
  try {
    const users = await userServices.getAllUsers();
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (error) { next(error); }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userServices.getUserById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    if (error.name === "CastError") return res.status(400).json({ success: false, message: "Invalid user id" });
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const user = await userServices.updateUser(req.params.id, req.body);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, message: "User updated successfully", data: user });
  } catch (error) {
    if (error.name === "CastError") return res.status(400).json({ success: false, message: "Invalid user id" });
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await userServices.deleteUser(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    if (error.name === "CastError") return res.status(400).json({ success: false, message: "Invalid user id" });
    next(error);
  }
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };
