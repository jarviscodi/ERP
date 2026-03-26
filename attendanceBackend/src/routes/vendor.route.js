const express=require("express");

const controller=require("../controllers/vendor.controller");
const auth=require('../middleware/auth')
const router=express.Router();

router.post("/addvendor",auth.verifyToken,controller.addVendor);
router.get("/getVendor",auth.verifyToken,controller.getAllVendor)
router.post("/editVendor",auth.verifyToken,controller.editVendor)
router.delete("/deleteVendor/:id",auth.verifyToken,controller.deleteVendor)



module.exports=router