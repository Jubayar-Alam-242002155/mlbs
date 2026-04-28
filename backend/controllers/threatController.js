/* ========================================
   THREATS CONTROLLER - Threats endpoints
   ======================================== */

const threatService = require('../services/threatService');

async function getAllThreats(req, res) {
    try {
        const threats = await threatService.getAllThreats();
        res.json(threats);
    } catch (error) {
        console.error('Error in getAllThreats:', error);
        res.status(500).json({ error: 'Failed to get threats', details: error.message });
    }
}

async function getCriticalThreats(req, res) {
    try {
        const threats = await threatService.getCriticalThreats();
        res.json(threats);
    } catch (error) {
        console.error('Error in getCriticalThreats:', error);
        res.status(500).json({ error: 'Failed to get critical threats', details: error.message });
    }
}

async function searchThreats(req, res) {
    try {
        const { keyword } = req.query;
        if (!keyword) {
            return res.status(400).json({ error: 'keyword parameter is required' });
        }
        const threats = await threatService.searchThreatsByType(keyword);
        res.json(threats);
    } catch (error) {
        console.error('Error in searchThreats:', error);
        res.status(500).json({ error: 'Failed to search threats', details: error.message });
    }
}

async function filterByLevel(req, res) {
    try {
        const { levels } = req.query;
        const levelArray = levels ? levels.split(',') : ['High', 'Critical'];
        const threats = await threatService.getThreatsByLevel(levelArray);
        res.json(threats);
    } catch (error) {
        console.error('Error in filterByLevel:', error);
        res.status(500).json({ error: 'Failed to filter threats', details: error.message });
    }
}

module.exports = {
    getAllThreats,
    getCriticalThreats,
    searchThreats,
    filterByLevel
};
