const express=require("express");
const controller=require("../controllers/workorder.controller");
const auth=require('../middleware/auth')
const router=express.Router();
router.post("/addworkorder",auth.verifyToken,controller.createWorkOrder)
router.get("/getallworkorder",auth.verifyToken,controller.getAllWorkOrders)
router.get("/getDateByWorkNum/:WorkOrderNumber",auth.verifyToken,controller.getDateByWorkNum)
// router.delete("/deleteWorkorder/:WorkOrderNumber",auth.verifyToken,controller.deleteWorkorder)
router.delete("/deleteWorkorder",controller.deleteWorkorder) 
module.exports=router