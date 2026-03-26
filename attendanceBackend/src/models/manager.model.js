module.exports=(sequelize,Sequelize,Databases)=>{
    const ManagerModel=sequelize.define("table_managerzs",{
        id:{
            type:Sequelize.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        name:{
            type:Sequelize.STRING,
            allowNull:true,
        },
        email:{
            type:Sequelize.STRING,
            allowNull:true,
            unique: true
        },
        designation:{
            type:Sequelize.STRING,
            allowNull:true,
        },
        organization:{
            type:Sequelize.STRING,
            allowNull:true
        }

    })
    return ManagerModel
}