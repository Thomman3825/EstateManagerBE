const mongoose = require('mongoose');

const SaleItemSchema = new mongoose.Schema({
  crop: { type: String, required: true }, // 'Rubber', 'Pepper', 'Cardamom', 'Custom'
  subType: String, // 'Sheet', 'Scrap', 'Dried', etc.
  weightKg: { type: Number, required: true },
  pricePerKg: { type: Number, required: true },
  lineTotal: { type: Number, required: true }
});

const SaleSchema = new mongoose.Schema({
  estate: { type: mongoose.Schema.Types.ObjectId, ref: 'Estate', required: true },
  date: { type: Date, default: Date.now },
  buyerName: String,
  items: [SaleItemSchema], // Array of items
  grandTotal: { type: Number, required: true }, // Sum of all line totals
  notes: String
});

module.exports = mongoose.model('Sale', SaleSchema);