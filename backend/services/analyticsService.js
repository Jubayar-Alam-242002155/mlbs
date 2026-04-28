/* ========================================
   ANALYTICS SERVICE - Join-based query results
   ======================================== */

const db = require('../config/database');

async function getUnitsPerBase() {
    const sql = `
        SELECT 
            b.base_id,
            b.base_name,
            COUNT(u.unit_id) as unit_count,
            COALESCE(SUM(u.personnel_strength), 0) as total_personnel
        FROM bases b
        LEFT JOIN units u ON b.base_id = u.base_id
        GROUP BY b.base_id
        ORDER BY b.base_name;
    `;
    return db.query(sql);
}

async function getMissionsPerUnit() {
    const sql = `
        SELECT 
            u.unit_id,
            u.unit_name,
            b.base_name,
            m.mission_id,
            m.mission_name,
            m.status,
            m.priority
        FROM missions m
        LEFT JOIN units u ON m.assigned_unit_id = u.unit_id
        LEFT JOIN bases b ON u.base_id = b.base_id
        ORDER BY m.status, u.unit_name;
    `;
    return db.query(sql);
}

async function getBaseSummary() {
    const sql = `
        SELECT
            COUNT(*) AS total_bases,
            COALESCE(SUM(personnel_strength), 0) AS total_personnel,
            COALESCE(AVG(personnel_strength), 0) AS avg_personnel,
            COALESCE(MAX(personnel_strength), 0) AS max_personnel
        FROM bases;
    `;
    const [row] = await db.query(sql);
    return row || { total_bases: 0, total_personnel: 0, avg_personnel: 0, max_personnel: 0 };
}

async function getUnitSummary() {
    const sql = `
        SELECT
            COUNT(*) AS total_units,
            COALESCE(SUM(personnel_strength), 0) AS total_personnel,
            COALESCE(AVG(personnel_strength), 0) AS avg_strength,
            SUM(status = 'Active') AS active_units,
            SUM(status = 'Training') AS training_units,
            SUM(status = 'Retired') AS retired_units
        FROM units;
    `;
    const [row] = await db.query(sql);
    return row || { total_units: 0, total_personnel: 0, avg_strength: 0, active_units: 0, training_units: 0, retired_units: 0 };
}

async function getMissionSummary() {
    const sql = `
        SELECT
            COUNT(*) AS total_missions,
            SUM(status = 'In Progress') AS in_progress,
            SUM(status = 'Pending') AS pending,
            SUM(status = 'Completed') AS completed
        FROM missions;
    `;
    const [row] = await db.query(sql);
    return row || { total_missions: 0, in_progress: 0, pending: 0, completed: 0 };
}

async function getSupplySummary() {
    const sql = `
        SELECT
            COUNT(*) AS total_items,
            COALESCE(SUM(quantity), 0) AS total_quantity,
            COALESCE(MIN(quantity), 0) AS min_quantity,
            COALESCE(MAX(quantity), 0) AS max_quantity,
            SUM(quantity <= reorder_level) AS low_stock_count
        FROM supplies;
    `;
    const [row] = await db.query(sql);
    return row || { total_items: 0, total_quantity: 0, min_quantity: 0, max_quantity: 0, low_stock_count: 0 };
}

async function getThreatSummary() {
    const sql = `
        SELECT
            COUNT(*) AS total_threats,
            SUM(threat_level = 'Critical') AS critical_threats,
            SUM(status != 'Resolved') AS unresolved_threats,
            SUM(threat_level = 'High') AS high_threats,
            SUM(threat_level = 'Medium') AS medium_threats
        FROM threats;
    `;
    const [row] = await db.query(sql);
    return row || { total_threats: 0, critical_threats: 0, unresolved_threats: 0, high_threats: 0, medium_threats: 0 };
}

async function getUnitsByPersonnelRange(minStrength, maxStrength) {
    const sql = `
        SELECT
            bases.base_name,
            COUNT(units.unit_id) as unit_count,
            SUM(units.personnel_strength) as total_personnel,
            AVG(units.personnel_strength) as avg_personnel
        FROM bases
        LEFT JOIN units ON bases.base_id = units.base_id
        WHERE units.personnel_strength BETWEEN ? AND ?
        GROUP BY bases.base_id, bases.base_name
        ORDER BY total_personnel DESC;
    `;
    return db.query(sql, [minStrength, maxStrength]);
}

