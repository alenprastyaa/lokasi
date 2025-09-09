const validateIpGeolocation = (req, res, next) => {
  const { ip } = req.body;

  if (!ip) {
    return res.status(400).json({
      success: false,
      message: "IP address is required",
    });
  }

  // Basic IP validation
  const ipRegex =
    /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;

  if (!ipRegex.test(ip) && !ipv6Regex.test(ip)) {
    return res.status(400).json({
      success: false,
      message: "Invalid IP address format",
    });
  }

  next();
};
module.exports = {
  validateIpGeolocation,
};
