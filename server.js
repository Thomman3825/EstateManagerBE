// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Route Files
const workerRoutes = require('./src/routes/worker');
const expenseRoutes = require('./src/routes/expenseRoutes'); // (You would create this similarly)
// const reportRoutes = require('./src/routes/reportRoutes');   // (You would create this similarly)
const estateRoutes = require("./src/routes/estateRoutes");
const saleRoute = require('./src/routes/saleRoutes');
const authRoutes = require('./src/routes/authRoutes')
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('DB Error:', err));

// Routes Middleware
app.use('/api/auth', authRoutes);
app.use('/api/workers', workerRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/estates', estateRoutes);
app.use('/api/sales', saleRoute);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));