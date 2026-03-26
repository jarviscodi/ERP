const fs = require('fs');
const csv = require('csv-parser');
const db=require("../models");
const Attendance=db.attendance;
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: path.join(__dirname, '../../uploads'), // ✅ go up to root and use "uploads"
  filename: (_, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

const uploadData=async(req,res )=> {
  try {
 

    const users = [];
   if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

  const filePath = path.join(__dirname, '../../uploads', req.file.filename);

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        users.push({
          emp_id: row.emp_id,
          name: row.name,
          email: row.email,
          employee_designation:row.employee_designation,
          in_time:row.in_time,
          out_time:row.out_time,
          short_time:row.short_time,
          duration:row.duration
        });
      })
      .on('end', async () => {
        try {
          await Attendance.bulkCreate(users);
          console.log('CSV data inserted successfully');
        } catch (err) {
          console.error('Error inserting data:', err);
        } 
      });

  } catch (error) {
    console.error(error.message);
  }
};

module.exports={uploadData,upload}