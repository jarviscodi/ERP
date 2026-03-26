// routes/mpr.routes.js

const express = require('express');
const { mprGenerator,listMPR, downloadMPRFile, downloadMPRView } = require('../controllers/MprController');
const router = express.Router();
const auth=require('../middleware/auth')

router.get('/list', auth.verifyToken,listMPR);
router.get('/download/:id',auth.verifyToken, downloadMPRFile);
router.get('/view/:id',auth.verifyToken, downloadMPRView);
router.get('/getMpr',auth.verifyToken,mprGenerator);

module.exports = router;
