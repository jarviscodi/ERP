const express=require("express");

const controller=require("../controllers/hr.controller");
const auth=require('../middleware/auth')
const router=express.Router();

router.post("/create-hr",auth.verifyToken,controller.createHr);
router.post("/login-hr",auth.verifyToken,controller.hrLogin);
router.get("/getall-hr",auth.verifyToken,controller.getAllHr);
router.post("/update-hr/:id",auth.verifyToken,controller.updateHr);


module.exports=router