/* ========================================
   SUPPLIES ROUTES
   ======================================== */

const express = require('express');
const router = express.Router();
const supplyController = require('../controllers/supplyController');

router.get('/', supplyController.getAllSupplies);
router.get('/category/:category', supplyController.getSuppliesByCategory);
router.get('/low-stock', supplyController.getLowStockItems);
router.get('/search', supplyController.searchSupplies);
router.get('/range', supplyController.filterByQuantityRange);

module.exports = router;
