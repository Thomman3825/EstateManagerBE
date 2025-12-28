const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
  estate: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Estate', 
    required: true 
  },
  date: { type: Date, default: Date.now },
  amount: { type: Number, required: true },
  description: String,
  
  // --- UPDATED FIELDS ---
  
  // Distinguish between General expenses and Worker Wages
  type: { 
    type: String, 
    enum: ['GENERAL', 'WAGE'], 
    default: 'GENERAL' 
  },

  // This was missing and caused the populate error
  workerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Worker' 
  },

  // Specific fields for Wage entries
  daysWorked: Number,
  deductionAmount: Number,

  // Made category optional because Wages might not have a generic category
  category: { type: String },

  // Keep your existing fields if you use them for other logic
  weekNumber: Number,
  month: String

}, { timestamps: true }); // Adds createdAt and updatedAt automatically

module.exports = mongoose.model('Expense', ExpenseSchema);