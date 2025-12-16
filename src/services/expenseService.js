const Expense = require('../models/Expense');

const ExpenseService = {
    /**
     * Build query, fetch expenses, and calculate totals
     * @param {Object} filters - contains { estates, from, to }
     */
    getReport: async ({ estates, from, to }) => {
        // 1. Build the Query Object
        let query = {};

        // Filter by Multiple Estates
        if (estates) {
            const estateIds = estates.split(','); // "id1,id2" -> ["id1", "id2"]
            query.estate = { $in: estateIds };
        }

        // Filter by Date Range
        if (from || to) {
            query.date = {};
            if (from) query.date.$gte = new Date(from);
            if (to) query.date.$lte = new Date(to);
        }

        // 2. Fetch Data from DB
        const expenses = await Expense.find(query)
            .populate('estate', 'name')
            .sort({ date: -1 });

        // 3. Calculate Totals (Business Logic)
        const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);

        // Return clean object to controller
        return { 
            count: expenses.length, 
            total: totalAmount, 
            data: expenses 
        };
    },

    /**
     * Create a new expense
     * @param {Object} expenseData 
     */
    create: async (expenseData) => {
        const expense = new Expense(expenseData);
        return await expense.save();
    }
};

module.exports = ExpenseService;