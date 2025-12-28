const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');

router.get('/report', expenseController.getExpenseReport); // New Filter API
router.post('/create', expenseController.createExpense); 
router.put('/update/:id', expenseController.updateExpense); 
router.delete('/:id', expenseController.deleteExpense);  
router.get('/estate/:estateId', expenseController.getExpensesByEstate);     

module.exports = router;