const express = require('express');
const router = express.Router();
const { addTransaction, getTransactions } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

// Protected routes - requires valid JWT [cite: 12, 65]
router.route('/')
    .get(protect, getTransactions)
    .post(protect, addTransaction);

module.exports = router;