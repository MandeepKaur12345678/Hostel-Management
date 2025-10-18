const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import models
require('./models/User');
require('./models/Complaint');
require('./models/Room');
require('./models/Fee');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.log('❌ MongoDB Connection Error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/complaints', require('./routes/complaints')); // Complaint routes added
app.use('/api/fees', require('./routes/fees')); // ← Ye line add karein
app.use('/api/admin', require('./routes/admin')); // ← Ye line add karein

// Test Route
app.get('/', (req, res) => {
  res.json({ 
    message: '🏠 Hostel Management API is Running!',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🔐 Authentication routes available at http://localhost:${PORT}/api/auth`);
  console.log(`⚡ Complaint routes available at http://localhost:${PORT}/api/complaints`);
});