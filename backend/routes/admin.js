const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllStudents,
  getAllComplaints,
  updateComplaintStatus,
  createRoom,
  getAllRooms,
  assignRoomToStudent
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

// All routes are protected and admin only
router.get('/dashboard', protect, admin, getDashboardStats);
router.get('/students', protect, admin, getAllStudents);
router.get('/complaints', protect, admin, getAllComplaints);
router.put('/complaints/:id', protect, admin, updateComplaintStatus);
router.post('/rooms', protect, admin, createRoom);
router.get('/rooms', protect, admin, getAllRooms);
router.put('/rooms/:id/assign', protect, admin, assignRoomToStudent);

module.exports = router;