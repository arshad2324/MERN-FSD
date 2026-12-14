const User = require("../model/userSchema");

const register = async ({ name, email, age, password }) => {
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    const error = new Error("Email already exists");
    error.statusCode = 409;
    throw error;
  }
  return User.create({ name, email, age, password, role: "USER" });
};

const findUserForLogin = async (email) =>
  User.findOne({ email: email.toLowerCase() }).select("+password");

module.exports = { register, findUserForLogin };