async function getMissionStatistics() {
    const sql = `
        SELECT
            CONCAT(bases.base_name, ' - ', units.unit_name) AS base_unit_label,
            COUNT(missions.mission_id) as mission_count,
            SUM(CASE WHEN missions.status = 'Completed' THEN 1 ELSE 0 END) as completed_missions,
            UPPER(missions.priority) AS priority_level
        FROM bases
        LEFT JOIN units ON bases.base_id = units.base_id
        LEFT JOIN missions ON units.unit_id = missions.assigned_unit_id
        GROUP BY bases.base_id, units.unit_id
        ORDER BY mission_count DESC;
    `;
    return db.query(sql);
}

async function getBaseSupplyMetrics() {
    const sql = `
        SELECT
            b.base_id,
            UPPER(b.base_name) AS base_upper,
            b.location,
            COUNT(DISTINCT s.supply_id) AS supply_count,
            COALESCE(SUM(s.quantity), 0) AS total_quantity,
            SUM(CASE WHEN s.quantity <= s.reorder_level THEN 1 ELSE 0 END) AS low_stock_items
        FROM bases b
        LEFT JOIN supplies s ON b.base_id = s.base_id
        GROUP BY b.base_id
        ORDER BY low_stock_items DESC;
    `;
    return db.query(sql);
}

// ========================================
// TRIGGER-BASED ANALYTICS
// ========================================

async function getSupplyAlerts() {
    const sql = `
        SELECT 
            alert_id,
            supply_id,
            item_name,
            current_quantity,
            reorder_level,
            alert_type,
            alert_date
        FROM supply_alerts
        ORDER BY alert_date DESC
        LIMIT 20;
    `;
    return db.query(sql);
}

async function getRecentSupplyAlerts(days = 7) {
    const sql = `
        SELECT 
            supply_id,
            item_name,
            current_quantity,
            reorder_level,
            COUNT(*) as alert_count,
            MAX(alert_date) as last_alert
        FROM supply_alerts
        WHERE alert_date >= DATE_SUB(NOW(), INTERVAL ? DAY)
        GROUP BY supply_id
        ORDER BY last_alert DESC;
    `;
    return db.query(sql, [days]);
}

async function getMissionChanges() {
    const sql = `
        SELECT 
            history_id,
            mission_id,
            old_status,
            new_status,
            old_priority,
            new_priority,
            changed_at
        FROM mission_history
        ORDER BY changed_at DESC
        LIMIT 20;
    `;
    return db.query(sql);
}

async function getThreatEscalations() {
    const sql = `
        SELECT 
            history_id,
            threat_id,
            old_threat_level,
            new_threat_level,
            old_status,
            new_status,
            changed_at
        FROM threat_history
        WHERE new_threat_level IN ('Critical', 'High')
        ORDER BY changed_at DESC;
    `;
    return db.query(sql);
}

async function getThreatHistory() {
    const sql = `
        SELECT 
            history_id,
            threat_id,
            old_threat_level,
            new_threat_level,
            old_status,
            new_status,
            changed_at
        FROM threat_history
        ORDER BY changed_at DESC
        LIMIT 20;
    `;
    return db.query(sql);
}

async function getAuditSummary() {
    const sql = `
        SELECT
            (SELECT COUNT(*) FROM supply_alerts) as total_supply_alerts,
            (SELECT COUNT(*) FROM supply_alerts WHERE alert_date >= DATE_SUB(NOW(), INTERVAL 7 DAY)) as recent_supply_alerts,
            (SELECT COUNT(*) FROM mission_history) as total_mission_changes,
            (SELECT COUNT(*) FROM mission_history WHERE changed_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)) as recent_mission_changes,
            (SELECT COUNT(*) FROM threat_history) as total_threat_changes,
            (SELECT COUNT(*) FROM threat_history WHERE new_threat_level IN ('Critical', 'High')) as escalated_threats
    `;
    const [row] = await db.query(sql);
    return row || {
        total_supply_alerts: 0,
        recent_supply_alerts: 0,
        total_mission_changes: 0,
        recent_mission_changes: 0,
        total_threat_changes: 0,
        escalated_threats: 0
    };
}

module.exports = {
    getUnitsPerBase,
    getMissionsPerUnit,
    getBaseSummary,
    getUnitSummary,
    getMissionSummary,
    getSupplySummary,
    getThreatSummary,
    getUnitsByPersonnelRange,
    getMissionStatistics,
    getBaseSupplyMetrics,
    // Trigger-based analytics
    getSupplyAlerts,
    getRecentSupplyAlerts,
    getMissionChanges,
    getThreatEscalations,
    getThreatHistory,
    getAuditSummary
};
