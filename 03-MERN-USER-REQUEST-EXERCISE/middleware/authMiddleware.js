const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");
const asyncHandler = require("./asyncHandler");

const protect = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized, please login"
    });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({
      success: false,
      message: "Not authorized, please login"
    });
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    return res.status(401).json({
      success: false,
      message: "User no longer exists"
    });
  }

  req.user = user;
  next();
});

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    const requiredRole = roles[0] || "USER";
    return res.status(403).json({
      success: false,
      message: `Access denied: ${requiredRole} role required`
    });
  }
  next();
};

module.exports = { protect, authorizeRoles };
