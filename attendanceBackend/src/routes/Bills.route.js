const express = require('express');
const router = express.Router();
const billsController = require('../controllers/Bills.controller')
const auth=require('../middleware/auth')
// Route to get all projects
router.get('/projects', auth.verifyToken,billsController.getAllProjects);

// Route to get all work orders
router.get('/workorders',auth.verifyToken, billsController.getAllWorkOrders);

//save invoice
router.post("/saveInvoice", auth.verifyToken,billsController.saveInvoice); 

router.get('/getInvoices',auth.verifyToken, billsController.getInvoices);

module.exports = router;