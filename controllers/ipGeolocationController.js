const IpGeolocation = require("../models/IpGeolocation");

// POST - Create new IP geolocation data
const createIpGeolocation = async (req, res) => {
  try {
    const ipData = await IpGeolocation.create(req.body);

    res.status(201).json({
      success: true,
      message: "IP geolocation data created successfully",
      data: ipData,
    });
  } catch (error) {
    console.error("Error creating IP geolocation:", error);

    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors.map((err) => ({
          field: err.path,
          message: err.message,
        })),
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// GET - Get all IP geolocation data with pagination
const getAllIpGeolocations = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await IpGeolocation.findAndCountAll({
      limit,
      offset,
      order: [["created_at", "DESC"]],
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        current_page: page,
        total_pages: Math.ceil(count / limit),
        total_records: count,
        per_page: limit,
      },
    });
  } catch (error) {
    console.error("Error fetching IP geolocations:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// GET - Get IP geolocation by ID
const getIpGeolocationById = async (req, res) => {
  try {
    const { id } = req.params;
    const ipData = await IpGeolocation.findByPk(id);

    if (!ipData) {
      return res.status(404).json({
        success: false,
        message: "IP geolocation data not found",
      });
    }

    res.json({
      success: true,
      data: ipData,
    });
  } catch (error) {
    console.error("Error fetching IP geolocation:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// GET - Get IP geolocation by IP address
const getIpGeolocationByIp = async (req, res) => {
  try {
    const { ip } = req.params;
    const ipData = await IpGeolocation.findOne({
      where: { ip },
      order: [["created_at", "DESC"]],
    });

    if (!ipData) {
      return res.status(404).json({
        success: false,
        message: "IP geolocation data not found",
      });
    }

    res.json({
      success: true,
      data: ipData,
    });
  } catch (error) {
    console.error("Error fetching IP geolocation:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// PUT - Update IP geolocation data
const updateIpGeolocation = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await IpGeolocation.update(req.body, {
      where: { id },
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "IP geolocation data not found",
      });
    }

    const updatedData = await IpGeolocation.findByPk(id);

    res.json({
      success: true,
      message: "IP geolocation data updated successfully",
      data: updatedData,
    });
  } catch (error) {
    console.error("Error updating IP geolocation:", error);

    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors.map((err) => ({
          field: err.path,
          message: err.message,
        })),
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// DELETE - Delete IP geolocation data
const deleteIpGeolocation = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await IpGeolocation.destroy({
      where: { id },
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "IP geolocation data not found",
      });
    }

    res.json({
      success: true,
      message: "IP geolocation data deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting IP geolocation:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

module.exports = {
  createIpGeolocation,
  getAllIpGeolocations,
  getIpGeolocationById,
  getIpGeolocationByIp,
  updateIpGeolocation,
  deleteIpGeolocation,
};
