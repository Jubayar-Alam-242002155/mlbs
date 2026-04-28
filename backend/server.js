/* ========================================
   MAIN EXPRESS SERVER
   Learn: Express basics, routing, middleware
   ======================================== */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./config/database');

// Import routes
const dashboardRoutes = require('./routes/dashboardRoutes');
const baseRoutes = require('./routes/baseRoutes');
const unitRoutes = require('./routes/unitRoutes');
const missionRoutes = require('./routes/missionRoutes');
const supplyRoutes = require('./routes/supplyRoutes');
const threatRoutes = require('./routes/threatRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();
const PORT = 3000;

// ============ MIDDLEWARE ============
// Enable CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Parse JSON bodies
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from frontend folder
app.use(express.static(path.join(__dirname, '../frontend')));

// ============ TEST DATABASE CONNECTION ============
db.testConnection();

// ============ BASIC ROUTES ============

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Military Logistics Backend is running',
        timestamp: new Date().toISOString()
    });
});

// ============ API ROUTES ============
// Dashboard endpoints
app.use('/api/dashboard', dashboardRoutes);

// Bases endpoints
app.use('/api/bases', baseRoutes);

// Units endpoints
app.use('/api/units', unitRoutes);

// Missions endpoints
app.use('/api/missions', missionRoutes);

// Supplies endpoints
app.use('/api/supplies', supplyRoutes);

// Threats endpoints
app.use('/api/threats', threatRoutes);

// Analytics endpoints
app.use('/api/analytics', analyticsRoutes);

// ============ SERVE FRONTEND ============
// Serve the main HTML file for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ============ ERROR HANDLING ============
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        error: 'Something went wrong!',
        message: err.message
    });
});

// ============ START SERVER ============
app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════════╗
    ║  MLBS Backend Server Started              ║
    ║  Server: http://localhost:${PORT}           ║
    ║  Database: Not connected yet              ║
    ╚════════════════════════════════════════════╝
    `);
});
