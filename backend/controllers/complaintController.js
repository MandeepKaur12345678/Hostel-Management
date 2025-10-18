const Complaint = require('../models/Complaint');

// @desc    Create new complaint
// @route   POST /api/complaints
// @access  Private
const createComplaint = async (req, res) => {
  try {
    const { title, description, category, room, priority } = req.body;

    const complaint = await Complaint.create({
      student: req.user.id,
      title,
      description, 
      category,
      room,
      priority,
      status: 'pending'
    });

    // Populate student details
    await complaint.populate('student', 'name email phone');
    
    res.status(201).json(complaint);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get user's complaints
// @route   GET /api/complaints
// @access  Private
const getUserComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ student: req.user.id })
      .populate('student', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all complaints (Admin)
// @route   GET /api/complaints/all
// @access  Private/Admin
const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate('student', 'name email phone room')
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
// @access  Private/Admin
const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const complaint = await Complaint.findById(req.params.id);
    
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = status;
    await complaint.save();

    await complaint.populate('student', 'name email phone');
    
    res.json(complaint);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createComplaint,
  getUserComplaints,
  getAllComplaints,
  updateComplaintStatus
};