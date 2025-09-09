const express = require("express");
const cors = require("cors");
require("dotenv").config();
const UAParser = require("ua-parser-js");

const sequelize = require("./config/database");
const ipGeolocationRoutes = require("./routes/ipGeolocationRoutes");

const app = express();
const PORT = process.env.PORT || 4100;

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://127.0.0.1:3000",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use("/api/ip-geolocation", ipGeolocationRoutes);

app.get("/device-info", (req, res) => {
  const ua = req.headers['user-agent'];
  const parser = new UAParser(ua);
  const deviceInfo = parser.getResult();
  
  res.json({
    success: true,
    data: deviceInfo,
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "API is running successfully",
    timestamp: new Date().toISOString(),
  });
});

app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use((error, req, res, next) => {
  console.error("Unhandled error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: error.message,
  });
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection established successfully");
    await sequelize.sync({ alter: true });
    console.log("✅ Database synchronized successfully");

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(
        `📍 API Base URL: http://localhost:${PORT}/api/ip-geolocation`
      );
      console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error("❌ Unable to start server:", error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
