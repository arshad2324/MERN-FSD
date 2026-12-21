
const Request = require("../model/requestSchema");

const createRequest = async (userId, data) => {
  return Request.create({
    user: userId,
    loanType: data.loanType,
    amount: data.amount,
    tenureMonths: data.tenureMonths,
    purpose: data.purpose
  });
};

const getMyRequests = async (userId) => {
  return Request.find({
    user: userId,
    isDeleted: false
  }).sort({ createdAt: -1 });
};

const getAllRequests = async () => {
  return Request.find({
    status: { $ne: "DRAFT" },
    isDeleted: false
  })
    .populate("user", "name email role")
    .populate("reviewedBy", "name email role")
    .sort({ createdAt: -1 });
};

const getRequestById = async (requestId) => {
  return Request.findOne({
    _id: requestId,
    isDeleted: false
  })
    .populate("user", "name email role")
    .populate("reviewedBy", "name email role");
};

const updateDraftRequest = async (requestId, userId, data) => {
  return Request.findOneAndUpdate(
    {
      _id: requestId,
      user: userId,
      status: "DRAFT",
      isDeleted: false
    },
    {
      $set: data
    },
    {
      new: true,
      runValidators: true
    }
  );
};

const submitRequest = async (requestId, userId) => {
  return Request.findOneAndUpdate(
    {
      _id: requestId,
      user: userId,
      status: "DRAFT",
      isDeleted: false
    },
    {
      $set: {
        status: "PENDING",
        submittedAt: new Date()
      }
    },
    { new: true }
  );
};

const deleteDraftRequest = async (requestId, userId) => {
  return Request.findOneAndUpdate(
    {
      _id: requestId,
      user: userId,
      status: "DRAFT",
      isDeleted: false
    },
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date()
      }
    },
    { new: true }
  );
};

const cancelRequest = async (requestId, userId) => {
  return Request.findOneAndUpdate(
    {
      _id: requestId,
      user: userId,
      status: "PENDING",
      isDeleted: false
    },
    {
      $set: {
        status: "CANCELLED"
      }
    },
    { new: true }
  );
};

const reviewRequest = async (requestId, adminId, status, remarks) => {
  return Request.findOneAndUpdate(
    {
      _id: requestId,
      status: "PENDING",
      isDeleted: false
    },
    {
      $set: {
        status,
        remarks: remarks || "",
        reviewedBy: adminId,
        reviewedAt: new Date()
      }
    },
    {
      new: true,
      runValidators: true
    }
  );
};

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  updateDraftRequest,
  submitRequest,
  deleteDraftRequest,
  cancelRequest,
  reviewRequest
};
