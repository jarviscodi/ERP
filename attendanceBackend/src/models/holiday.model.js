const { sequelize, Sequelize } = require(".");

module.exports=(sequelize,Sequelize,Databases)=>{
    const holidayModel=sequelize.define("table_holidays",{
        Date:{
            type:Sequelize.DATEONLY,
            primaryKey:true
        },
        HolidayName:{
            type:Sequelize.STRING,
            allowNull:false,
        },

    })
    return holidayModel
}