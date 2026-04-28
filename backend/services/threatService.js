/* ========================================
   THREATS SERVICE - Database Operations
   ======================================== */

const db = require('../config/database');

async function getAllThreats() {
    try {
        const sql = `
            SELECT 
                threats.threat_id,
                threats.threat_type,
                threats.threat_level,
                threats.location,
                threats.status,
                threats.description,
                bases.base_name,
                bases.base_id
            FROM threats
            LEFT JOIN bases ON threats.base_id = bases.base_id
            ORDER BY 
                CASE 
                    WHEN threats.threat_level = 'Critical' THEN 1
                    WHEN threats.threat_level = 'High' THEN 2
                    WHEN threats.threat_level = 'Medium' THEN 3
                    ELSE 4
                END,
                threats.reported_date DESC;
        `;
        
        return await db.query(sql);
    } catch (error) {
        console.error('Error getting threats:', error);
        throw error;
    }
}

async function getCriticalThreats() {
    try {
        const sql = `
            SELECT * FROM threats
            WHERE threat_level IN ('High', 'Critical')
            AND status != 'Resolved'
            ORDER BY threat_level DESC;
        `;
        
        return await db.query(sql);
    } catch (error) {
        console.error('Error getting critical threats:', error);
        throw error;
    }
}

async function searchThreatsByType(keyword) {
    try {
        const sql = `
            SELECT 
                threats.threat_id,
                threats.threat_type,
                threats.threat_level,
                threats.location,
                threats.status,
                bases.base_name
            FROM threats
            LEFT JOIN bases ON threats.base_id = bases.base_id
            WHERE threats.threat_type LIKE ?
            ORDER BY threats.threat_level DESC;
        `;
        
        return await db.query(sql, [`%${keyword}%`]);
    } catch (error) {
        console.error('Error searching threats:', error);
        throw error;
    }
}

async function getThreatsByLevel(levels = ['High', 'Critical']) {
    try {
        const placeholders = levels.map(() => '?').join(',');
        const sql = `
            SELECT * FROM threats
            WHERE threat_level IN (${placeholders})
            ORDER BY threat_level DESC, reported_date DESC;
        `;
        
        return await db.query(sql, levels);
    } catch (error) {
        console.error('Error filtering threats by level:', error);
        throw error;
    }
}

module.exports = {
    getAllThreats,
    getCriticalThreats,
    searchThreatsByType,
    getThreatsByLevel
};
