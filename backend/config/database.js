/* ========================================
   DATABASE CONNECTION CONFIGURATION
   Learn: Connection pooling, async/await
   ======================================== */

const mysql = require('mysql2/promise');

// Database connection pool
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',        // Change this to your MySQL password
    database: 'mlbs_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test connection
async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✓ Database connected successfully');
        connection.release();
        return true;
    } catch (error) {
        console.error('✗ Database connection failed:', error.message);
        return false;
    }
}

// Execute a query
async function query(sql, values = []) {
    const connection = await pool.getConnection();
    try {
        const [rows] = await connection.execute(sql, values);
        return rows;
    } catch (error) {
        console.error('Query error:', error);
        throw error;
    } finally {
        connection.release();
    }
}

module.exports = {
    pool,
    query,
    testConnection
};
