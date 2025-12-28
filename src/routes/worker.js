// src/routes/workerRoutes.js
const express = require('express');
const router = express.Router();
const workerController = require('../controllers/workerController');

// Route: /api/workers/pay
router.post('/pay', workerController.payWorker);

// Route: /api/workers/:estateId  <-- CHANGED to fetch by Estate
router.get('/:estateId', workerController.getWorkers);

router.put('/:id', workerController.updateWorker);

// Route: /api/workers
router.post('/', workerController.createWorker);

module.exports = router;