const express=require("express");
const controller=require("../controllers/worker.controller");
const auth=require('../middleware/auth')
const router=express.Router();
router.post("/addWorker",auth.verifyToken,controller.addWorker);
router.get("/getWorker",auth.verifyToken,controller.getWorker);
router.post("/editWorker",auth.verifyToken,controller.editWorker);
router.delete("/DeleteWorker",auth.verifyToken,controller.deleteWorker)


module.exports=router
