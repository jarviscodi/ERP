const express=require("express");
const controller=require("../controllers/project.controller");
const router =express.Router();
const auth=require('../middleware/auth')


router.post("/addProject",auth.verifyToken,controller.addProject);
router.get("/getProject",auth.verifyToken,controller.fetchProject);
router.delete("/deleteProject",auth.verifyToken,controller.deleteProject);
router.post("/update",auth.verifyToken,controller.updateProject)

module.exports=router