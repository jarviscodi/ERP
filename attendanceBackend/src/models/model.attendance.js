const { DataTypes, INTEGER } = require('sequelize');
const Employee = require('./model.employe');

module.exports = (sequelize) => {
  const Attendance = sequelize.define('Attendance', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    AttendanceID: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'Attendance_ID',
      references: {
        model: Employee,
        key: 'Attendance_ID'
      }
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    intime: {
      type: DataTypes.STRING,
      allowNull: true
    },
    outtime: {
      type: DataTypes.STRING,
      allowNull: true
    },
    shorttime: {
      type: DataTypes.STRING,
      allowNull: true
    },
    duration: {
      type: DataTypes.STRING,
      allowNull: true
    },
    present_type: {
      type: DataTypes.STRING,
      allowNull: true
    },
     Leave: {
      type: INTEGER,
      allowNull: true
    }
  }, {
    tableName: 'attendances',
    timestamps: false
  });

  Employee.hasMany(Attendance, {
    foreignKey: 'Attendance_ID',
    sourceKey: 'Attendance_ID'
  });

  Attendance.belongsTo(Employee, {
    foreignKey: 'Attendance_ID',
    targetKey: 'Attendance_ID'
  });

  return Attendance;
};
