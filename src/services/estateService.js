// src/services/estateService.js
const Estate = require('../models/Estates');

exports.createEstate = async (data) => {
    // You could add logic here (e.g., check if estate name already exists)
    return await Estate.create(data);
};

exports.getAllEstates = async () => {
    return await Estate.find();
};

exports.getEstateById = async (id) => {
    return await Estate.findById(id);
};