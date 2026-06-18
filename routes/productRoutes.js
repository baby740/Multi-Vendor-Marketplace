const express = require('express');
const router = express.Router();
const { getProducts, createProduct } = require('../controllers/productController');
const auth = require('../middleware/authMiddleware');
const checkRole = require('../middleware/roleMiddleware');

router.get('/', getProducts);
router.post('/', auth, checkRole('vendor'), createProduct);

module.exports = router;