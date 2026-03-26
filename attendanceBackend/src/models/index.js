const{Sequelize,DataTypes}=require("sequelize");

const {sequelize}=require("../config/db.config");

const db={};
db.Sequelize=Sequelize;
db.sequelize=sequelize;
db.sequelize=sequelize;




db.HRModel=require("./hr.model")(sequelize,Sequelize,DataTypes);
db.userModel=require("./user.model")(sequelize,Sequelize,DataTypes);
db.managerModel=require("./manager.model")(sequelize,Sequelize,DataTypes);
db.WorkerModel=require("./Worker.Model")(sequelize,Sequelize,DataTypes);
db.vendorModel=require("./vendor.model")(sequelize,Sequelize,DataTypes);
db.projectModel=require("./project.model")(sequelize,Sequelize,DataTypes);
db.holidayModel=require("./holiday.model")(sequelize,Sequelize,DataTypes);

db.attendance=require("./attendance.model")(sequelize,Sequelize,DataTypes);
db.attendance1=require("./model.attendance")(sequelize,Sequelize,DataTypes);
db.miscellaneous=require("./miscelleneous.model")(sequelize,Sequelize,DataTypes);
db.workorderModel=require("./workorder.model")(sequelize,Sequelize,DataTypes);
db.invoiceModel=require("./invoice.model")(sequelize,Sequelize,DataTypes);
db.workorderLineItemsModel=require("./workorderlineitems.model")(sequelize,Sequelize,DataTypes);
db.captchaModel=require("./captcha.model")(sequelize,Sequelize,DataTypes);

module.exports=db
