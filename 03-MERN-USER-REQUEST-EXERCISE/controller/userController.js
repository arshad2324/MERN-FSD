const mongoose = require("mongoose");
const asyncHandler = require("../middleware/asyncHandler");
const {
  getUsers, getUserById, getRequestsForUser, deleteUserAndRequests
} = require("../service/userServices");

const getAllUsers = asyncHandler(async (req, res) => {
  const data = await getUsers();
  res.status(200).json({ success: true, message: "Users fetched successfully", count: data.length, data });
});

const getOneUser = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid user id" });
  }
  const data = await getUserById(req.params.id);
  if (!data) return res.status(404).json({ success: false, message: "User not found" });
  res.status(200).json({ success: true, message: "User fetched successfully", data });
});

const getUserRequests = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid user id" });
  }
  const user = await getUserById(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  const data = await getRequestsForUser(req.params.id);
  res.status(200).json({ success: true, message: "Requests fetched successfully", count: data.length, data });
});

const deleteOneUser = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid user id" });
  }
  const user = await getUserById(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  if (user.role === "ADMIN") {
    return res.status(403).json({ success: false, message: "ADMIN account cannot be deleted" });
  }
  const deletedRequests = await deleteUserAndRequests(req.params.id);
  res.status(200).json({
    success: true,
    message: "User and their requests deleted successfully",
    deletedRequests
  });
});

module.exports = { getAllUsers, getOneUser, getUserRequests, deleteOneUser };
