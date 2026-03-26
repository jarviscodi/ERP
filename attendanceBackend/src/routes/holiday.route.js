const express=require("express")
const controller=require("../controllers/holiday.container");
const auth = require("../middleware/auth");
const router=express.Router();



// router.post("/addHoliday",[auth.verifyToken],controller.addHoliday);
router.post("/addHoliday",auth.verifyToken,controller.addHoliday);
router.get("/getHoliday",auth.verifyToken,controller.fetchHoliday);
router.delete("/deleteHoliday",auth.verifyToken,controller.deleteHoliday)

module.exports=router