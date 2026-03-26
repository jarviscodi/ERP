// models/workorder.model.js
module.exports = (sequelize,Sequelize, DataTypes) => {
  const workorderLineItemsModel = sequelize.define('workorderLineItems', {
    Names:{
      type: DataTypes.STRING,
      allowNull: false

    },
    WorkOrderNumber: {
      type: DataTypes.STRING,
    
      allowNull: false
    },
    work_order_start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    joining_date: {
    type: DataTypes.STRING,
    allowNull: true
  },
  

  endingDates: {
    type: Sequelize.DATEONLY,
    allowNull: true
  },
    work_order_end_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    }
  });

  return workorderLineItemsModel;
};
