/* ========================================
   UNITS SERVICE - Database Operations
   ======================================== */

const db = require('../config/database');

async function getAllUnits() {
    try {
        const sql = `
            SELECT 
                units.unit_id,
                units.unit_name,
                units.base_id,
                bases.base_name,
                units.unit_type,
                units.personnel_strength,
                units.status
            FROM units
            LEFT JOIN bases ON units.base_id = bases.base_id
            ORDER BY units.unit_name;
        `;
        
        return await db.query(sql);
    } catch (error) {
        console.error('Error getting units:', error);
        throw error;
    }
}

async function getUnitCount() {
    try {
        const sql = `SELECT COUNT(*) AS count FROM units;`;
        const result = await db.query(sql);
        return result[0]?.count || 0;
    } catch (error) {
        console.error('Error counting units:', error);
        throw error;
    }
}

async function getUnitsByBase(baseId) {
    try {
        const sql = `
            SELECT * FROM units 
            WHERE base_id = ?
            ORDER BY unit_name;
        `;
        
        return await db.query(sql, [baseId]);
    } catch (error) {
        console.error('Error getting units by base:', error);
        throw error;
    }
}

async function createUnit(unitName, baseId, unitType, personnelStrength, status) {
    try {
        const sql = `
            INSERT INTO units (unit_name, base_id, unit_type, personnel_strength, status)
            VALUES (?, ?, ?, ?, ?);
        `;
        
        const result = await db.query(sql, [unitName, baseId, unitType, personnelStrength, status]);
        return { unit_id: result.insertId, unit_name: unitName };
    } catch (error) {
        console.error('Error creating unit:', error);
        throw error;
    }
}

async function updateUnit(unitId, unitName, baseId, unitType, personnelStrength, status) {
    try {
        const sql = `
            UPDATE units 
            SET unit_name = ?, base_id = ?, unit_type = ?, personnel_strength = ?, status = ?
            WHERE unit_id = ?;
        `;
        
        return await db.query(sql, [unitName, baseId, unitType, personnelStrength, status, unitId]);
    } catch (error) {
        console.error('Error updating unit:', error);
        throw error;
    }
}

async function deleteUnit(unitId) {
    try {
        const sql = `DELETE FROM units WHERE unit_id = ?;`;
        return await db.query(sql, [unitId]);
    } catch (error) {
        console.error('Error deleting unit:', error);
        throw error;
    }
}

module.exports = {
    getAllUnits,
    getUnitCount,
    getUnitsByBase,
    createUnit,
    updateUnit,
    deleteUnit
};
