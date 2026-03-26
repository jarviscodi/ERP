module.exports=(sequelize,Sequelize,Databases)=>{
    const HRModel=sequelize.define("table_hr",{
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
        },
        password:{
            type:Sequelize.STRING,
            allowNull:true,
        },

    })
    return HRModel
}