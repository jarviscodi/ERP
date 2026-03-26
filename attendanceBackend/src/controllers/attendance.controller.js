const db=require("../models");
const Attendance=db.attendance;
const addAttendance=async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
   await Attendance.create(req.body);
   return res.send({status:true,message:"Data added successfully"})
};


const getAttendance=async(req,res)=>{
  const records= await Attendance.findAll({});

  const monthId=req.query.monthId

  const uniqueRecords = Array.from(
  new Map(records.map(obj => [obj.emp_id, obj])).values()
);
  const attendanceData=[];

  for (let i = 0; i < uniqueRecords.length; i++) {
  attendanceData.push({
    name:uniqueRecords[i].name,
    attendance:[]
  })
    
  }

  // Month and year to evaluate
const month = parseInt(monthId); // June (0-indexed)
const year = 2025;
console.log(typeof month,"month");

// Get number of days in the month
const daysInMonth = new Date(year, month + 1, 0).getDate();
console.log(daysInMonth,"daysInMonth")
// Generate weekday map
const weekdays = Array.from({ length: daysInMonth }, (_, i) => {
  const date = new Date(year, month, i + 1);
  const day = date.getDay(); // 0 = Sunday, 6 = Saturday
  return day === 0 || day === 6 ? "W" : ""; // "W" for weekends
});

// Initialize attendance with "W" or "" (weekdays)
attendanceData.forEach(emp => {
  emp.attendance = [...weekdays];
});

// Match names helper
function findEmployeeByName(name) {
  return attendanceData.find(emp =>
    name.replace(/\s+/g, "").includes(emp.name.replace(/\s+/g, ""))
  );
}

// Fill "P" if record exists
records.forEach(record => {
  const employee = findEmployeeByName(record.name);
  if (employee && record.in_time && record.out_time) {
    const date = new Date(record.in_time);
    if (date.getMonth() === month && date.getFullYear() === year) {
      const day = date.getDate();
      employee.attendance[day - 1] = "P";
    }
  }
});

// Replace remaining "" (weekdays not present) with "A"
attendanceData.forEach(emp => {
  emp.attendance = emp.attendance.map(value => (value === "" ? "A" : value));
});

   return res.status(200).send({status:true,message:"successfully",data:attendanceData})
};

module.exports={
    addAttendance,
    getAttendance
}