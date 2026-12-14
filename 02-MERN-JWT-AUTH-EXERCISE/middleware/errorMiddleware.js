const errorMiddleware = (error, req, res, next) => {
  console.error(error.message);
  const statusCode = error.statusCode || (error.name === "ValidationError" ? 400 : 500);
  res.status(statusCode).json({ success: false, message: error.message || "Server error" });
};

module.exports = errorMiddleware;
