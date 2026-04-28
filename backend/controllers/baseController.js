/* ========================================
   BASES CONTROLLER - Bases endpoints
   ======================================== */

const baseService = require('../services/baseService');

// Get all bases with unit counts
async function getAllBases(req, res) {
    try {
        const bases = await baseService.getAllBases();
        res.json(bases);
    } catch (error) {
        console.error('Error in getAllBases:', error);
        res.status(500).json({ error: 'Failed to get bases', details: error.message });
    }
}

// Get single base
async function getBaseById(req, res) {
    try {
        const { id } = req.params;
        const base = await baseService.getBaseById(id);
        
        if (!base) {
            return res.status(404).json({ error: 'Base not found' });
        }
        
        res.json(base);
    } catch (error) {
        console.error('Error in getBaseById:', error);
        res.status(500).json({ error: 'Failed to get base', details: error.message });
    }
}

// Get units at a base
async function getUnitsAtBase(req, res) {
    try {
        const { id } = req.params;
        const units = await baseService.getUnitsAtBase(id);
        res.json(units);
    } catch (error) {
        console.error('Error in getUnitsAtBase:', error);
        res.status(500).json({ error: 'Failed to get units', details: error.message });
    }
}

// Create new base
async function createBase(req, res) {
    try {
        const { base_name, location, commander, personnel_strength } = req.body;
        
        // Validate
        if (!base_name || !location) {
            return res.status(400).json({ error: 'base_name and location are required' });
        }
        
        const newBase = await baseService.createBase(base_name, location, commander, personnel_strength);
        res.status(201).json(newBase);
    } catch (error) {
        console.error('Error in createBase:', error);
        res.status(500).json({ error: 'Failed to create base', details: error.message });
    }
}

// Update base
async function updateBase(req, res) {
    try {
        const { id } = req.params;
        const { base_name, location, commander, personnel_strength } = req.body;
        
        const result = await baseService.updateBase(id, base_name, location, commander, personnel_strength);
        res.json({ message: 'Base updated successfully' });
    } catch (error) {
        console.error('Error in updateBase:', error);
        res.status(500).json({ error: 'Failed to update base', details: error.message });
    }
}

// Delete base
async function deleteBase(req, res) {
    try {
        const { id } = req.params;
        await baseService.deleteBase(id);
        res.json({ message: 'Base deleted successfully' });
    } catch (error) {
        console.error('Error in deleteBase:', error);
        res.status(500).json({ error: 'Failed to delete base', details: error.message });
    }
}

// Filter bases by locations using IN clause
async function filterByLocations(req, res) {
    try {
        const { locations } = req.query;
        if (!locations) {
            return res.status(400).json({ error: 'locations parameter is required (comma-separated)' });
        }
        const locationArray = locations.split(',').map(loc => loc.trim());
        const bases = await baseService.getBasesByLocations(locationArray);
        res.json(bases);
    } catch (error) {
        console.error('Error in filterByLocations:', error);
        res.status(500).json({ error: 'Failed to filter bases', details: error.message });
    }
}

// Search bases by name or location using LIKE
async function searchBases(req, res) {
    try {
        const { keyword } = req.query;
        if (!keyword) {
            return res.status(400).json({ error: 'keyword parameter is required' });
        }
        const bases = await baseService.searchBasesByName(keyword);
        res.json(bases);
    } catch (error) {
        console.error('Error in searchBases:', error);
        res.status(500).json({ error: 'Failed to search bases', details: error.message });
    }
}

module.exports = {
    getAllBases,
    getBaseById,
    getUnitsAtBase,
    createBase,
    updateBase,
    deleteBase,
    filterByLocations,
    searchBases
};
