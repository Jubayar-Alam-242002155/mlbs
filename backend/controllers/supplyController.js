/* ========================================
   SUPPLIES CONTROLLER - Supplies endpoints
   ======================================== */

const supplyService = require('../services/supplyService');

async function getAllSupplies(req, res) {
    try {
        const supplies = await supplyService.getAllSupplies();
        res.json(supplies);
    } catch (error) {
        console.error('Error in getAllSupplies:', error);
        res.status(500).json({ error: 'Failed to get supplies', details: error.message });
    }
}

async function getSuppliesByCategory(req, res) {
    try {
        const { category } = req.params;
        const supplies = await supplyService.getSuppliesByCategory(category);
        res.json(supplies);
    } catch (error) {
        console.error('Error in getSuppliesByCategory:', error);
        res.status(500).json({ error: 'Failed to get supplies', details: error.message });
    }
}

async function getLowStockItems(req, res) {
    try {
        const supplies = await supplyService.getLowStockItems();
        res.json(supplies);
    } catch (error) {
        console.error('Error in getLowStockItems:', error);
        res.status(500).json({ error: 'Failed to get low stock items', details: error.message });
    }
}

async function searchSupplies(req, res) {
    try {
        const { keyword } = req.query;
        if (!keyword) {
            return res.status(400).json({ error: 'keyword parameter is required' });
        }
        const supplies = await supplyService.searchSuppliesByName(keyword);
        res.json(supplies);
    } catch (error) {
        console.error('Error in searchSupplies:', error);
        res.status(500).json({ error: 'Failed to search supplies', details: error.message });
    }
}

async function filterByQuantityRange(req, res) {
    try {
        const { minQty, maxQty } = req.query;
        if (!minQty || !maxQty) {
            return res.status(400).json({ error: 'minQty and maxQty parameters are required' });
        }
        const supplies = await supplyService.getSuppliesByQuantityRange(Number(minQty), Number(maxQty));
        res.json(supplies);
    } catch (error) {
        console.error('Error in filterByQuantityRange:', error);
        res.status(500).json({ error: 'Failed to filter supplies', details: error.message });
    }
}

module.exports = {
    getAllSupplies,
    getSuppliesByCategory,
    getLowStockItems,
    searchSupplies,
    filterByQuantityRange
};
