module.exports = (sequelize,Sequelize, DataTypes) => {
  const Attendance = sequelize.define('table_attendance', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    emp_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    employee_designation:{
        type: DataTypes.STRING,
      allowNull: false
    },
     in_time:{
        type: DataTypes.DATE,
      allowNull: true
    },
     out_time:{
        type: DataTypes.DATE,
      allowNull: true
    },
    short_time:{
        type: DataTypes.STRING,
      allowNull: true
    },

    duration:{
        type: DataTypes.STRING,
      allowNull: true
    }

  });
  
  return Attendance;
};