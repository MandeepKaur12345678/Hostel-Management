const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
  roomNo: {
    type: String,
    required: [true, 'Please add room number'],
    unique: true,
    uppercase: true
  },
  floor: {
    type: String,
    required: [true, 'Please add floor number']
  },
  capacity: {
    type: Number,
    required: [true, 'Please add room capacity'],
    min: 1,
    max: 4
  },
  currentOccupancy: {
    type: Number,
    default: 0
  },
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  amenities: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['available', 'occupied', 'maintenance'],
    default: 'available'
  },
  rent: {
    type: Number,
    required: [true, 'Please add room rent']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Room', RoomSchema);