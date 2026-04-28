/* ========================================
   SUPPLIES SERVICE - Database Operations
   ======================================== */

const db = require('../config/database');

async function getAllSupplies() {
    try {
        const sql = `
            SELECT 
                supplies.supply_id,
                supplies.item_name,
                supplies.category,
                supplies.quantity,
                supplies.unit_of_measurement,
                bases.base_name,
                bases.base_id,
                supplies.reorder_level
            FROM supplies
            LEFT JOIN bases ON supplies.base_id = bases.base_id
            ORDER BY supplies.category, supplies.item_name;
        `;
        
        return await db.query(sql);
    } catch (error) {
        console.error('Error getting supplies:', error);
        throw error;
    }
}

async function getSupplyCount() {
    try {
        const sql = `SELECT COUNT(*) AS count FROM supplies;`;
        const result = await db.query(sql);
        return result[0]?.count || 0;
    } catch (error) {
        console.error('Error counting supplies:', error);
        throw error;
    }
}

async function getSuppliesByCategory(category) {
    try {
        const sql = `
            SELECT * FROM supplies 
            WHERE category = ?
            ORDER BY item_name;
        `;
        
        return await db.query(sql, [category]);
    } catch (error) {
        console.error('Error getting supplies by category:', error);
        throw error;
    }
}

async function getLowStockItems() {
    try {
        const sql = `
            SELECT * FROM supplies
            WHERE quantity <= reorder_level
            ORDER BY quantity;
        `;
        
        return await db.query(sql);
    } catch (error) {
        console.error('Error getting low stock items:', error);
        throw error;
    }
}

async function searchSuppliesByName(keyword) {
    try {
        const sql = `
            SELECT 
                supplies.supply_id,
                supplies.item_name,
                supplies.category,
                supplies.quantity,
                supplies.unit_of_measurement,
                bases.base_name,
                supplies.reorder_level
            FROM supplies
            LEFT JOIN bases ON supplies.base_id = bases.base_id
            WHERE supplies.item_name LIKE ?
            ORDER BY supplies.category, supplies.item_name;
        `;
        
        return await db.query(sql, [`%${keyword}%`]);
    } catch (error) {
        console.error('Error searching supplies:', error);
        throw error;
    }
}

async function getSuppliesByQuantityRange(minQty, maxQty) {
    try {
        const sql = `
            SELECT 
                supply_id,
                item_name,
                category,
                quantity,
                unit_of_measurement,
                reorder_level
            FROM supplies
            WHERE quantity BETWEEN ? AND ?
            ORDER BY quantity DESC;
        `;
        
        return await db.query(sql, [minQty, maxQty]);
    } catch (error) {
        console.error('Error filtering supplies by range:', error);
        throw error;
    }
}

module.exports = {
    getAllSupplies,
    getSupplyCount,
    getSuppliesByCategory,
    getLowStockItems,
    searchSuppliesByName,
    getSuppliesByQuantityRange
};
