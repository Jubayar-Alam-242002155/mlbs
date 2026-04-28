/* ========================================
   BASES SERVICE - Database Operations
   Learn: Async/await, SQL queries in Node.js
   ======================================== */

const db = require('../config/database');

// Get all bases with unit count
async function getAllBases() {
    try {
        const sql = `
            SELECT 
                bases.base_id,
                bases.base_name,
                bases.location,
                bases.commander,
                bases.personnel_strength,
                COUNT(units.unit_id) as unit_count
            FROM bases
            LEFT JOIN units ON bases.base_id = units.base_id
            GROUP BY bases.base_id
            ORDER BY bases.base_name;
        `;
        
        const bases = await db.query(sql);
        return bases;
    } catch (error) {
        console.error('Error getting bases:', error);
        throw error;
    }
}

async function getBaseCount() {
    try {
        const sql = `SELECT COUNT(*) AS count FROM bases;`;
        const result = await db.query(sql);
        return result[0]?.count || 0;
    } catch (error) {
        console.error('Error counting bases:', error);
        throw error;
    }
}

// Get single base with its units
async function getBaseById(baseId) {
    try {
        const sql = `
            SELECT * FROM bases WHERE base_id = ?;
        `;
        
        const bases = await db.query(sql, [baseId]);
        return bases[0] || null;
    } catch (error) {
        console.error('Error getting base:', error);
        throw error;
    }
}

// Get all units at a base
async function getUnitsAtBase(baseId) {
    try {
        const sql = `
            SELECT * FROM units 
            WHERE base_id = ?
            ORDER BY unit_name;
        `;
        
        const units = await db.query(sql, [baseId]);
        return units;
    } catch (error) {
        console.error('Error getting units at base:', error);
        throw error;
    }
}

// Create new base
async function createBase(baseName, location, commander, personnelStrength) {
    try {
        const sql = `
            INSERT INTO bases (base_name, location, commander, personnel_strength)
            VALUES (?, ?, ?, ?);
        `;
        
        const result = await db.query(sql, [baseName, location, commander, personnelStrength]);
        return {
            base_id: result.insertId,
            base_name: baseName,
            location: location,
            commander: commander,
            personnel_strength: personnelStrength
        };
    } catch (error) {
        console.error('Error creating base:', error);
        throw error;
    }
}

// Update base
async function updateBase(baseId, baseName, location, commander, personnelStrength) {
    try {
        const sql = `
            UPDATE bases 
            SET base_name = ?, location = ?, commander = ?, personnel_strength = ?
            WHERE base_id = ?;
        `;
        
        const result = await db.query(sql, [baseName, location, commander, personnelStrength, baseId]);
        return result;
    } catch (error) {
        console.error('Error updating base:', error);
        throw error;
    }
}

// Delete base
async function deleteBase(baseId) {
    try {
        const sql = `DELETE FROM bases WHERE base_id = ?;`;
        const result = await db.query(sql, [baseId]);
        return result;
    } catch (error) {
        console.error('Error deleting base:', error);
        throw error;
    }
}

async function getBasesByLocations(locations) {
    try {
        const placeholders = locations.map(() => '?').join(',');
        const sql = `
            SELECT 
                bases.base_id,
                bases.base_name,
                bases.location,
                bases.commander,
                bases.personnel_strength,
                COUNT(units.unit_id) as unit_count
            FROM bases
            LEFT JOIN units ON bases.base_id = units.base_id
            WHERE bases.location IN (${placeholders})
            GROUP BY bases.base_id
            ORDER BY bases.base_name;
        `;
        
        return await db.query(sql, locations);
    } catch (error) {
        console.error('Error filtering bases by location:', error);
        throw error;
    }
}

async function searchBasesByName(keyword) {
    try {
        const sql = `
            SELECT 
                bases.base_id,
                bases.base_name,
                bases.location,
                bases.commander,
                bases.personnel_strength,
                COUNT(units.unit_id) as unit_count
            FROM bases
            LEFT JOIN units ON bases.base_id = units.base_id
            WHERE bases.base_name LIKE ? OR bases.location LIKE ?
            GROUP BY bases.base_id
            ORDER BY bases.base_name;
        `;
        
        return await db.query(sql, [`%${keyword}%`, `%${keyword}%`]);
    } catch (error) {
        console.error('Error searching bases:', error);
        throw error;
    }
}

module.exports = {
    getAllBases,
    getBaseCount,
    getBaseById,
    getUnitsAtBase,
    createBase,
    updateBase,
    deleteBase,
    getBasesByLocations,
    searchBasesByName
};
