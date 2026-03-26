module.exports=(sequelize,Sequelize,Databases)=>{
    const vendorModel=sequelize.define("table_Vendorzs",{
        id:{
            type:Sequelize.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        Vendor:{
            type:Sequelize.STRING,
            allowNull:true,
        },
      
    })
    return vendorModel
}