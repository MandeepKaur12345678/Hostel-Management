const Fee = require('../models/Fee');
const User = require('../models/User');

// @desc    Create fee record
// @route   POST /api/fees
// @access  Private/Admin
const createFee = async (req, res) => {
  try {
    const { studentId, amount, dueDate, semester } = req.body;

    const fee = await Fee.create({
      student: studentId,
      amount,
      dueDate,
      semester,
      status: 'pending'
    });

    await fee.populate('student', 'name email phone room');
    
    res.status(201).json(fee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get student's fees
// @route   GET /api/fees/student
// @access  Private
const getStudentFees = async (req, res) => {
  try {
    const fees = await Fee.find({ student: req.user.id })
      .populate('student', 'name email phone room')
      .sort({ dueDate: 1 });

    res.json(fees);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all fees (Admin)
// @route   GET /api/fees
// @access  Private/Admin
const getAllFees = async (req, res) => {
  try {
    const fees = await Fee.find()
      .populate('student', 'name email phone room course year')
      .sort({ dueDate: 1 });

    res.json(fees);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update fee payment status
// @route   PUT /api/fees/:id/pay
// @access  Private
const updateFeePayment = async (req, res) => {
  try {
    const { paymentMethod, transactionId } = req.body;

    const fee = await Fee.findById(req.params.id);
    
    if (!fee) {
      return res.status(404).json({ message: 'Fee record not found' });
    }

    // Check if fee belongs to student or admin is updating
    if (fee.student.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    fee.status = 'paid';
    fee.paymentMethod = paymentMethod;
    fee.transactionId = transactionId;
    fee.paidDate = new Date();

    await fee.save();
    await fee.populate('student', 'name email phone room');
    
    res.json(fee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get fee statistics
// @route   GET /api/fees/statistics
// @access  Private/Admin
const getFeeStatistics = async (req, res) => {
  try {
    const totalFees = await Fee.countDocuments();
    const paidFees = await Fee.countDocuments({ status: 'paid' });
    const pendingFees = await Fee.countDocuments({ status: 'pending' });
    const totalAmount = await Fee.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const paidAmount = await Fee.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.json({
      totalFees,
      paidFees,
      pendingFees,
      totalAmount: totalAmount[0]?.total || 0,
      paidAmount: paidAmount[0]?.total || 0
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createFee,
  getStudentFees,
  getAllFees,
  updateFeePayment,
  getFeeStatistics
};