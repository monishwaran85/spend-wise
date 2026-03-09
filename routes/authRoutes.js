const express = require('express');
const router = express.Router();
// The line below is where your error is happening:
const { registerUser, loginUser } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;