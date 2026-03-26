const { Sequelize, DataTypes } = require("sequelize");

exports.sequelize = new Sequelize("dpit_attendance", "root", "Root", {
  host: "localhost",
  dialect: "mysql",
  operatorsAliases: 0,
  pool: {
    max: 5,
    min: 0,
    acquire: "30000",
    idle: "10000",
  },
  timezone: "+05:30",
});
