const mongoose = require('mongoose');

const WorkerSchema = new mongoose.Schema({
  estate: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Estate', 
    required: true 
  },
  name: { type: String, required: true },
  phone: String,
  
  // Current active wage
  dailyWage: { type: Number, required: true, default: 0 },
  
  // --- NEW FIELD: Wage History ---
  wageHistory: [{
    wage: Number,
    date: { type: Date, default: Date.now } // The date this wage was set
  }],
  // -------------------------------

  currentBalance: { type: Number, default: 0 },
  loanHistory: [ /* ... existing loan schema ... */ ]
}, { timestamps: true });

module.exports = mongoose.model('Worker', WorkerSchema);