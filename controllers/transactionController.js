const Transaction = require('../models/Transaction');

// Create a new transaction [cite: 63]
const addTransaction = async (req, res) => {
    try {
        const { title, amount, description } = req.body;
        const transaction = await Transaction.create({
            userId: req.user._id, // From authMiddleware [cite: 50]
            title,
            amount,
            description
        });
        res.status(201).json(transaction);
    } catch (error) {
        res.status(400).json({ message: 'Error adding transaction' });
    }
};

// Get all transactions for the logged-in user [cite: 54, 77]
const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({ userId: req.user._id });
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching transactions' });
    }
};

module.exports = { addTransaction, getTransactions };