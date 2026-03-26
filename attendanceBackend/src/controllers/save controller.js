const fs = require("fs");
const path = require("path");
const Employee = require("../models/model.employe");
const db = require("../models");
const Attendance=db.attendance1
const xlsx = require("xlsx");
// Add this test function to your controller

const moment = require('moment');
const { getUserName } = require("../helper/helper");

function subtractTimeWithMoment(time1, time2) {
  const m1 = moment(time1, 'HH:mm');
  const m2 = moment(time2, 'HH:mm');
  
  const diff = moment.duration(m1.diff(m2));
  
  const hours = Math.floor(Math.abs(diff.asHours()));
  const minutes = Math.abs(diff.minutes());
  
  const sign = diff.asMilliseconds() < 0 ? '-' : '';
  return `${sign}${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
};
// exports.importAttendance = async (req, res) => {
//   try {
//     // ADD THIS: Extract monthId and year from request
//     const { monthId, year } = req.body;
//     const monthNum = parseInt(monthId) + 1; // Convert 0-based to 1-based
//     const yearNum = parseInt(year);
    
//     const filePath = req.file.path;
//     const workbook = xlsx.readFile(filePath);
//     const sheetName = workbook.SheetNames[0];
//     const rawData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], {
//       header: 1,
//     });

//     console.log("Processing", rawData.length, "rows");
//     const attendanceRecords = [];
//     const employeeMap = new Map();

//     // Process each group of 3 rows
//     for (let i = 0; i < rawData.length; i += 3) {
//       const inRow = rawData[i];
//       const outRow = rawData[i + 1];  
//       const totalRow = rawData[i + 2];

//       if (!inRow || !outRow || !totalRow) continue;

//       console.log(`\n--- Processing row group ${i/3 + 1} ---`);
//       console.log("In Row:", inRow.slice(0, 10)); // Show first 10 columns
//       console.log("Out Row:", outRow.slice(0, 10));
//       console.log("Total Row:", totalRow.slice(0, 10));

//       // Get employee info from first row
//       const attendance_id = inRow[0];
//       const name = inRow[1];
//       const designation = inRow[2];

      

//       if (!attendance_id || !name) {
       
//         continue;
//       }

//       // Clean name and get actual ID
//       let cleanName = typeof name === 'string' ? name.replace(/\s*$$\d*$$\s*/, '').trim() : name;
//       let actualId = attendance_id;

//       // Extract ID from name if present
//       if (typeof name === 'string') {
//         const match = name.match(/$$(\d+)$$/);
//         if (match) actualId = match[1];
//       }

//       console.log(`Employee: ${cleanName} (ID: ${actualId})`);

//       // Process daily attendance (columns 5 onwards)
//       for (let col = 5; col < Math.min(inRow.length, 36); col++) { // Limit to reasonable number of days
//         const day = col - 4;
//         // UPDATED: Use dynamic year and month from request
//         const date = `${yearNum}-${String(monthNum).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        
//         const inTime = inRow[col];
//         const outTime = outRow[col];
//         const totalTime = totalRow[col];

//         console.log(`Day ${day}: in=${inTime}, out=${outTime}, total=${totalTime}`);

//         // Check if there's any meaningful data
//         const hasInTime = inTime && inTime !== 0 && inTime !== "0" && typeof inTime === 'string' && inTime.includes(':');
//         const hasOutTime = outTime && outTime !== 0 && outTime !== "0" && outTime !== "00:00" && typeof outTime === 'string' && outTime.includes(':');
//         const hasTotalTime = totalTime && totalTime !== 0 && totalTime !== "0" && typeof totalTime === 'string' && totalTime.includes(':');

//         if (hasInTime || hasOutTime || hasTotalTime) {
//           const record = {
//             AttendanceID: actualId,
//             date: date,
//             intime: hasInTime ? inTime : null,
//             outtime: hasOutTime ? outTime : null,
//             shorttime: totalTime?subtractTimeWithMoment(totalTime,"8:30"):"00:00",
//             duration: hasTotalTime ? totalTime : null,
//             present_type: hasTotalTime ? "P" : "A",
//           };

//           console.log("Adding record:", record);
//           attendanceRecords.push(record);
//         }
//       }
//     }

//     console.log(`\nTotal records prepared: ${attendanceRecords.length}`);
//     console.log("Sample records:", attendanceRecords.slice(0, 3));
//   console.log(attendanceRecords.length,"attendanceRecords.length");



//     if (attendanceRecords.length > 0) {
//       try {
//         // Try inserting one by one first to see if there are any issues
//         console.log("Attempting to insert records...");
        
//         // Test with first record
//         console.log(attendanceRecords.length,"attendanceRecords.length");
        
//         if (attendanceRecords.length > 0) {
//           console.log("Testing with first record:", attendanceRecords[0]);
//           for (let i = 0; i < attendanceRecords.length; i++) {
//           const testRecord = await Attendance.create(attendanceRecords[i]);
            
//           }
          
//           console.log("Test record created successfully:", testRecord.id);
//         }

//         // If test works, do bulk insert for the rest
//         if (attendanceRecords.length > 1) {
//           const remainingRecords = attendanceRecords.slice(1);
//           const result = await Attendance.bulkCreate(remainingRecords, { 
//             ignoreDuplicates: true,
//             validate: true,
//             returning: true
//           });
//           console.log("Bulk insert result:", result.length, "records created");
//         }

//       } catch (insertError) {
//         console.error("Error during insertion:", insertError);
//         console.error("Error details:", insertError.message);
        
//         // Try to insert one by one to find problematic records
//         let successCount = 0;
//         for (let i = 0; i < attendanceRecords.length; i++) {
//           try {
//             await Attendance.create(attendanceRecords[i]);
//             successCount++;
//           } catch (recordError) {
//             console.error(`Error inserting record ${i}:`, recordError.message);
//             console.error("Problematic record:", attendanceRecords[i]);
//           }
//         }
//         console.log(`Successfully inserted ${successCount} out of ${attendanceRecords.length} records`);
//       }
//     }

//     // Clean up file
//     fs.unlinkSync(filePath);

//     return res.status(200).json({ 
//       message: "Attendance data imported successfully",
//       recordsProcessed: attendanceRecords.length
//     });

//   } catch (error) {
//     console.error("Error importing attendance:", error);
//     console.error("Stack trace:", error.stack);
    
//     if (req.file && req.file.path) {
//       try {
//         fs.unlinkSync(req.file.path);
//       } catch (unlinkError) {
//         console.log("Error deleting file:", unlinkError);
//       }
//     }
    
//     return res.status(500).json({ 
//       message: "Failed to import attendance data",
//       error: error.message
//     });
//   }
// };




exports.importAttendance = async (req, res) => {
  try {
    const filePath = req.file.path;
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const rawData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], {
      header: 1,
    });

    console.log("Processing", rawData.length, "rows");
    const attendanceRecords = [];

    // Get month and year from request
    const { monthId, year } = req.body;
    const monthNum = parseInt(monthId) + 1; // Convert 0-based to 1-based
    const yearNum = parseInt(year);
    
    // Calculate days in month correctly
    const daysInMonth = new Date(yearNum, monthNum, 0).getDate();
    console.log(`Month ${monthNum} has ${daysInMonth} days`);

    // Based on the Excel structure, determine the first column for day 1
    const firstDayColumn = 4; // Adjust this based on your Excel - it appears to be column 4 or 5

    // Process each group of 3 rows
    for (let i = 0; i < rawData.length; i += 3) {
      const inRow = rawData[i];
      const outRow = rawData[i + 1];  
      const totalRow = rawData[i + 2];

      if (!inRow || !outRow || !totalRow) continue;

      // Get employee info from first row
      const attendance_id = inRow[0]; // First column appears to be ID
      const name = inRow[1]; // Second column appears to be name
      
      if (!attendance_id || !name) {
        console.log("Skipping - missing basic info");
        continue;
      }

      // Clean name
      let cleanName = typeof name === 'string' ? name.trim() : name;
      let actualId = attendance_id;

      // Create employee if not exists
      await Employee.findOrCreate({
        where: { Attendance_ID: attendance_id },
        defaults: {
          name: cleanName,
          designation: "N/A" // Designation might be in another column
        }
      });

      console.log(`Processing employee: ${cleanName} (ID: ${actualId})`);

      // Process all days in the month
      for (let day = 1; day <= daysInMonth; day++) {
        // Calculate the column for this day
        const dayColumn = firstDayColumn + day - 1;
        
        // Ensure the column exists
        if (dayColumn >= inRow.length) {
          console.log(`Column ${dayColumn} for day ${day} is out of range (max: ${inRow.length-1})`);
          continue;
        }
        
        // Form the date
        const date = `${yearNum}-${String(monthNum).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        
        // Get the time values from the rows
        const inTime = inRow[dayColumn];
        const outTime = outRow[dayColumn];
        const totalTime = totalRow[dayColumn];
        
        // Special debug for day 30
        if (day === 30) {
          console.log(`DAY 30 DATA for ${cleanName}: col=${dayColumn}, inTime=${inTime}, outTime=${outTime}, totalTime=${totalTime}`);
        }

        // Determine if there's meaningful data (time entries)
        const hasInTime = inTime && inTime !== 0 && inTime !== "0" && typeof inTime === 'string' && inTime.includes(':');
        const hasOutTime = outTime && outTime !== 0 && outTime !== "0" && outTime !== "00:00" && typeof outTime === 'string' && outTime.includes(':');
        const hasTotalTime = totalTime && totalTime !== 0 && totalTime !== "0" && typeof totalTime === 'string' && totalTime.includes(':');

        // Create a record for this day - note we're creating records for all days
        const record = {
          AttendanceID: actualId,
          date: date,
          intime: hasInTime ? inTime : null,
          outtime: hasOutTime ? outTime : null,
          shorttime: hasTotalTime ? subtractTimeWithMoment(totalTime, "8:30") : "00:00",
          duration: hasTotalTime ? totalTime : null,
          present_type: (hasInTime || hasOutTime || hasTotalTime) ? "P" : "A",
        };
        
        // Add the record
        attendanceRecords.push(record);
        
        if (day === 30) {
          console.log(`Added day 30 record: ${JSON.stringify(record)}`);
        }
      }
    }

    console.log(`\nTotal records prepared: ${attendanceRecords.length}`);
    
    // Count records by day
    const recordsByDay = {};
    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr = String(day).padStart(2, "0");
      const dayRecords = attendanceRecords.filter(r => r.date.endsWith(`-${dayStr}`));
      recordsByDay[day] = dayRecords.length;
    }
    console.log("Records by day:", recordsByDay);

    // Insert records into the database
    if (attendanceRecords.length > 0) {
      let successCount = 0;
      for (let i = 0; i < attendanceRecords.length; i++) {
        try {
          await Attendance.create(attendanceRecords[i]);
          successCount++;
        } catch (recordError) {
          console.error(`Error inserting record ${i}:`, recordError.message);
        }
      }
      console.log(`Successfully inserted ${successCount} out of ${attendanceRecords.length} records`);
    }

    // Clean up file
    fs.unlinkSync(filePath);

    return res.status(200).json({ 
      message: "Attendance data imported successfully",
      recordsProcessed: attendanceRecords.length,
      recordsByDay: recordsByDay
    });

  } catch (error) {
    console.error("Error importing attendance:", error);
    console.error("Stack trace:", error.stack);
    
    if (req.file && req.file.path) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (unlinkError) {
        console.log("Error deleting file:", unlinkError);
      }
    }
    
    return res.status(500).json({ 
      message: "Failed to import attendance data",
      error: error.message
    });
  }
};

exports.getAttendance = async (req, res) => {
  const records_Employee = await Employee.findAll({});
  const records = await Attendance.findAll({
    where: {
      present_type: "P"
    }
  });
  
  const monthId = req.query.monthId;
  const attendanceData = [];

  for (let i = 0; i < records_Employee.length; i++) {
    attendanceData.push({
      name: records_Employee[i].name,
      Attendance_ID: records_Employee[i].Attendance_ID,
      attendance: []
    });
  }

  // Month and year to evaluate
  const month = parseInt(monthId);
  const year = 2025;  // CHANGED from 2024 to 2025
  
  console.log(`Checking for month: ${month}, year: ${year}`);

  // Get number of days in the month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Generate weekday map
  const weekdays = Array.from({ length: daysInMonth }, (_, i) => {
    const date = new Date(year, month, i + 1);
    const day = date.getDay();
    return day === 0 || day === 6 ? "W" : "";
  });

  // Initialize attendance
  attendanceData.forEach(emp => {
    emp.attendance = [...weekdays];
  });

  // Fixed matching function - use exact match instead of includes
  function findEmployeeByAttendanceID(attendanceID) {
    return attendanceData.find(emp =>
      emp.Attendance_ID === attendanceID  // Changed from includes to exact match
    );
  }

  // Fill "P" if record exists
  let matchCount = 0;
  records.forEach(record => {
    const employee = findEmployeeByAttendanceID(record.Attendance_ID);
    if (employee) {
      const date = new Date(record.date);
      if (date.getMonth() === month && date.getFullYear() === year) {
        const day = date.getDate();
        employee.attendance[day - 1] = "P";
        matchCount++;
      }
    }
  });
  
  console.log(`Matched ${matchCount} attendance records`);

  // Replace remaining "" with "A"
  attendanceData.forEach(emp => {
    emp.attendance = emp.attendance.map(value => (value === "" ? "A" : value));
  });

  return res.status(200).send({
    status: true,
    message: "successfully",
    data: attendanceData
  });
};

// exports.getAttendance=async(req,res)=>{
//   const records_Employee= await Employee.findAll({});
// const records= await Attendance.findAll({
//   where:{
//     present_type:"P"
//   }
// });
//   const monthId=req.query.monthId

// //   const uniqueRecords = Array.from(
// //   new Map(records.map(obj => [obj.Attendance_ID, obj])).values()
// // );

// // return res.status(200).json(uniqueRecords);
//   const attendanceData=[];

//   for (let i = 0; i < records_Employee.length; i++) {
//   attendanceData.push({
//     name:records_Employee[i].name,
//     Attendance_ID:records_Employee[i].Attendance_ID,
//     attendance:[]
//   })
    
//   }

//   // Month and year to evaluate
// const month = parseInt(monthId); // June (0-indexed)
// const year = 2025;
// console.log(typeof month,"month");

// // Get number of days in the month
// const daysInMonth = new Date(year, month + 1, 0).getDate();

// // Generate weekday map
// const weekdays = Array.from({ length: daysInMonth }, (_, i) => {
//   const date = new Date(year, month, i + 1);
//   const day = date.getDay(); // 0 = Sunday, 6 = Saturday
//   return day === 0 || day === 6 ? "W" : ""; // "W" for weekends
// });

// // Initialize attendance with "W" or "" (weekdays)
// attendanceData.forEach(emp => {
//   emp.attendance = [...weekdays];
// });

// // Match names helper
//   function findEmployeeByName(Attendance_ID) {
//     return attendanceData.find(emp =>
//       Attendance_ID.includes(emp.Attendance_ID)
//     );
//   }

//   // Fill "P" if record exists
//   records.forEach(record => {
//     const employee = findEmployeeByName(record.Attendance_ID);
//     if (employee) {
//       const date = new Date(record.date);
//       if (date.getMonth() === month && date.getFullYear() === year) {
//         const day = date.getDate();
//         employee.attendance[day - 1] = "P";
//       }
//     }
//   });

//   // Replace remaining "" (weekdays not present) with "A"
//   attendanceData.forEach(emp => {
//     emp.attendance = emp.attendance.map(value => (value === "" ? "A" : value));
//   });

//     return res.status(200).send({status:true,message:"successfully",data:attendanceData})
//   };