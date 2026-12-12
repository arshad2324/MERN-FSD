const express = require("express");

const router = express.Router();

const {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
} = require("../controller/userController");

// Add User
router.post("/addUser", addUser);

// Get All Users
router.get("/getAllUsers", getAllUsers);

// Get Single User
router.get("/getAUser/:id", getAUser);

// Update User
router.put("/updateUser/:id", updateUser);

// Delete User
router.delete("/deleteUser/:id", deleteUser);

module.exports = router;