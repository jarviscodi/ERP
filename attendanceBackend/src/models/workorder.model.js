// models/workorder.model.js
module.exports = (sequelize, DataTypes) => {
  const workorderModel = sequelize.define('WorkOrder', {
    WorkOrderNumber: {
      type: DataTypes.STRING,
      primaryKey: true,
      allowNull: false
    },
    work_order_start_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    work_order_end_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    ProjectID:{
      type: DataTypes.STRING,
      allowNull:false
    },

  });

  return workorderModel;
};
