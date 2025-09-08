const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createShop, updateShop, getAllShopsWithProducts } = require('../controllers/shopController');

router.post('/', auth, createShop);
router.put('/:id', auth, updateShop);
router.get('/', getAllShopsWithProducts);

module.exports = router;
