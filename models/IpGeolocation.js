const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const IpGeolocation = sequelize.define(
  "IpGeolocation",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    ip: {
      type: DataTypes.STRING(45),
      allowNull: false,
      validate: {
        isIP: true,
      },
    },
    network: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    version: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    region: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    region_code: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    country: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    country_name: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    country_code: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    country_code_iso3: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    country_capital: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    country_tld: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    continent_code: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    in_eu: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    postal: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 5),
      allowNull: true,
    },
    longitude: {
      type: DataTypes.DECIMAL(10, 5),
      allowNull: true,
    },
    timezone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    utc_offset: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    country_calling_code: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    currency: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    currency_name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    languages: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    country_area: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true,
    },
    country_population: {
      type: DataTypes.BIGINT,
      allowNull: true,
    },
    asn: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    org: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
  },
  {
    tableName: "ip_geolocations",
    timestamps: true,
    underscored: true,
  }
);

module.exports = IpGeolocation;
