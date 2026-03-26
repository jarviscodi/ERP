const express = require('express');
const router = express.Router();
const miscController = require("../controllers/Miscelleneous.controller");
const auth=require('../middleware/auth')
router.get("/miscList",auth.verifyToken, miscController.miscList);
router.post("/addAttendance",auth.verifyToken,miscController.addMiscAttendance)

module.exports = router;
