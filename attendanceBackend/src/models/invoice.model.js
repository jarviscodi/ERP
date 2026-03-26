module.exports = (sequelize, DataTypes) => {
  const InvoiceModel = sequelize.define("invoice", {
    ProjectID: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    WorkOrderNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    Month: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    InvoiceNumber: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    Payment: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    NICSI: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
     UTR_details: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
  });

  return InvoiceModel;
};
