const saleService = require('../services/saleService');

exports.createSale = async (req, res) => {
    try {
        // Delegate logic to the service
        const sale = await saleService.createSale(req.body);
        
        // Handle the HTTP response
        res.status(201).json(sale);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getSalesReport = async (req, res) => {
    try {
        // Extract query params and pass them to the service
        const report = await saleService.getSalesReport(req.query);
        
        // Send the result
        res.status(200).json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};