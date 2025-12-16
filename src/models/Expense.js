const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
  estate: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Estate', 
    required: true 
  },
  date: { type: Date, default: Date.now },
  category: { type: String, required: true },
  amount: { type: Number, required: true },
  description: String,
  weekNumber: Number,
  month: String
});

module.exports = mongoose.model('Expense', ExpenseSchema);