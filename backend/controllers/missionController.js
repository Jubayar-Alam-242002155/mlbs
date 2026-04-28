/* ========================================
   MISSIONS CONTROLLER - Missions endpoints
   ======================================== */

const missionService = require('../services/missionService');

async function getAllMissions(req, res) {
    try {
        const missions = await missionService.getAllMissions();
        res.json(missions);
    } catch (error) {
        console.error('Error in getAllMissions:', error);
        res.status(500).json({ error: 'Failed to get missions', details: error.message });
    }
}

async function getRecentMissions(req, res) {
    try {
        const missions = await missionService.getRecentMissions(10);
        res.json(missions);
    } catch (error) {
        console.error('Error in getRecentMissions:', error);
        res.status(500).json({ error: 'Failed to get missions', details: error.message });
    }
}

async function createMission(req, res) {
    try {
        const { mission_name, objective, status, priority, start_date, end_date, assigned_unit_id } = req.body;
        
        if (!mission_name) {
            return res.status(400).json({ error: 'mission_name is required' });
        }
        
        const newMission = await missionService.createMission(mission_name, objective, status, priority, start_date, end_date, assigned_unit_id);
        res.status(201).json(newMission);
    } catch (error) {
        console.error('Error in createMission:', error);
        res.status(500).json({ error: 'Failed to create mission', details: error.message });
    }
}

async function updateMission(req, res) {
    try {
        const { id } = req.params;
        const { mission_name, objective, status, priority, start_date, end_date, assigned_unit_id } = req.body;

        if (!mission_name) {
            return res.status(400).json({ error: 'mission_name is required' });
        }

        await missionService.updateMission(id, mission_name, objective, status, priority, start_date, end_date, assigned_unit_id);
        res.json({ message: 'Mission updated successfully' });
    } catch (error) {
        console.error('Error in updateMission:', error);
        res.status(500).json({ error: 'Failed to update mission', details: error.message });
    }
}

async function deleteMission(req, res) {
    try {
        const { id } = req.params;
        await missionService.deleteMission(id);
        res.json({ message: 'Mission deleted successfully' });
    } catch (error) {
        console.error('Error in deleteMission:', error);
        res.status(500).json({ error: 'Failed to delete mission', details: error.message });
    }
}

async function getMissionsByDateRange(req, res) {
    try {
        const { startDate, endDate } = req.query;
        if (!startDate || !endDate) {
            return res.status(400).json({ error: 'startDate and endDate parameters are required' });
        }
        const missions = await missionService.getMissionsByDateRange(startDate, endDate);
        res.json(missions);
    } catch (error) {
        console.error('Error in getMissionsByDateRange:', error);
        res.status(500).json({ error: 'Failed to filter missions by date', details: error.message });
    }
}

async function searchMissionsByKeyword(req, res) {
    try {
        const { keyword } = req.query;
        if (!keyword) {
            return res.status(400).json({ error: 'keyword parameter is required' });
        }
        const missions = await missionService.searchMissions(keyword);
        res.json(missions);
    } catch (error) {
        console.error('Error in searchMissionsByKeyword:', error);
        res.status(500).json({ error: 'Failed to search missions', details: error.message });
    }
}

async function filterByPriority(req, res) {
    try {
        const { priorities } = req.query;
        const priorityArray = priorities ? priorities.split(',') : ['High', 'Critical'];
        const missions = await missionService.getMissionsByPriority(priorityArray);
        res.json(missions);
    } catch (error) {
        console.error('Error in filterByPriority:', error);
        res.status(500).json({ error: 'Failed to filter missions', details: error.message });
    }
}

module.exports = {
    getAllMissions,
    getRecentMissions,
    createMission,
    updateMission,
    deleteMission,
    getMissionsByDateRange,
    searchMissionsByKeyword,
    filterByPriority
};
