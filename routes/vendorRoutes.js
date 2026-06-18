const express = require('express');
const router = express.Router();
const { createVendorProfile } = require('../controllers/vendorController');
const auth = require('../middleware/authMiddleware');
const checkRole = require('../middleware/roleMiddleware');

router.post('/profile', auth, checkRole('vendor'), createVendorProfile);

module.exports = router;