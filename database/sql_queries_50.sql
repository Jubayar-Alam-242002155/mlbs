-- ========================================
-- 50 SQL Queries for Military Logistics Project
-- These queries use the current schema and cover many lab topics.
-- ========================================

-- 1. CREATE DATABASE
CREATE DATABASE IF NOT EXISTS mlbs_db;

-- 2. USE DATABASE
USE mlbs_db;

-- 3. CREATE TABLE bases
CREATE TABLE IF NOT EXISTS bases (
    base_id INT PRIMARY KEY AUTO_INCREMENT,
    base_name VARCHAR(100) NOT NULL,
    location VARCHAR(200) NOT NULL,
    commander VARCHAR(100),
    personnel_strength INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. DESCRIBE TABLE
DESCRIBE bases;

-- 5. DROP TABLE
DROP TABLE IF EXISTS temp_example;

-- 6. DROP DATABASE
DROP DATABASE IF EXISTS temp_db;

-- 7. INSERT SINGLE ROW
INSERT INTO bases (base_name, location, commander, personnel_strength)
VALUES ('Fort Liberty', 'North Carolina, USA', 'Colonel Smith', 5000);

-- 8. INSERT MULTIPLE ROWS
INSERT INTO units (unit_name, base_id, unit_type, personnel_strength, status)
VALUES
('1st Infantry Regiment', 1, 'Infantry', 450, 'Active'),
('2nd Armor Battalion', 1, 'Armor', 320, 'Active');

-- 9. UPDATE SINGLE COLUMN
UPDATE units
SET personnel_strength = 475
WHERE unit_id = 1;

-- 10. UPDATE MULTIPLE COLUMNS
UPDATE missions
SET status = 'Completed', priority = 'Medium'
WHERE mission_id = 3;

-- 11. DELETE WITH CONDITION
DELETE FROM supplies
WHERE quantity < 100;

-- 12. ALTER TABLE ADD COLUMN
ALTER TABLE units
ADD COLUMN readiness_status VARCHAR(50) DEFAULT 'Ready';

-- 13. ALTER TABLE DROP COLUMN
ALTER TABLE units
DROP COLUMN readiness_status;

-- 14. ALTER TABLE MODIFY COLUMN
ALTER TABLE supplies
MODIFY COLUMN unit_of_measurement VARCHAR(100);

-- 15. ALTER TABLE CHANGE COLUMN NAME
ALTER TABLE bases
CHANGE COLUMN commander base_commander VARCHAR(100);

-- 16. ALTER TABLE ADD MULTIPLE COLUMNS
ALTER TABLE threats
ADD COLUMN status_source VARCHAR(100),
ADD COLUMN reported_by VARCHAR(100);

-- 17. ALTER TABLE DROP MULTIPLE COLUMNS
ALTER TABLE threats
DROP COLUMN status_source,
DROP COLUMN reported_by;

-- 18. SELECT ALL (*)
SELECT * FROM bases;

-- 19. SELECT SPECIFIC COLUMNS
SELECT base_name, location, base_commander FROM bases;

-- 20. SELECT DISTINCT
SELECT DISTINCT status FROM missions;

-- 21. SELECT WITH PRIMARY KEY CONDITION
SELECT * FROM units
WHERE unit_id = 2;

-- 22. WHERE (NUMERIC CONDITION)
SELECT * FROM units
WHERE personnel_strength > 300;

-- 23. WHERE (STRING CONDITION)
SELECT * FROM supplies
WHERE item_name = 'MRE Rations';

-- 24. WHERE USING =
SELECT * FROM bases
WHERE location = 'Texas, USA';

-- 25. WHERE USING >
SELECT * FROM supplies
WHERE quantity > 5000;

-- 26. WHERE USING <
SELECT * FROM supplies
WHERE quantity < 10000;

-- 27. WHERE USING >=
SELECT * FROM bases
WHERE personnel_strength >= 5000;

-- 28. WHERE USING <=
SELECT * FROM bases
WHERE personnel_strength <= 5000;

-- 29. WHERE USING <> (NOT EQUAL)
SELECT * FROM missions
WHERE status <> 'Completed';

-- 30. WHERE WITH AND
SELECT * FROM units
WHERE status = 'Active' AND unit_type = 'Infantry';

-- 31. WHERE WITH OR
SELECT * FROM units
WHERE status = 'Active' OR unit_type = 'Medical';

-- 32. WHERE WITH NOT
SELECT * FROM missions
WHERE NOT status = 'Completed';

-- 33. WHERE WITH COMBINED CONDITIONS (AND + OR)
SELECT * FROM missions
WHERE (status = 'Pending' OR status = 'In Progress')
AND priority = 'High';

-- 34. BETWEEN
SELECT * FROM supplies
WHERE quantity BETWEEN 1000 AND 10000;

-- 35. NOT BETWEEN
SELECT * FROM supplies
WHERE quantity NOT BETWEEN 5000 AND 9000;

-- 36. IN
SELECT * FROM bases
WHERE location IN ('Texas, USA', 'Virginia, USA');

-- 37. NOT IN
SELECT * FROM bases
WHERE location NOT IN ('Texas, USA', 'Virginia, USA');

-- 38. LIKE (PATTERN SEARCH)
SELECT * FROM threats
WHERE threat_type LIKE '%Cyber%';

-- 39. LIMIT
SELECT * FROM units
LIMIT 5;

-- 40. ORDER BY ASC
SELECT * FROM bases
ORDER BY base_name ASC;

-- 41. ORDER BY DESC
SELECT * FROM bases
ORDER BY base_name DESC;

-- 42. COUNT()
SELECT COUNT(*) AS total_bases FROM bases;

-- 43. SUM()
SELECT SUM(personnel_strength) AS total_personnel FROM units;

-- 44. AVG()
SELECT AVG(personnel_strength) AS avg_strength FROM units;

-- 45. MIN()
SELECT MIN(quantity) AS smallest_supply FROM supplies;

-- 46. MAX()
SELECT MAX(quantity) AS largest_supply FROM supplies;

-- 47. GROUP BY
SELECT base_id, COUNT(*) AS unit_count
FROM units
GROUP BY base_id;

-- 48. GROUP BY WITH CONDITION
SELECT assigned_unit_id, COUNT(*) AS mission_count
FROM missions
GROUP BY assigned_unit_id
HAVING COUNT(*) > 1;

-- 49. INNER JOIN
SELECT b.base_name, u.unit_name
FROM bases b
INNER JOIN units u ON b.base_id = u.base_id;

-- 50. LEFT JOIN
SELECT b.base_name, u.unit_name
FROM bases b
LEFT JOIN units u ON b.base_id = u.base_id;

-- ========================================
-- TRIGGERS - BUSINESS LOGIC AUTOMATION
-- ========================================

-- 51. CREATE ALERT LOGGING TABLE (for low stock alerts)
CREATE TABLE IF NOT EXISTS supply_alerts (
    alert_id INT PRIMARY KEY AUTO_INCREMENT,
    supply_id INT NOT NULL,
    item_name VARCHAR(255),
    current_quantity INT,
    reorder_level INT,
    alert_type VARCHAR(50),
    alert_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (supply_id) REFERENCES supplies(supply_id)
);

-- 52. TRIGGER: Auto-log low stock when supply quantity updated below reorder_level
CREATE TRIGGER trigger_low_stock_alert
AFTER UPDATE ON supplies
FOR EACH ROW
BEGIN
    IF NEW.quantity < NEW.reorder_level THEN
        INSERT INTO supply_alerts (supply_id, item_name, current_quantity, reorder_level, alert_type)
        VALUES (NEW.supply_id, NEW.item_name, NEW.quantity, NEW.reorder_level, 'LOW_STOCK');
    END IF;
END;

-- 53. TRIGGER: Auto-log low stock when supply inserted below reorder_level
CREATE TRIGGER trigger_low_stock_insert
AFTER INSERT ON supplies
FOR EACH ROW
BEGIN
    IF NEW.quantity < NEW.reorder_level THEN
        INSERT INTO supply_alerts (supply_id, item_name, current_quantity, reorder_level, alert_type)
        VALUES (NEW.supply_id, NEW.item_name, NEW.quantity, NEW.reorder_level, 'LOW_STOCK');
    END IF;
END;

-- 54. CREATE MISSION HISTORY TABLE (audit trail for mission changes)
CREATE TABLE IF NOT EXISTS mission_history (
    history_id INT PRIMARY KEY AUTO_INCREMENT,
    mission_id INT NOT NULL,
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    old_priority VARCHAR(50),
    new_priority VARCHAR(50),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (mission_id) REFERENCES missions(mission_id)
);

-- 55. TRIGGER: Log mission status and priority changes
CREATE TRIGGER trigger_mission_status_change
BEFORE UPDATE ON missions
FOR EACH ROW
BEGIN
    IF OLD.status != NEW.status OR OLD.priority != NEW.priority THEN
        INSERT INTO mission_history (mission_id, old_status, new_status, old_priority, new_priority)
        VALUES (NEW.mission_id, OLD.status, NEW.status, OLD.priority, NEW.priority);
    END IF;
END;

-- 56. CREATE THREAT TRACKING TABLE (audit trail for threat escalation)
CREATE TABLE IF NOT EXISTS threat_history (
    history_id INT PRIMARY KEY AUTO_INCREMENT,
    threat_id INT NOT NULL,
    old_threat_level VARCHAR(50),
    new_threat_level VARCHAR(50),
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (threat_id) REFERENCES threats(threat_id)
);

-- 57. TRIGGER: Log threat level and status escalation/de-escalation
CREATE TRIGGER trigger_threat_level_change
BEFORE UPDATE ON threats
FOR EACH ROW
BEGIN
    IF OLD.threat_level != NEW.threat_level OR OLD.status != NEW.status THEN
        INSERT INTO threat_history (threat_id, old_threat_level, new_threat_level, old_status, new_status)
        VALUES (NEW.threat_id, OLD.threat_level, NEW.threat_level, OLD.status, NEW.status);
    END IF;
END;

-- 58. TRIGGER: Auto-update timestamp on bases modification
CREATE TRIGGER trigger_bases_timestamp
BEFORE UPDATE ON bases
FOR EACH ROW
SET NEW.updated_at = CURRENT_TIMESTAMP;

-- 59. TRIGGER: Auto-update timestamp on units modification
CREATE TRIGGER trigger_units_timestamp
BEFORE UPDATE ON units
FOR EACH ROW
SET NEW.updated_at = CURRENT_TIMESTAMP;

-- 60. TRIGGER: Auto-update timestamp on missions modification
CREATE TRIGGER trigger_missions_timestamp
BEFORE UPDATE ON missions
FOR EACH ROW
SET NEW.updated_at = CURRENT_TIMESTAMP;

-- ========================================
-- TRIGGER QUERIES - VIEW LOGGED DATA
-- ========================================

-- 61. VIEW ALL SUPPLY ALERTS
SELECT * FROM supply_alerts ORDER BY alert_date DESC;

-- 62. VIEW ALL MISSION HISTORY
SELECT * FROM mission_history ORDER BY changed_at DESC;

-- 63. VIEW ALL THREAT HISTORY
SELECT * FROM threat_history ORDER BY changed_at DESC;

-- 64. FIND SUPPLIES WITH MULTIPLE LOW STOCK ALERTS
SELECT supply_id, item_name, COUNT(*) as alert_count
FROM supply_alerts
GROUP BY supply_id
HAVING alert_count > 1;

-- 65. VIEW MISSIONS THAT CHANGED STATUS IN LAST 30 DAYS
SELECT * FROM mission_history
WHERE changed_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
ORDER BY changed_at DESC;

-- 66. VIEW THREATS THAT ESCALATED (changed to Critical/High)
SELECT * FROM threat_history
WHERE new_threat_level IN ('Critical', 'High')
ORDER BY changed_at DESC;
