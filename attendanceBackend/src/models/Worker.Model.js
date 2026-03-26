module.exports=(sequelize,Sequelize,Databases)=>{
// adjust the path to your sequelize instance

const WorkerModel = sequelize.define('table_employeezs', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement:true
  },
  projectId:{
     type:Sequelize.INTEGER,
      allowNull: true
  },
   Name: {
    type: Sequelize.TEXT,
    allowNull: true
  },
  Description: {
    type: Sequelize.TEXT,
    allowNull: true
  },
  Projectdescription: {
    type: Sequelize.TEXT,
    allowNull: true
  },
    Vendor: {
    type: Sequelize.TEXT,
    allowNull: true
  },
  hired_through: {
    type: Sequelize.STRING,
    allowNull: true
  },
  hired_through_others_detail: {
    type: Sequelize.STRING,
    allowNull: true
  },
  work_order_years: {
    type: Sequelize.INTEGER,
    allowNull: true
  },
  work_order_months: {
    type: Sequelize.INTEGER,
    allowNull: false
  },
  ib_verified: {
    type: Sequelize.STRING,
    allowNull: false
  },
  ib_success_date: {
    type: Sequelize.DATE,
    allowNull: true
  },
  ib_failure_reason: {
    type: Sequelize.STRING,
    allowNull: true
  },
  ib_submission_date: {
    type: Sequelize.DATE,
    allowNull: true
  },
  WorkOrderNumber:{
    type: Sequelize.STRING,
    allowNull: false

  },
  work_order_start_date: {
    type: Sequelize.DATE,
    allowNull: false

  },
  work_order_end_date:{
    type: Sequelize.DATE,
    allowNull: false
  },
  joining_date: {
    type: Sequelize.DATE,
    allowNull: true
  },
  attendance_id: {
    type: Sequelize.STRING,
    allowNull: false
  },
  emannelment: {
    type: Sequelize.STRING,
    allowNull: false
  },
  vendorId:{
    type: Sequelize.INTEGER,
    allowNull: false
  }
           
})

return WorkerModel;
}
