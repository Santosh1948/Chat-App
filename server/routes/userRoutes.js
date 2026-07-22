const express = require('express');
const { getUsersForSidebar } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getUsersForSidebar);

module.exports = router;
