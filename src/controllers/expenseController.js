const ExpenseService = require('../services/expenseService');

exports.getExpenseReport = async (req, res) => {
    try {
        // Pass the query parameters (estates, from, to) directly to the service
        const report = await ExpenseService.getReport(req.query);
        res.status(200).json(report);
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

exports.updateExpense = async (req, res) => {
    try {
        // The service will throw an error if the ID is invalid or not found
        const updatedExpense = await ExpenseService.update(req.params.id, req.body);
        res.status(200).json(updatedExpense);
    } catch (error) {
        // If the error message is specifically "Expense not found", return 404
        if (error.message === 'Expense not found') {
            return res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.deleteExpense = async (req, res) => {
    try {
        // The service will throw an error if the ID is invalid or not found
        await ExpenseService.delete(req.params.id);
        res.status(200).json({ message: 'Expense deleted successfully' });
    } catch (error) {
        if (error.message === 'Expense not found') {
            return res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.getExpensesByEstate = async (req, res) => {
    try {
        const { estateId } = req.params;
        const { startDate, endDate } = req.query;

        // Call Service to get filtered list
        const expenses = await ExpenseService.getExpensesByEstate(estateId, startDate, endDate);
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};