/* ========================================
   THREATS ROUTES
   ======================================== */

const express = require('express');
const router = express.Router();
const threatController = require('../controllers/threatController');

router.get('/', threatController.getAllThreats);
router.get('/critical', threatController.getCriticalThreats);
router.get('/search', threatController.searchThreats);
router.get('/filter-by-level', threatController.filterByLevel);

module.exports = router;
