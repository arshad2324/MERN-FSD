const User = require("../model/userSchema");
const Request = require("../model/requestSchema");

const getUsers = () => User.find().select("-password").sort({ createdAt: -1 });
const getUserById = (id) => User.findById(id).select("-password");
const getRequestsForUser = (id) => Request.find({ user: id }).sort({ createdAt: -1 });

const deleteUserAndRequests = async (id) => {
  const result = await Request.deleteMany({ user: id });
  await User.findByIdAndDelete(id);
  return result.deletedCount;
};

module.exports = { getUsers, getUserById, getRequestsForUser, deleteUserAndRequests };
