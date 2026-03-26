const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db.config');

const Employee = sequelize.define('Employee', {
 Attendance_ID: {
  type: DataTypes.STRING,
  primaryKey: true,
  field: 'Attendance ID'
},
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'Employee Name'
  },
  designation: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'Designation'
  }
}, {
  tableName: 'employees',
  timestamps: false
});


module.exports = Employee;