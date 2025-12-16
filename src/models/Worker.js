const mongoose = require('mongoose');

const WorkerSchema = new mongoose.Schema({
  estate: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Estate', 
    required: true // <--- CRITICAL: A worker must belong to an estate
  },
  name: { type: String, required: true },
  phone: String,
  dailyWage: { type: Number, required: true, default: 0 },
  currentBalance: { type: Number, default: 0 },
  loanHistory: [ /* ... same as before ... */ ]
});

module.exports = mongoose.model('Worker', WorkerSchema);