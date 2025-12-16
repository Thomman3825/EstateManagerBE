const Sale = require('../models/Sales');

exports.createSale = async (saleData) => {
    // The service simply takes data and interacts with the DB
    const sale = new Sale(saleData);
    return await sale.save();
};

exports.getSalesReport = async ({ estates, from, to }) => {
    let query = {};

    // Logic for filtering by estates
    if (estates) {
        // specific logic to handle the comma-separated string
        query.estate = { $in: estates.split(',') };
    }

    // Logic for Date Range
    if (from || to) {
        query.date = {};
        if (from) query.date.$gte = new Date(from);
        if (to) query.date.$lte = new Date(to);
    }

    // Database Query
    const sales = await Sale.find(query)
        .populate('estate', 'name')
        .sort({ date: -1 });

    // Business Logic: Calculate total income
    const totalIncome = sales.reduce((sum, item) => sum + item.grandTotal, 0);

    // Return the formatted result object
    return {
        count: sales.length,
        total: totalIncome,
        data: sales
    };
};