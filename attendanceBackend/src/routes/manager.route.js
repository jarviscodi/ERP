const express =require("express");
const controller=require('../controllers/manager.controller')
const router=express.Router();
 const auth=require('../middleware/auth')
router.post("/addManager",controller.addManager);
router.delete("/deleteManager",controller.deleteManager);
router.get("/getManagers",controller.fetchManager);
router.post("/editmanager",controller.editManager);





module.exports=router


