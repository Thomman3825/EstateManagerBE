const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Route: /api/auth/register
router.post('/register', authController.register);

// Route: /api/auth/login
router.post('/login', authController.login);

module.exports = router;