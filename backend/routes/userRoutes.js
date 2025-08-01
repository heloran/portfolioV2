const express = require('express');
const router = express.Router();
const userController = require('./../controllers/userController');

router.post('/register', userController.signup);
router.post('/login', userController.login);
router.post('/forgot-password', userController.forgotPassword);
router.get('/reset-password/:token', userController.resetPasswordForm);
router.post('/reset-password/:token', userController.resetPassword);

module.exports = router;
