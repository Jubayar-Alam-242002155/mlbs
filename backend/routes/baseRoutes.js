/* ========================================
   BASES ROUTES
   ======================================== */

const express = require('express');
const router = express.Router();
const baseController = require('../controllers/baseController');

// GET all bases
router.get('/', baseController.getAllBases);

// GET search bases
router.get('/search', baseController.searchBases);

// GET filter by locations
router.get('/filter-by-locations', baseController.filterByLocations);

// GET specific base
router.get('/:id', baseController.getBaseById);

// GET units at base
router.get('/:id/units', baseController.getUnitsAtBase);

// POST new base
router.post('/', baseController.createBase);

// PUT update base
router.put('/:id', baseController.updateBase);

// DELETE base
router.delete('/:id', baseController.deleteBase);

module.exports = router;
