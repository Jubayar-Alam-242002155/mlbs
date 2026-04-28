/* ========================================
   ANALYTICS ROUTES
   ======================================== */

const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

router.get('/summary', analyticsController.getAnalyticsSummary);
router.get('/units-by-strength', analyticsController.getUnitsByStrengthRange);
router.get('/mission-stats', analyticsController.getMissionStats);
router.get('/supply-metrics', analyticsController.getSupplyMetrics);

// Trigger-based analytics routes
router.get('/supply-alerts', analyticsController.getSupplyAlerts);
router.get('/supply-alerts/recent', analyticsController.getRecentSupplyAlerts);
router.get('/mission-changes', analyticsController.getMissionChanges);
router.get('/threat-escalations', analyticsController.getThreatEscalations);
router.get('/threat-history', analyticsController.getThreatHistory);
router.get('/audit-summary', analyticsController.getAuditSummary);

module.exports = router;
