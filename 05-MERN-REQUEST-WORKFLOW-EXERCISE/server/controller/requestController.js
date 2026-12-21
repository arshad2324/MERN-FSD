
const mongoose = require("mongoose");

const {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  updateDraftRequest,
  submitRequest,
  deleteDraftRequest,
  cancelRequest,
  reviewRequest
} = require("../service/requestServices");

const fail = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message
  });
};

const create = async (req, res, next) => {
  try {
    const request = await createRequest(req.user._id, req.body);

    res.status(201).json({
      success: true,
      message: "Request created successfully",
      request
    });
  } catch (error) {
    next(error);
  }
};

const getMine = async (req, res, next) => {
  try {
    const requests = await getMyRequests(req.user._id);

    res.status(200).json({
      success: true,
      requests
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const requests = await getAllRequests();

    res.status(200).json({
      success: true,
      requests
    });
  } catch (error) {
    next(error);
  }
};

const getOne = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return fail(res, 404, "Request not found");
    }

    const request = await getRequestById(id);

    if (!request) {
      return fail(res, 404, "Request not found");
    }

    if (
      req.user.role !== "ADMIN" &&
      request.user._id.toString() !== req.user._id.toString()
    ) {
      return fail(res, 403, "Access forbidden");
    }

    if (req.user.role === "ADMIN" && request.status === "DRAFT") {
      return fail(res, 404, "Request not found");
    }

    res.status(200).json({
      success: true,
      request
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const allowedFields = [
      "loanType",
      "amount",
      "tenureMonths",
      "purpose"
    ];

    const body = req.body || {};
    const keys = Object.keys(body);

    if (keys.length === 0 || keys.some(key => !allowedFields.includes(key))) {
      return fail(res, 400, "Invalid request fields");
    }

    const existing = await getRequestById(req.params.id);

    if (!existing) {
      return fail(res, 404, "Request not found");
    }

    if (existing.user._id.toString() !== req.user._id.toString()) {
      return fail(res, 403, "Access forbidden");
    }

    if (existing.status !== "DRAFT") {
      return fail(res, 409, "Only draft requests can be updated");
    }

    const request = await updateDraftRequest(
      req.params.id,
      req.user._id,
      body
    );

    res.status(200).json({
      success: true,
      message: "Request updated successfully",
      request
    });
  } catch (error) {
    next(error);
  }
};

const submit = async (req, res, next) => {
  try {
    const existing = await getRequestById(req.params.id);

    if (!existing) {
      return fail(res, 404, "Request not found");
    }

    if (existing.user._id.toString() !== req.user._id.toString()) {
      return fail(res, 403, "Access forbidden");
    }

    if (existing.status !== "DRAFT") {
      return fail(res, 409, "Only draft requests can be submitted");
    }

    const request = await submitRequest(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      message: "Request submitted successfully",
      request
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const existing = await getRequestById(req.params.id);

    if (!existing) {
      return fail(res, 404, "Request not found");
    }

    if (existing.user._id.toString() !== req.user._id.toString()) {
      return fail(res, 403, "Access forbidden");
    }

    if (existing.status !== "DRAFT") {
      return fail(res, 409, "Only draft requests can be deleted");
    }

    await deleteDraftRequest(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      message: "Request deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

const cancel = async (req, res, next) => {
  try {
    const existing = await getRequestById(req.params.id);

    if (!existing) {
      return fail(res, 404, "Request not found");
    }

    if (existing.user._id.toString() !== req.user._id.toString()) {
      return fail(res, 403, "Access forbidden");
    }

    if (existing.status !== "PENDING") {
      return fail(res, 409, "Only pending requests can be cancelled");
    }

    const request = await cancelRequest(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      message: "Request cancelled successfully",
      request
    });
  } catch (error) {
    next(error);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const { status, remarks } = req.body || {};

    if (!["APPROVED", "REJECTED"].includes(status)) {
      return fail(res, 400, "Invalid request status");
    }

    if (status === "REJECTED" && !remarks?.trim()) {
      return fail(res, 400, "Remarks are required when rejecting a request");
    }

    const existing = await getRequestById(req.params.id);

    if (!existing || existing.status === "DRAFT") {
      return fail(res, 404, "Request not found");
    }

    if (existing.status !== "PENDING") {
      return fail(res, 409, "Only pending requests can be reviewed");
    }

    const request = await reviewRequest(
      req.params.id,
      req.user._id,
      status,
      remarks
    );

    res.status(200).json({
      success: true,
      message: `Request ${status.toLowerCase()} successfully`,
      request
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  create,
  getMine,
  getAll,
  getOne,
  update,
  submit,
  remove,
  cancel,
  updateStatus
};
