// src/models/Estate.js
const mongoose = require('mongoose');

const EstateSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true }, // e.g., "Kottayam Estate"
  location: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Estate', EstateSchema);