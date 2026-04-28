/* ========================================
   DASHBOARD CONTROLLER - Dashboard endpoints
   ======================================== */

const baseService = require('../services/baseService');
const unitService = require('../services/unitService');
const missionService = require('../services/missionService');
const supplyService = require('../services/supplyService');
const threatService = require('../services/threatService');

// Get dashboard summary
async function getDashboardSummary(req, res) {
    try {
        const [totalBases, totalUnits, activeMissions, totalSupplies] = await Promise.all([
            baseService.getBaseCount(),
            unitService.getUnitCount(),
            missionService.getInProgressMissionCount(),
            supplyService.getSupplyCount()
        ]);

        const recentMissions = await missionService.getRecentMissions(5);
        const criticalThreats = await threatService.getCriticalThreats();

        res.json({
            summary: {
                totalBases,
                totalUnits,
                activeMissions,
                totalSupplies
            },
            recentMissions,
            criticalThreats
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).json({ error: 'Failed to get dashboard data', details: error.message });
    }
}

module.exports = {
    getDashboardSummary
};
