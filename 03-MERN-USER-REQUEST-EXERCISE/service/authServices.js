const User = require("../model/userSchema");

const createUser = async ({ name, email, password, age }) => {
  return User.create({ name, email, password, age, role: "USER" });
};

const findUserByEmailWithPassword = async (email) => {
  return User.findOne({ email: email.toLowerCase().trim() }).select("+password");
};

module.exports = { createUser, findUserByEmailWithPassword };
