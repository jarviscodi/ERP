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




const importAttendance = async (req, res) => {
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
    const [record, created] = await Attendance.findOrCreate({
      where: {
        AttendanceID: attendanceRecords[i].AttendanceID,
        date: attendanceRecords[i].date
      },
      defaults: attendanceRecords[i]
    });

    
    if (!created) {
      await record.update(attendanceRecords[i]); // Update existing record
    }

    successCount++;
  } catch (recordError) {
    console.error(`Error processing record ${i}:`, recordError.message);
    console.error("Problematic record:", attendanceRecords[i]);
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

const getAttendance = async (req, res) => {
  try {
    const records_Employee = await Employee.findAll({ raw: true });
    const records = await Attendance.findAll({
      where: {
        present_type: "P"
      },
      raw: true
    });

    const monthId = parseInt(req.query.monthId); // 0-11
    const year = req.query.year ? parseInt(req.query.year) : 2025; // default 2025

    console.log(`Checking for month: ${monthId}, year: ${year}`);

    // Get number of days in the month
    const daysInMonth = new Date(year, monthId + 1, 0).getDate();

    // Generate weekday map (weekends = W)
    const weekdays = Array.from({ length: daysInMonth }, (_, i) => {
      const d = new Date(year, monthId, i + 1);
      const day = d.getDay();
      return day === 0 || day === 6 ? "W" : "";
    });

    // Prepare employee data
    const attendanceData = records_Employee.map(emp => ({
      name: emp.name,
      Attendance_ID: emp.Attendance_ID || emp.AttendanceID, // normalize field
      attendance: [...weekdays],
      Leave: 0
    }));

    // Helper to find employee
    function findEmployeeByAttendanceID(attendanceID) {
      const idStr = String(attendanceID || "").trim();
      return attendanceData.find(emp => String(emp.Attendance_ID || "").trim() === idStr);
    }

    // Fill "P" if record exists
    let matchCount = 0;
    records.forEach(record => {
      const employee = findEmployeeByAttendanceID(record.Attendance_ID || record.AttendanceID);
      if (employee) {
        // Parse date as string (no timezone conversion)
        const dateStr = record.date; // e.g. "2025-09-01"
        if (!dateStr) return;

        const [recYear, recMonth, recDay] = dateStr.split("-").map(Number);

        if (recYear === year && recMonth === monthId + 1) {
          employee.attendance[recDay - 1] = "P";
          matchCount++;
        }
      }
    });

    console.log(`Matched ${matchCount} attendance records`);

    // Replace remaining "" with "A" and count leaves
    attendanceData.forEach(emp => {
      emp.attendance = emp.attendance.map(v => (v === "" ? "A" : v));
      emp.Leave = emp.attendance.filter(v => v === "A").length;
    });

    return res.status(200).send({
      status: true,
      message: "successfully",
      data: attendanceData
    });
  } catch (error) {
    console.error("getAttendance error:", error);
    return res.status(500).send({
      status: false,
      message: "Internal server error",
      error: error.message
    });
  }
};

module.exports={
   getAttendance,
   importAttendance

}
