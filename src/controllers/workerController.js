// src/controllers/workerController.js
const workerService = require('../services/workerService');

// Get workers for a specific estate
// GET /api/workers/:estateId
exports.getWorkers = async (req, res) => {
    try {
        const { estateId } = req.params; 
        const workers = await workerService.getWorkersByEstate(estateId);
        res.json(workers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create a worker inside an estate
// POST /api/workers
exports.createWorker = async (req, res) => {
    try {
        // req.body should now look like: { name: "Raju", dailyWage: 500, estate: "ID_123" }
        const newWorker = await workerService.createWorker(req.body);
        res.status(201).json(newWorker);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateWorker = async (req, res) => {
    try {
        const { id } = req.params;
        const worker = await workerService.updateWorker(id, req.body);
        res.status(200).json(worker);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Pay Worker (No change needed in controller, service handles the estate link)
exports.payWorker = async (req, res) => {
    try {
        const result = await workerService.processWorkerPayment(req.body);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};