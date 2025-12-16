const express = require('express');
const router = express.Router();
const estateController = require('../controllers/estateController');
const auth = require('../middleware/auth'); // Import Auth Middleware

// 1. Get Logged-in User's Estates
// Endpoint: /api/estates/myEstates
router.get('/myEstates', auth, estateController.getMyEstates);

// 2. Create New Estate
// Endpoint: /api/estates/create
router.post('/create', auth, estateController.createEstate);

// 3. Get Single Estate by ID
// Endpoint: /api/estates/:id
router.get('/:id', auth, estateController.getEstateById);

module.exports = router;