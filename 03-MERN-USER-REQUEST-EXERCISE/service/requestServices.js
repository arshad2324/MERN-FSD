const Request = require("../model/requestSchema");

const safePopulate = [
  { path: "user", select: "name email role" },
  { path: "reviewedBy", select: "name email" }
];

const createRequest = (data) => Request.create(data);
const findMyRequests = (userId) => Request.find({ user: userId }).sort({ createdAt: -1 });
const findAllRequests = () => Request.find().populate(safePopulate).sort({ createdAt: -1 });
const findRequestById = (id) => Request.findById(id).populate(safePopulate);

module.exports = { createRequest, findMyRequests, findAllRequests, findRequestById };
