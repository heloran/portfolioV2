const express = require('express');
const router = express.Router();
const { uploadImage } = require('../controllers/uploadController');

router.post('/api/upload', uploadImage);

module.exports = router;
