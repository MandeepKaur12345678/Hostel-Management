const mongoose = require('mongoose');

const FeeSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: [true, 'Please add fee amount']
  },
  dueDate: {
    type: Date,
    required: [true, 'Please add due date']
  },
  paidDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['pending', 'paid', 'overdue'],
    default: 'pending'
  },
  semester: {
    type: String,
    required: [true, 'Please add semester']
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'online', 'card', ''],
    default: ''
  },
  transactionId: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Fee', FeeSchema);