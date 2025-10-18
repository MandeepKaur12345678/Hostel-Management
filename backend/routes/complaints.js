const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getUserComplaints,
  getAllComplaints,
  updateComplaintStatus
} = require('../controllers/complaintController');
const { protect, admin } = require('../middleware/auth');

// Student routes
router.post('/', protect, createComplaint);
router.get('/', protect, getUserComplaints);

// Admin routes  
router.get('/all', protect, admin, getAllComplaints);
router.put('/:id', protect, admin, updateComplaintStatus);

module.exports = router;