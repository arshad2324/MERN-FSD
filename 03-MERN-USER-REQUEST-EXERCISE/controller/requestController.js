const mongoose = require("mongoose");
const Request = require("../model/requestSchema");
const asyncHandler = require("../middleware/asyncHandler");
const {
  createRequest, findMyRequests, findAllRequests, findRequestById
} = require("../service/requestServices");

const invalidId = (res) => res.status(400).json({ success: false, message: "Invalid request id" });
const notFound = (res) => res.status(404).json({ success: false, message: "Request not found" });
const locked = (res, status) => res.status(409).json({
  success: false,
  message: `Request is already ${status} and cannot be changed`
});
const populatedFields = [
  { path: "user", select: "name email role" },
  { path: "reviewedBy", select: "name email" }
];

const create = asyncHandler(async (req, res) => {
  const { loanType, amount, tenureMonths, purpose } = req.body;
  const doc = await createRequest({
    user: req.user._id,
    loanType, amount, tenureMonths, purpose
  });
  res.status(201).json({ success: true, message: "Request created successfully", data: doc });
});

const getMine = asyncHandler(async (req, res) => {
  const data = await findMyRequests(req.user._id);
  res.status(200).json({ success: true, message: "Requests fetched successfully", count: data.length, data });
});

const getAll = asyncHandler(async (req, res) => {
  const data = await findAllRequests();
  res.status(200).json({ success: true, message: "Requests fetched successfully", count: data.length, data });
});

const getOne = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return invalidId(res);
  const doc = await findRequestById(req.params.id);
  if (!doc) return notFound(res);

  if (req.user.role !== "ADMIN" && !doc.user?._id.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: "Access denied: you can only access your own requests"
    });
  }
  res.status(200).json({ success: true, message: "Request fetched successfully", data: doc });
});

const update = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return invalidId(res);
  const allowed = ["loanType", "amount", "tenureMonths", "purpose"];
  const keys = Object.keys(req.body || {});
  if (keys.some((key) => !allowed.includes(key))) {
    return res.status(400).json({
      success: false,
      message: "Only loanType, amount, tenureMonths and purpose can be edited"
    });
  }
  if (keys.length === 0) {
    return res.status(400).json({ success: false, message: "No fields provided to update" });
  }

  const doc = await Request.findById(req.params.id);
  if (!doc) return notFound(res);
  if (!doc.user.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: "Access denied: only the owner can edit or cancel this request"
    });
  }
  if (doc.status !== "PENDING") return locked(res, doc.status);

  for (const key of keys) doc[key] = req.body[key];
  await doc.save();
  res.status(200).json({ success: true, message: "Request updated successfully", data: doc });
});

const cancel = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return invalidId(res);
  const doc = await Request.findById(req.params.id);
  if (!doc) return notFound(res);
  if (!doc.user.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: "Access denied: only the owner can edit or cancel this request"
    });
  }
  if (doc.status !== "PENDING") return locked(res, doc.status);

  doc.status = "CANCELLED";
  await doc.save();
  res.status(200).json({ success: true, message: "Request cancelled successfully", data: doc });
});

const decide = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return invalidId(res);
  const { status, remarks = "" } = req.body;
  if (!["APPROVED", "REJECTED"].includes(status)) {
    return res.status(400).json({ success: false, message: "Status must be APPROVED or REJECTED" });
  }
  if (status === "REJECTED" && !String(remarks).trim()) {
    return res.status(400).json({ success: false, message: "Remarks are required when rejecting a request" });
  }
  if (String(remarks).length > 300) {
    return res.status(400).json({ success: false, message: "Remarks cannot exceed 300 characters" });
  }

  const doc = await Request.findById(req.params.id);
  if (!doc) return notFound(res);
  if (doc.status !== "PENDING") return locked(res, doc.status);

  doc.status = status;
  doc.remarks = String(remarks).trim();
  doc.reviewedBy = req.user._id;
  doc.reviewedAt = new Date();
  await doc.save();

  const message = status === "APPROVED" ? "Request approved successfully" : "Request rejected successfully";
  res.status(200).json({ success: true, message, data: doc });
});

module.exports = { create, getMine, getAll, getOne, update, cancel, decide };
