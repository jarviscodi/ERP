const { DataTypes } = require("sequelize");
const { sequelize, Sequelize } = require(".");

module.exports = (sequelize, Sequelize, DataTypes) => {
    const billModel = sequelize.define("table_bills", {
     
   
       
        projectId: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        workOrderNo: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        month: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        year: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
         invoiceNumber: {
            type: DataTypes.FLOAT(11),
            allowNull: true,
        },
        Payment: {
      type: DataTypes.FLOAT(11),
      allowNull: true,
    },
    NICSI: {
      type: DataTypes.FLOAT(11),
      allowNull: true,
    },
     UTR_details: {
      type: DataTypes.FLOAT(11),
      allowNull: true,
    },

        
    });

    return billModel;
};
