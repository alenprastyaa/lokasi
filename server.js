const express = require("express");
const cors = require("cors");
require("dotenv").config();
const os = require("os");
const si = require("systeminformation");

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

async function getDeviceInfo() {
    const data = await si.get({
        system: 'manufacturer, model, version',
        cpu: 'manufacturer, brand, speed, cores, physicalCores',
        mem: 'total, free, used',
        osInfo: 'platform, distro, release, kernel, arch',
        versions: 'node, npm',
        battery: 'isCharging, percent'
    });
    return data;
}

async function getRunningApplications() {
    const processes = await si.processes();
    const applications = processes.list
        .filter(proc => proc.path.startsWith('/Applications'))
        .map(proc => ({
            pid: proc.pid,
            name: proc.name,
            path: proc.path,
            cpu: proc.cpu,
            mem: proc.mem
        }));
    return applications;
}

async function getDeviceUsers() {
    const users = await si.users();
    const userNames = [...new Set(users.map(user => user.user))];
    return userNames;
}

app.get("/device-info", async (req, res) => {
  try {
    const deviceInfo = await getDeviceInfo();
    res.json({
      success: true,
      data: deviceInfo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error getting device info",
      error: error.message,
    });
  }
});

app.get("/running-applications", async (req, res) => {
  try {
    const apps = await getRunningApplications();
    res.json({
      success: true,
      count: apps.length,
      data: apps,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error getting running applications",
      error: error.message,
    });
  }
});

app.get("/device-users", async (req, res) => {
  try {
    const users = await getDeviceUsers();
    res.json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error getting device users",
      error: error.message,
    });
  }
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
