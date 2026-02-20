const express = require('express');
const router = express.Router();
const { loginUser, registerUser, seedAdmin } = require('../controllers/authController');

router.post('/login', loginUser);
router.post('/register', registerUser);
router.post('/seed', seedAdmin);

module.exports = router;
