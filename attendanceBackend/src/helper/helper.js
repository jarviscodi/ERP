const db = require("../models");
const userModel = db.userModel;
const { Op, fn, col, where } = require('sequelize');

exports.getUserName=async(id)=>{
    const user = await userModel.findOne({
        where:{
          ["Attendance ID"]:id
        }
    });
    return user?user["Employee Name"]:""
}

exports.getmisc=async(id,Name)=>{
  const  worker=await db.WorkerModel.findAll();
  return user?user["Employee Name"]:""
}



exports.getNameVendore=async(vendorId)=>{
const vendors=await db.vendorModel.findOne({
  where:{
    id:parseInt(vendorId)
  }
});
return vendors?vendors.Vendor:""
}
exports.cleanDate=async(inputDate) =>{
  if (!inputDate) return null; // handle null, undefined, empty string
  const date = new Date(inputDate);
  return isNaN(date.getTime()) ? null : date;
}
exports.getName=async(Name)=>{
const employee=await db.WorkerModel.findOne({
  where:{
    Name:(Name)
  }
});
return employee?employee.Name:""
};


exports.getProjectName=async(projectId)=>{
  const project=await db.projectModel.findOne({
    where:{
ProjectID:parseInt(projectId)
    }
  })

  return  project?{ProjectName:project.ProjectName}:""
}


exports.getWorkOrderNumber=async(id)=>{
const data=await db.workorderModel.findOne({
where:{
    ProjectID:id
}
})
if(data){
  return data.WorkOrderNumber
}
return ""
}
exports.getManagerDetails=async(ManagerId)=>{

  
  const data=await db.managerModel.findOne({
    where:{
      id:ManagerId
    }
  })
  console.log(data,"managerdata");
  if(data){
    return {Designation:data.designation,name:data.name}
  }
  return""
}


exports.getManagerDetailsData = async (ManagerId) => {
  const data = await db.managerModel.findOne({
    where: {
      id: ManagerId
    }
  });

  console.log(data, "managerdata");

  if (data) {
    return data.name;
  }
  return "";
};


exports.MPrDeatils=async(monthId,attendanceID)=>{
const [monthStr, yearStr] = monthId.split("-");
const month = parseInt(monthStr); // 7
const year = parseInt(yearStr);

    const attendanceData=await db.attendance1.findAll({
      where:{
        AttendanceID:parseInt(attendanceID),
        present_type:"P",
         [Op.and]: [
      where(fn('MONTH', col('date')), month),
      where(fn('YEAR', col('date')), year)
    ]
      }
    });

     // Get number of days in the month
    const monthForWeek=month-1
  const daysInMonth = new Date(year, monthForWeek+1 , 0).getDate();
     const weekdays = Array.from({ length: daysInMonth }, (_, i) => {
    const date = new Date(year, monthForWeek, i + 1);
    const day = date.getDay();
    return day === 0 || day === 6 ? "W" : "";
  }); 


  const weekendCount = weekdays.filter(day => day === "W").length;
  
return { leave:attendanceData.length+weekendCount>=daysInMonth?0:daysInMonth-(attendanceData.length+weekendCount),
  periodFrom:`01-${monthStr}-${year}`
  ,periodTo:`${daysInMonth}-${monthStr}-${year}`
}
}

  