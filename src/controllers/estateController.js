const estateService = require('../services/estateService');

exports.createEstate = async (req, res) => {
    try {
        // req.user.id comes from the Auth Middleware
        const estate = await estateService.createEstate(req.body, req.user.id);
        res.status(201).json(estate);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMyEstates = async (req, res) => {
    try {
        console.log("User id in getmyestaes",req.user.id)
        const estates = await estateService.getEstatesWithStats(req.user.id);
        console.log("Estaet res",estates)
        res.json(estates);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getEstateById = async (req, res) => {
    try {
        const estate = await estateService.getEstateById(req.params.id, req.user.id);
        res.json(estate);
    } catch (err) {
        const status = err.message.includes('not found') ? 404 : 500;
        res.status(status).json({ error: err.message });
    }
};