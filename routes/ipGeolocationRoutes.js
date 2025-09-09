const express = require("express");
const router = express.Router();
const {
  createIpGeolocation,
  getAllIpGeolocations,
  getIpGeolocationById,
  getIpGeolocationByIp,
  updateIpGeolocation,
  deleteIpGeolocation,
} = require("../controllers/ipGeolocationController");

// Routes
router.post("/", createIpGeolocation);
router.get("/", getAllIpGeolocations);
router.get("/:id", getIpGeolocationById);
router.get("/ip/:ip", getIpGeolocationByIp);
router.put("/:id", updateIpGeolocation);
router.delete("/:id", deleteIpGeolocation);

module.exports = router;
