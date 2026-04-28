/* ========================================
   DASHBOARD ROUTES
   ======================================== */

const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

// GET dashboard summary
router.get('/summary', dashboardController.getDashboardSummary);

module.exports = router;
