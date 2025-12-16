const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');

router.get('/report', expenseController.getExpenseReport); // New Filter API
router.post('/create', expenseController.createExpense);         // For generic expenses

module.exports = router;