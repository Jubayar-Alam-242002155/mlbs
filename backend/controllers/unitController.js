/* ========================================
   UNITS CONTROLLER - Units endpoints
   ======================================== */

const unitService = require('../services/unitService');

async function getAllUnits(req, res) {
    try {
        const units = await unitService.getAllUnits();
        res.json(units);
    } catch (error) {
        console.error('Error in getAllUnits:', error);
        res.status(500).json({ error: 'Failed to get units', details: error.message });
    }
}

async function getUnitsByBase(req, res) {
    try {
        const { baseId } = req.params;
        const units = await unitService.getUnitsByBase(baseId);
        res.json(units);
    } catch (error) {
        console.error('Error in getUnitsByBase:', error);
        res.status(500).json({ error: 'Failed to get units', details: error.message });
    }
}

async function createUnit(req, res) {
    try {
        const { unit_name, base_id, unit_type, personnel_strength, status } = req.body;
        
        if (!unit_name || !base_id) {
            return res.status(400).json({ error: 'unit_name and base_id are required' });
        }
        
        const newUnit = await unitService.createUnit(unit_name, base_id, unit_type, personnel_strength, status);
        res.status(201).json(newUnit);
    } catch (error) {
        console.error('Error in createUnit:', error);
        res.status(500).json({ error: 'Failed to create unit', details: error.message });
    }
}

async function updateUnit(req, res) {
    try {
        const { id } = req.params;
        const { unit_name, base_id, unit_type, personnel_strength, status } = req.body;

        if (!unit_name || !base_id) {
            return res.status(400).json({ error: 'unit_name and base_id are required' });
        }

        await unitService.updateUnit(id, unit_name, base_id, unit_type, personnel_strength, status);
        res.json({ message: 'Unit updated successfully' });
    } catch (error) {
        console.error('Error in updateUnit:', error);
        res.status(500).json({ error: 'Failed to update unit', details: error.message });
    }
}

async function deleteUnit(req, res) {
    try {
        const { id } = req.params;
        await unitService.deleteUnit(id);
        res.json({ message: 'Unit deleted successfully' });
    } catch (error) {
        console.error('Error in deleteUnit:', error);
        res.status(500).json({ error: 'Failed to delete unit', details: error.message });
    }
}

module.exports = {
    getAllUnits,
    getUnitsByBase,
    createUnit,
    updateUnit,
    deleteUnit
};
