require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const authRoute = require("./routes/authRoute");
const userRoute = require("./routes/userRoute");
const errorMiddleware = require("./middleware/errorMiddleware");

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing. Add a strong secret to .env.");
  process.exit(1);
}

const app = express();
app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});
app.use(errorMiddleware);

const startServer = async () => {
  try {
    await connectDB();
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server running on port ${port}`));
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

if (require.main === module) startServer();
module.exports = app;
