// src/routes/estateRoutes.js
const express = require('express');
const router = express.Router();
const estateController = require('../controllers/estateController');

// Route: /api/estates
router.post('/create', estateController.createEstate);
router.get('/getAll', estateController.getAllEstates);

// Route: /api/estates/:id (Optional, if you need details for just one)
router.get('/:id', estateController.getEstateById);

module.exports = router;