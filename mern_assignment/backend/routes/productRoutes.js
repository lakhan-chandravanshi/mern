const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createProduct, updateProduct } = require('../controllers/productController');

router.post('/', auth, createProduct);
router.put('/:id', auth, updateProduct);

module.exports = router;
