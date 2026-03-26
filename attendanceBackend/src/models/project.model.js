module.exports=(sequalize,Sequalize,Databases)=>{
    const projectModel=sequalize.define("table_projects",{

       
        ProjectID:{
            type:Sequalize.STRING,
          
          primaryKey:true
        },ProjectName:{
            type:Sequalize.STRING,
            allowNull:true
        },
        
        
        Budget:{
            type:Sequalize.INTEGER,
            allowNull:true
        },
        ManagerId:{
            type:Sequalize.INTEGER,
            allowNull:true
        },
        AllowedLeave:{
            type:Sequalize.INTEGER,
            allowNull:true
        },
         VendorId:{
            type:Sequalize.INTEGER,
            allowNull: true
        },

    })

    

    return projectModel
}