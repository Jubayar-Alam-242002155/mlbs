/* ========================================
   MISSIONS SERVICE - Database Operations
   ======================================== */

const db = require('../config/database');

async function getAllMissions() {
    try {
        const sql = `
            SELECT 
                missions.mission_id,
                missions.mission_name,
                missions.objective,
                missions.status,
                missions.priority,
                missions.start_date,
                missions.end_date,
                units.unit_name,
                units.unit_id
            FROM missions
            LEFT JOIN units ON missions.assigned_unit_id = units.unit_id
            ORDER BY missions.start_date DESC;
        `;
        
        return await db.query(sql);
    } catch (error) {
        console.error('Error getting missions:', error);
        throw error;
    }
}

async function getRecentMissions(limit = 5) {
    try {
        const sql = `
            SELECT 
                missions.mission_id,
                missions.mission_name,
                missions.status,
                missions.priority,
                missions.start_date
            FROM missions
            ORDER BY missions.start_date DESC
            LIMIT ?;
        `;
        
        return await db.query(sql, [limit]);
    } catch (error) {
        console.error('Error getting recent missions:', error);
        throw error;
    }
}

async function getInProgressMissionCount() {
    try {
        const sql = `SELECT COUNT(*) AS count FROM missions WHERE status = 'In Progress';`;
        const result = await db.query(sql);
        return result[0]?.count || 0;
    } catch (error) {
        console.error('Error counting in-progress missions:', error);
        throw error;
    }
}

async function createMission(missionName, objective, status, priority, startDate, endDate, assignedUnitId) {
    try {
        const sql = `
            INSERT INTO missions (mission_name, objective, status, priority, start_date, end_date, assigned_unit_id)
            VALUES (?, ?, ?, ?, ?, ?, ?);
        `;
        
        const result = await db.query(sql, [missionName, objective, status, priority, startDate, endDate, assignedUnitId]);
        return { mission_id: result.insertId, mission_name: missionName };
    } catch (error) {
        console.error('Error creating mission:', error);
        throw error;
    }
}

async function updateMission(missionId, missionName, objective, status, priority, startDate, endDate, assignedUnitId) {
    try {
        const sql = `
            UPDATE missions
            SET mission_name = ?, objective = ?, status = ?, priority = ?, start_date = ?, end_date = ?, assigned_unit_id = ?
            WHERE mission_id = ?;
        `;
        return await db.query(sql, [missionName, objective, status, priority, startDate, endDate, assignedUnitId, missionId]);
    } catch (error) {
        console.error('Error updating mission:', error);
        throw error;
    }
}

async function deleteMission(missionId) {
    try {
        const sql = `DELETE FROM missions WHERE mission_id = ?;`;
        return await db.query(sql, [missionId]);
    } catch (error) {
        console.error('Error deleting mission:', error);
        throw error;
    }
}

async function getMissionsByDateRange(startDate, endDate) {
    try {
        const sql = `
            SELECT 
                missions.mission_id,
                missions.mission_name,
                missions.objective,
                missions.status,
                missions.priority,
                missions.start_date,
                missions.end_date,
                units.unit_name
            FROM missions
            LEFT JOIN units ON missions.assigned_unit_id = units.unit_id
            WHERE missions.start_date BETWEEN ? AND ?
            ORDER BY missions.start_date DESC;
        `;
        
        return await db.query(sql, [startDate, endDate]);
    } catch (error) {
        console.error('Error filtering missions by date:', error);
        throw error;
    }
}

async function searchMissions(keyword) {
    try {
        const sql = `
            SELECT 
                missions.mission_id,
                missions.mission_name,
                missions.objective,
                missions.status,
                missions.priority,
                missions.start_date,
                missions.end_date,
                units.unit_name
            FROM missions
            LEFT JOIN units ON missions.assigned_unit_id = units.unit_id
            WHERE missions.mission_name LIKE ? OR missions.objective LIKE ?
            ORDER BY missions.start_date DESC;
        `;
        
        return await db.query(sql, [`%${keyword}%`, `%${keyword}%`]);
    } catch (error) {
        console.error('Error searching missions:', error);
        throw error;
    }
}

async function getMissionsByPriority(priorities = ['High', 'Critical']) {
    try {
        const placeholders = priorities.map(() => '?').join(',');
        const sql = `
            SELECT 
                missions.mission_id,
                missions.mission_name,
                missions.objective,
                missions.status,
                missions.priority,
                missions.start_date,
                units.unit_name
            FROM missions
            LEFT JOIN units ON missions.assigned_unit_id = units.unit_id
            WHERE missions.priority IN (${placeholders})
            ORDER BY missions.priority DESC, missions.start_date DESC;
        `;
        
        return await db.query(sql, priorities);
    } catch (error) {
        console.error('Error filtering missions by priority:', error);
        throw error;
    }
}

module.exports = {
    getAllMissions,
    getRecentMissions,
    getInProgressMissionCount,
    createMission,
    updateMission,
    deleteMission,
    getMissionsByDateRange,
    searchMissions,
    getMissionsByPriority
};
