const User = require('../models/User');

// @desc    Get all users for sidebar
// @route   GET /api/users
// @access  Private
const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    // Get all users except logged in user
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select('-password');
    res.json(filteredUsers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUsersForSidebar,
};
