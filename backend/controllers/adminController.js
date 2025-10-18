const User = require('../models/User');
const Complaint = require('../models/Complaint');
const Fee = require('../models/Fee');
const Room = require('../models/Room');

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalComplaints = await Complaint.countDocuments();
    const pendingComplaints = await Complaint.countDocuments({ status: 'pending' });
    const totalFees = await Fee.countDocuments();
    const pendingFees = await Fee.countDocuments({ status: 'pending' });
    
    // Recent complaints
    const recentComplaints = await Complaint.find()
      .populate('student', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    // Fee statistics
    const feeStats = await Fee.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' }
        }
      }
    ]);

    res.json({
      totalStudents,
      totalComplaints,
      pendingComplaints,
      totalFees,
      pendingFees,
      recentComplaints,
      feeStats
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all students
// @route   GET /api/admin/students
// @access  Private/Admin
const getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.json(students);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all complaints
// @route   GET /api/admin/complaints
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
// @route   PUT /api/admin/complaints/:id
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

// @desc    Create room
// @route   POST /api/admin/rooms
// @access  Private/Admin
const createRoom = async (req, res) => {
  try {
    const { roomNo, floor, capacity, amenities, rent } = req.body;

    const room = await Room.create({
      roomNo,
      floor,
      capacity,
      amenities,
      rent,
      status: 'available'
    });

    res.status(201).json(room);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all rooms
// @route   GET /api/admin/rooms
// @access  Private/Admin
const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find()
      .populate('students', 'name email phone course year')
      .sort({ roomNo: 1 });

    res.json(rooms);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Assign room to student
// @route   PUT /api/admin/rooms/:id/assign
// @access  Private/Admin
const assignRoomToStudent = async (req, res) => {
  try {
    const { studentId } = req.body;

    const room = await Room.findById(req.params.id);
    const student = await User.findById(studentId);

    if (!room || !student) {
      return res.status(404).json({ message: 'Room or student not found' });
    }

    if (room.currentOccupancy >= room.capacity) {
      return res.status(400).json({ message: 'Room is already full' });
    }

    // Add student to room
    if (!room.students.includes(studentId)) {
      room.students.push(studentId);
      room.currentOccupancy += 1;
      
      if (room.currentOccupancy >= room.capacity) {
        room.status = 'occupied';
      }
    }

    // Update student's room
    student.room = room.roomNo;

    await room.save();
    await student.save();

    await room.populate('students', 'name email phone course year');
    
    res.json(room);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getDashboardStats,
  getAllStudents,
  getAllComplaints,
  updateComplaintStatus,
  createRoom,
  getAllRooms,
  assignRoomToStudent
};