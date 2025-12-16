// src/controllers/estateController.js
const estateService = require('../services/estateService');

exports.createEstate = async (req, res) => {
    try {
        const newEstate = await estateService.createEstate(req.body);
        res.status(201).json(newEstate);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllEstates = async (req, res) => {
    try {
        const estates = await estateService.getAllEstates();
        res.json(estates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getEstateById = async (req, res) => {
    try {
        const estate = await estateService.getEstateById(req.params.id);
        if (!estate) return res.status(404).json({ error: 'Estate not found' });
        res.json(estate);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};