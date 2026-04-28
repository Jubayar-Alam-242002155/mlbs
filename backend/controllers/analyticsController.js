/* ========================================
   ANALYTICS CONTROLLER - Analytics endpoints
   ======================================== */

const analyticsService = require('../services/analyticsService');

async function getAnalyticsSummary(req, res) {
    try {
        const [baseSummary, unitSummary, missionSummary, supplySummary, threatSummary, unitsPerBase, missionsPerUnit] = await Promise.all([
            analyticsService.getBaseSummary(),
            analyticsService.getUnitSummary(),
            analyticsService.getMissionSummary(),
            analyticsService.getSupplySummary(),
            analyticsService.getThreatSummary(),
            analyticsService.getUnitsPerBase(),
            analyticsService.getMissionsPerUnit()
        ]);

        res.json({
            baseSummary,
            unitSummary,
            missionSummary,
            supplySummary,
            threatSummary,
            unitsPerBase,
            missionsPerUnit
        });
    } catch (error) {
        console.error('Error in getAnalyticsSummary:', error);
        res.status(500).json({ error: 'Failed to get analytics summary', details: error.message });
    }
}

// Get units filtered by personnel strength range using BETWEEN
async function getUnitsByStrengthRange(req, res) {
    try {
        const { minStrength, maxStrength } = req.query;
        if (!minStrength || !maxStrength) {
            return res.status(400).json({ error: 'minStrength and maxStrength parameters are required' });
        }
        const units = await analyticsService.getUnitsByPersonnelRange(Number(minStrength), Number(maxStrength));
        res.json(units);
    } catch (error) {
        console.error('Error in getUnitsByStrengthRange:', error);
        res.status(500).json({ error: 'Failed to get units by strength range', details: error.message });
    }
}

// Get mission statistics with string functions CONCAT, UPPER
async function getMissionStats(req, res) {
    try {
        const stats = await analyticsService.getMissionStatistics();
        res.json(stats);
    } catch (error) {
        console.error('Error in getMissionStats:', error);
        res.status(500).json({ error: 'Failed to get mission statistics', details: error.message });
    }
}

// Get base and supply metrics with string functions
async function getSupplyMetrics(req, res) {
    try {
        const metrics = await analyticsService.getBaseSupplyMetrics();
        res.json(metrics);
    } catch (error) {
        console.error('Error in getSupplyMetrics:', error);
        res.status(500).json({ error: 'Failed to get supply metrics', details: error.message });
    }
}

// ========================================
// TRIGGER-BASED ANALYTICS ENDPOINTS
// ========================================

// Get supply alerts triggered by low stock events
async function getSupplyAlerts(req, res) {
    try {
        const alerts = await analyticsService.getSupplyAlerts();
        res.json(alerts);
    } catch (error) {
        console.error('Error in getSupplyAlerts:', error);
        res.status(500).json({ error: 'Failed to get supply alerts', details: error.message });
    }
}

// Get recent supply alerts from past N days
async function getRecentSupplyAlerts(req, res) {
    try {
        const { days = 7 } = req.query;
        const alerts = await analyticsService.getRecentSupplyAlerts(Number(days));
        res.json(alerts);
    } catch (error) {
        console.error('Error in getRecentSupplyAlerts:', error);
        res.status(500).json({ error: 'Failed to get recent supply alerts', details: error.message });
    }
}

// Get mission change history
async function getMissionChanges(req, res) {
    try {
        const changes = await analyticsService.getMissionChanges();
        res.json(changes);
    } catch (error) {
        console.error('Error in getMissionChanges:', error);
        res.status(500).json({ error: 'Failed to get mission changes', details: error.message });
    }
}

// Get threat escalations (when threats upgraded to High/Critical)
async function getThreatEscalations(req, res) {
    try {
        const escalations = await analyticsService.getThreatEscalations();
        res.json(escalations);
    } catch (error) {
        console.error('Error in getThreatEscalations:', error);
        res.status(500).json({ error: 'Failed to get threat escalations', details: error.message });
    }
}

// Get all threat history
async function getThreatHistory(req, res) {
    try {
        const history = await analyticsService.getThreatHistory();
        res.json(history);
    } catch (error) {
        console.error('Error in getThreatHistory:', error);
        res.status(500).json({ error: 'Failed to get threat history', details: error.message });
    }
}

// Get audit summary dashboard (count of all triggered events)
async function getAuditSummary(req, res) {
    try {
        const summary = await analyticsService.getAuditSummary();
        res.json(summary);
    } catch (error) {
        console.error('Error in getAuditSummary:', error);
        res.status(500).json({ error: 'Failed to get audit summary', details: error.message });
    }
}

module.exports = {
    getAnalyticsSummary,
    getUnitsByStrengthRange,
    getMissionStats,
    getSupplyMetrics,
    getSupplyAlerts,
    getRecentSupplyAlerts,
    getMissionChanges,
    getThreatEscalations,
    getThreatHistory,
    getAuditSummary
};
