const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please add a complaint title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a complaint description']
  },
  category: {
    type: String,
    enum: ['electrical', 'plumbing', 'furniture', 'cleaning', 'other'],
    default: 'other'
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'resolved'],
    default: 'pending'
  },
  image: {
    type: String,
    default: ''
  },
  room: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Complaint', ComplaintSchema);