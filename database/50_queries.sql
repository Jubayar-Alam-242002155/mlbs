-- ========================================
-- 50 SQL Examples for Military Logistics Project
-- Each query maps to a different learning topic.
-- Use these queries to practice and implement in the project.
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
DROP TABLE IF EXISTS temp_units;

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
SET personnel_strength = 480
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
ADD COLUMN report_source VARCHAR(100),
ADD COLUMN reviewed_by VARCHAR(100);

-- 17. ALTER TABLE DROP MULTIPLE COLUMNS
ALTER TABLE threats
DROP COLUMN report_source,
DROP COLUMN reviewed_by;

-- 18. SELECT ALL (*)
SELECT * FROM bases;

-- 19. SELECT SPECIFIC COLUMNS
SELECT base_name, location, commander FROM bases;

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

-- 49. CONCAT()
SELECT CONCAT(base_name, ' - ', location) AS base_label
FROM bases;

-- 50. UPPER() / UCASE()
SELECT UPPER(base_name) AS base_upper FROM bases;

-- 51. LOWER() / LCASE()
SELECT LOWER(threat_type) AS threat_lower FROM threats;

-- 52. LENGTH()
SELECT LENGTH(mission_name) AS mission_length FROM missions;

-- 53. SUBSTRING() / MID()
SELECT SUBSTRING(item_name, 1, 10) AS short_item FROM supplies;

-- 54. TRIM()
SELECT TRIM(base_name) AS base_trimmed FROM bases;

-- 55. LEFT()
SELECT LEFT(unit_name, 5) AS unit_short FROM units;

-- 56. RIGHT()
SELECT RIGHT(unit_name, 6) AS unit_suffix FROM units;

-- 57. INNER JOIN
SELECT b.base_name, u.unit_name
FROM bases b
INNER JOIN units u ON b.base_id = u.base_id;

-- 58. LEFT JOIN
SELECT b.base_name, u.unit_name
FROM bases b
LEFT JOIN units u ON b.base_id = u.base_id;

-- 59. RIGHT JOIN
SELECT u.unit_name, m.mission_name
FROM units u
RIGHT JOIN missions m ON u.unit_id = m.assigned_unit_id;

-- 60. CROSS JOIN
SELECT b.base_name, t.threat_type
FROM bases b
CROSS JOIN threats t
LIMIT 5;

-- 61. JOIN WITH WHERE CONDITION
SELECT u.unit_name, m.mission_name, m.status
FROM units u
INNER JOIN missions m ON u.unit_id = m.assigned_unit_id
WHERE m.status = 'In Progress';

-- 62. MULTIPLE TABLE JOIN
SELECT b.base_name, u.unit_name, m.mission_name
FROM bases b
JOIN units u ON b.base_id = u.base_id
JOIN missions m ON u.unit_id = m.assigned_unit_id;

-- 63. UNION
SELECT base_name AS info FROM bases
UNION
SELECT location AS info FROM bases;

-- 64. UNION ALL
SELECT base_name AS info FROM bases
UNION ALL
SELECT location AS info FROM bases;

-- 65. PRIMARY KEY (structure query)
ALTER TABLE bases
ADD CONSTRAINT pk_bases PRIMARY KEY (base_id);

-- 66. FOREIGN KEY (structure query)
ALTER TABLE units
ADD CONSTRAINT fk_units_base
FOREIGN KEY (base_id) REFERENCES bases(base_id);

-- 67. UNIQUE CONSTRAINT
ALTER TABLE missions
ADD CONSTRAINT uq_mission_name UNIQUE (mission_name);

-- 68. COMPOSITE KEY
ALTER TABLE supplies
ADD CONSTRAINT uq_supply_item_base UNIQUE (item_name, base_id);

-- 69. CREATE TRIGGER
CREATE TABLE IF NOT EXISTS supply_audit (
    audit_id INT PRIMARY KEY AUTO_INCREMENT,
    supply_id INT,
    old_quantity INT,
    new_quantity INT,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 70. BEFORE INSERT TRIGGER
CREATE TRIGGER before_supply_insert
BEFORE INSERT ON supplies
FOR EACH ROW
SET NEW.item_name = TRIM(NEW.item_name);

-- 71. AFTER UPDATE TRIGGER
CREATE TRIGGER after_supply_update
AFTER UPDATE ON supplies
FOR EACH ROW
INSERT INTO supply_audit (supply_id, old_quantity, new_quantity)
VALUES (OLD.supply_id, OLD.quantity, NEW.quantity);

-- 72. SET AUTOCOMMIT
SET AUTOCOMMIT = 0;

-- 73. COMMIT
COMMIT;

-- 74. ROLLBACK
ROLLBACK;

-- 75. LOCK TABLE
LOCK TABLES units WRITE;

-- 76. UNLOCK TABLE
UNLOCK TABLES;
