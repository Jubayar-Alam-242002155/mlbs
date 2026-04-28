/* ========================================
   MISSIONS ROUTES
   ======================================== */

const express = require('express');
const router = express.Router();
const missionController = require('../controllers/missionController');

router.get('/', missionController.getAllMissions);
router.get('/recent', missionController.getRecentMissions);
router.get('/search', missionController.searchMissionsByKeyword);
router.get('/date-range', missionController.getMissionsByDateRange);
router.get('/filter-by-priority', missionController.filterByPriority);
router.post('/', missionController.createMission);
router.put('/:id', missionController.updateMission);
router.delete('/:id', missionController.deleteMission);

module.exports = router;
