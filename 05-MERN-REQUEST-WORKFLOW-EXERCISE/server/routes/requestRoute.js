
const express = require("express");

const {
  create,
  getMine,
  getAll,
  getOne,
  update,
  submit,
  remove,
  cancel,
  updateStatus
} = require("../controller/requestController");

const {
  authMiddleware,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

// USER: Create a loan request draft
router.post("/", authMiddleware, authorizeRoles("USER"), create);

// USER: Get own requests
router.get("/my", authMiddleware, authorizeRoles("USER"), getMine);

// ADMIN: Get all submitted requests
router.get("/", authMiddleware, authorizeRoles("ADMIN"), getAll);

// USER: Submit a draft
router.patch("/:id/submit", authMiddleware, authorizeRoles("USER"), submit);

// USER: Cancel a pending request
router.patch("/:id/cancel", authMiddleware, authorizeRoles("USER"), cancel);

// ADMIN: Approve or reject a pending request
router.patch("/:id/status", authMiddleware, authorizeRoles("ADMIN"), updateStatus);

// USER: Update a draft
router.patch("/:id", authMiddleware, authorizeRoles("USER"), update);

// USER: Soft-delete a draft
router.delete("/:id", authMiddleware, authorizeRoles("USER"), remove);

// USER or ADMIN: Get one request
router.get("/:id", authMiddleware, getOne);

module.exports = router;
