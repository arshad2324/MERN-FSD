const User = require("../model/userSchema");

// Add User
const addUser = async (userData) => {
    return await User.create(userData);
};

// Get All Users
const getAllUsers = async () => {
    return await User.find();
};

// Get Single User
const getAUser = async (id) => {
    return await User.findById(id);
};

// Update User
const updateUser = async (id, userData) => {
    const user = await User.findById(id);

    if (!user) {
        return null;
    }

    const allowedFields = ["name", "email", "password", "age", "role"];

    allowedFields.forEach((field) => {
        if (userData[field] !== undefined) {
            user[field] = userData[field];
        }
    });

    return await user.save();
};

// Delete User
const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};

module.exports = {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
};