const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getMe,
  createAdmin,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);  // ← Ye line MUST exist
router.post('/create-admin', createAdmin); // Temporary route for admin creation

// Protected routes
router.get('/me', protect, getMe);

module.exports = router;