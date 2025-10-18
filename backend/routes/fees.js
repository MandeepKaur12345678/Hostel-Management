const express = require('express');
const router = express.Router();
const {
  createFee,
  getStudentFees,
  getAllFees,
  updateFeePayment,
  getFeeStatistics
} = require('../controllers/feeController');
const { protect, admin } = require('../middleware/auth');

// Student routes
router.get('/student', protect, getStudentFees);
router.put('/:id/pay', protect, updateFeePayment);

// Admin routes
router.post('/', protect, admin, createFee);
router.get('/', protect, admin, getAllFees);
router.get('/statistics', protect, admin, getFeeStatistics);

module.exports = router;