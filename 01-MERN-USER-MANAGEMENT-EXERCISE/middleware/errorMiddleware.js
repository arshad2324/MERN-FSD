const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";
  let errors;

  if (err.code === 11000) {
    statusCode = 409;
    message = "Email already exists";
  } else if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
    errors = Object.values(err.errors).map(item => item.message);
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid value";
  }

  const response = { success: false, message };
  if (errors) response.errors = errors;

  if (statusCode === 500) console.error(err);
  res.status(statusCode).json(response);
};

module.exports = errorMiddleware;
