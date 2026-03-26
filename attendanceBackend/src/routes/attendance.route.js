const express = require("express");
const controller=require("../controllers/attendance.controller")
const csvController=require("../controllers/upload.controller")
const {upload}=require("../controllers/upload.controller")
const router = express.Router();

const attendanceData = [
  {
    name: "Aditya Kumar",
    attendance: ["P", "", "", "", "", "", "W", "", "", "", "", "", "", "W", "W", "", "", "", "", "W", "", "W", "", "", "", "", "", "", "", ""]
  },
  {
    name: "Amiya Kumar Das",
    attendance: ["A", "", "", "", "", "", "W", "", "", "", "", "", "", "W", "W", "", "", "", "", "W", "", "W", "", "", "", "", "", "", "", ""]
  }
];

// Utility: Days in month
function getDaysInMonth(month, year) {
  return new Date(year, month, 0).getDate();
}

// Utility: Get W for Saturdays and Sundays
function getWeekendMap(month, year) {
  const days = getDaysInMonth(month, year);
  const weekends = [];
  for (let i = 1; i <= days; i++) {
    const date = new Date(year, month - 1, i);
    const day = date.getDay();
    weekends.push(day === 0 || day === 6 ? "W" : "");
  }
  return weekends;
}

// Generate Table
function generateTableHTML(data, daysInMonth) {
  let table = `
    <style>
      table,th,td{border:1px solid black;border-collapse:collapse;padding:4px;text-align:center;}
    </style>
    <table><tr><th>Name</th>`;

  for (let i = 1; i <= daysInMonth; i++) {
    table += `<th>${i}</th>`;
  }
  table += "</tr>";

  data.forEach((emp) => {
    table += `<tr><td>${emp.name}</td>`;
    for (let i = 0; i < daysInMonth; i++) {
      table += `<td>${emp.attendance[i] || "-"}</td>`;
    }
    table += "</tr>";
  });

  table += "</table>";
  return table;
}

// GET route with optional query parameters
router.get("/table", (req, res) => {
  const today = new Date();
  const year = parseInt(req.query.year) || today.getFullYear();
  const month = parseInt(req.query.month) || today.getMonth() + 1; // 1-indexed

  const daysInMonth = getDaysInMonth(month, year);

  // If attendanceData is empty, fill it with weekends
  attendanceData.forEach(emp => {
    emp.attendance = getWeekendMap(month, year).map(val => val || "");
  });

  const html = generateTableHTML(attendanceData, daysInMonth);

  // Add month selector form
  const monthForm = `
    <form method="GET" action="/attendance/table">
      <label for="month">Select Month:</label>
      <select name="month" id="month">
        ${[...Array(12)].map((_, i) => `<option value="${i + 1}" ${i + 1 === month ? 'selected' : ''}>${i + 1}</option>`).join('')}
      </select>
      <label for="year">Year:</label>
      <input type="number" name="year" value="${year}" />
      <button type="submit">View</button>
    </form><br/>
  `;

  res.send(`<html><body><h2>Attendance - ${month}/${year}</h2>${monthForm}${html}</body></html>`);
});



router.get("/get-data-att",controller.getAttendance)
router.get("/upload-csv-file",upload.single("file"),csvController.uploadData)

module.exports = router;
