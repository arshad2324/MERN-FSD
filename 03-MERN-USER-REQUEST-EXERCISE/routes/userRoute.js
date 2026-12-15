const express = require("express");
const {
  getAllUsers, getOneUser, getUserRequests, deleteOneUser
} = require("../controller/userController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, authorizeRoles("ADMIN"));
router.get("/", getAllUsers);
router.get("/:id/requests", getUserRequests);
router.get("/:id", getOneUser);
router.delete("/:id", deleteOneUser);

module.exports = router;
