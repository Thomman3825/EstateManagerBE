const Expense = require('../models/Expense');
const Worker = require('../models/Worker');

// Helper to calculate Month and Week Number from a Date string
const getDateMetadata = (dateString) => {
    const dateObj = new Date(dateString);
    
    // 1. Get Month Name (e.g., "December")
    const month = dateObj.toLocaleString('default', { month: 'long' });

    // 2. Calculate ISO Week Number
    const oneJan = new Date(dateObj.getFullYear(), 0, 1);
    const numberOfDays = Math.floor((dateObj - oneJan) / (24 * 60 * 60 * 1000));
    const weekNumber = Math.ceil((dateObj.getDay() + 1 + numberOfDays) / 7);

    return { month, weekNumber };
};

const ExpenseService = {
    /**
     * Build query, fetch expenses, and calculate totals
     * @param {Object} filters - contains { estates, from, to }
     */
    getReport: async ({ estates, from, to }) => {
        let query = {};

        // Filter by Multiple Estates
        if (estates) {
            const estateIds = estates.split(',');
            query.estate = { $in: estateIds };
        }

        // Filter by Date Range
        if (from || to) {
            query.date = {};
            if (from) query.date.$gte = new Date(from);
            if (to) query.date.$lte = new Date(to);
        }

        const expenses = await Expense.find(query)
            .populate('estate', 'name')
            .sort({ date: -1 });

        const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);

        return { 
            count: expenses.length, 
            total: totalAmount, 
            data: expenses 
        };
    },

    /**
     * Create a new expense with auto-calculated date fields
     * @param {Object} data 
     */
    create: async (data) => {
        const { 
            estate, date, amount, category, description, 
            type, workerId, daysWorked, deductionAmount 
        } = data;

        // Auto-calculate metadata
        const { month, weekNumber } = getDateMetadata(date);

        const expense = new Expense({
            estate,
            date,
            amount,
            category,
            description,
            type: type || 'GENERAL',
            // Only attach workerId if it's a Wage entry
            workerId: (type === 'WAGE' && workerId) ? workerId : undefined,
            daysWorked,
            deductionAmount,
            month,      // Auto-filled
            weekNumber  // Auto-filled
        });

        return await expense.save();
    },

    update: async (id, expenseData) => {
        // 1. Auto-Calculate Date Metadata
        if (expenseData.date) {
            const { month, weekNumber } = getDateMetadata(expenseData.date);
            expenseData.month = month;
            expenseData.weekNumber = weekNumber;
        }

        // 2. WAGE CALCULATION LOGIC
        // We need to fetch the current state first to handle partial updates 
        // (e.g., user only updates deduction, but we still need daysWorked to calc total)
        if (expenseData.type === 'WAGE' || expenseData.daysWorked !== undefined || expenseData.deductionAmount !== undefined) {
            
            const existingExpense = await Expense.findById(id);
            if (!existingExpense) throw new Error('Expense not found');

            // Determine values (use new data if provided, otherwise fallback to existing DB data)
            const workerId = expenseData.workerId || existingExpense.workerId;
            const days = expenseData.daysWorked !== undefined ? expenseData.daysWorked : existingExpense.daysWorked;
            const deduction = expenseData.deductionAmount !== undefined ? expenseData.deductionAmount : existingExpense.deductionAmount;

            // Fetch Worker to get the Daily Rate
            if (workerId) {
                const worker = await Worker.findById(workerId);
                if (worker && worker.dailyWage) {
                    // Calculation: (Days * Rate) - Deduction
                    const totalPay = (Number(days) * Number(worker.dailyWage)) - Number(deduction);
                    expenseData.amount = totalPay; // Overwrite amount with calculated value
                }
            }
        }
console.log('Updating Expense with Data:', expenseData);
        // 3. Perform the Database Update
        const expense = await Expense.findByIdAndUpdate(id, expenseData, { new: true });
        
        if (!expense) {
            throw new Error('Expense not found');
        }
        return expense;
    },

    delete: async (id) => {
        const expense = await Expense.findByIdAndDelete(id);
        if (!expense) {
            throw new Error('Expense not found');
        }
        return expense;
    },

    getExpensesByEstate: async (estateId, startDate, endDate) => {
        let query = { estate: estateId };

        // Logic: Add date range filter if dates are provided
        if (startDate && endDate) {
            query.date = {
                $gte: new Date(startDate), 
                $lte: new Date(endDate)    
            };
        }

        const expenses = await Expense.find(query)
            .populate('workerId', 'name') // Populate worker details
            .sort({ date: -1 });

        return expenses;
    }   
};

module.exports = ExpenseService;