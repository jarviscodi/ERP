const express = require('express');
const router = express.Router();
const captchaController = require('../controllers/captch.controller')
const auth=require('../middleware/auth')
// Route to get all projects
router.get('/captcha',captchaController.generateCaptcha);



module.exports = router;