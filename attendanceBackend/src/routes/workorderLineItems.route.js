// routes/workorderLineItem.routes.js
const express = require('express');
const router = express.Router();
const workorderLineItemController = require('../controllers/workorderlineitems.controller');

router.post('/save', workorderLineItemController.saveWorkorderLineItem);
router.get('/getlineitems', workorderLineItemController.getAllLineItems)
router.delete('/deleteLineItems', workorderLineItemController.deteleWorkOrderLineItems);
module.exports = router;
