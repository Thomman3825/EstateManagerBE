// src/models/Estate.js
const mongoose = require('mongoose');

const EstateSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "Kottayam Estate"
  location: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Estate', EstateSchema);