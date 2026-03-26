const express = require('express');
const router = express.Router();
const multer = require('multer');
const {upload} =require("../controllers/upload.controller")

const Controller = require('../controllers/controller.attendance');

router.post("/import", upload.single("file"), Controller.importAttendance);
// router.post('/test-attendance', Controller.testAttendance);
router.get("/get-data-attend",Controller.getAttendance)


module.exports = router;