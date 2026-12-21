
const User = require("../model/userSchema");

const registerUser = async ({ name, email, password, age }) => {
  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.findOne({
    email: normalizedEmail
  });

  if (existingUser) {
    const error = new Error("Email already exists");
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    age
  });

  return user;
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({
    email: email.toLowerCase().trim()
  });

  if (!user || !(await user.comparePassword(password))) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  return user;
};

const getCurrentUser = async (userId) => {
  return User.findById(userId).select("-password");
};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser
};
