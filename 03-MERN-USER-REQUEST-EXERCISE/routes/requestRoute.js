const express = require("express");
const {
  create, getMine, getAll, getOne, update, cancel, decide
} = require("../controller/requestController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.post("/", authorizeRoles("USER"), create);
router.get("/my", authorizeRoles("USER"), getMine);
router.get("/", authorizeRoles("ADMIN"), getAll);
router.get("/:id", getOne);
router.patch("/:id", authorizeRoles("USER"), update);
router.patch("/:id/cancel", authorizeRoles("USER"), cancel);
router.patch("/:id/status", authorizeRoles("ADMIN"), decide);

module.exports = router;
