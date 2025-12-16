const ExpenseService = require('../services/expenseService');

exports.getExpenseReport = async (req, res) => {
    try {
        // Pass the query parameters directly to the service
        const report = await ExpenseService.getReport(req.query);
        
        // Send the formatted response
        res.json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createExpense = async (req, res) => {
    try {
        // Pass the body directly to the service
        const newExpense = await ExpenseService.create(req.body);
        
        res.status(201).json(newExpense);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};