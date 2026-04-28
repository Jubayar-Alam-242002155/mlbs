# 🗄️ Database Setup & Configuration Guide

Complete guide for setting up and managing the MLBS MySQL database.

## Table of Contents
1. [Database Overview](#database-overview)
2. [Installation](#installation)
3. [Schema Design](#schema-design)
4. [Tables Reference](#tables-reference)
5. [Triggers & Automation](#triggers--automation)
6. [Sample Data](#sample-data)
7. [Backup & Recovery](#backup--recovery)
8. [Maintenance](#maintenance)

---

## 📊 Database Overview

### Database Name
```
mlbs_db
```

### Components

**Core Tables (5):**
- `bases` - Military base information
- `units` - Military units and personnel
- `missions` - Mission planning and tracking
- `supplies` - Supply and inventory management
- `threats` - Security threat monitoring

**Audit Tables (3):**
- `supply_alerts` - Low stock alert logs
- `mission_history` - Mission change audit trail
- `threat_history` - Threat escalation logs

**Triggers (6):**
- Auto-log low stock on supply INSERT/UPDATE
- Log mission status changes
- Log threat escalations
- Auto-update modification timestamps

**Total Tables:** 8  
**Total Triggers:** 6  
**Total Records:** 40+ (test data)

---

## 📥 Installation

### Option 1: Automated Setup (Recommended)

```bash
# 1. Navigate to project root
cd mlbs

# 2. Run migration script (creates all tables & triggers)
mysql -u root -p mlbs_db < database/sql_queries_50.sql

# 3. Verify setup
mysql -u root -p mlbs_db -e "SHOW TABLES;"
```

### Option 2: Manual Setup

**Step 1: Create Database**
```sql
mysql -u root -p

CREATE DATABASE mlbs_db;
USE mlbs_db;
```

**Step 2: Create Core Tables**
```sql
-- BASES TABLE
CREATE TABLE bases (
    base_id INT PRIMARY KEY AUTO_INCREMENT,
    base_name VARCHAR(100) NOT NULL,
    location VARCHAR(200) NOT NULL,
    commander VARCHAR(100),
    personnel_strength INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- UNITS TABLE
CREATE TABLE units (
    unit_id INT PRIMARY KEY AUTO_INCREMENT,
    unit_name VARCHAR(100) NOT NULL,
    base_id INT NOT NULL,
    unit_type VARCHAR(50),
    personnel_strength INT,
    status VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (base_id) REFERENCES bases(base_id)
);

-- MISSIONS TABLE
CREATE TABLE missions (
    mission_id INT PRIMARY KEY AUTO_INCREMENT,
    mission_name VARCHAR(100) NOT NULL,
    objective VARCHAR(500),
    status VARCHAR(50),
    priority VARCHAR(50),
    start_date DATE,
    end_date DATE,
    assigned_unit_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assigned_unit_id) REFERENCES units(unit_id)
);

-- SUPPLIES TABLE
CREATE TABLE supplies (
    supply_id INT PRIMARY KEY AUTO_INCREMENT,
    item_name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    quantity INT,
    unit_of_measurement VARCHAR(50),
    base_id INT,
    reorder_level INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (base_id) REFERENCES bases(base_id)
);

-- THREATS TABLE
CREATE TABLE threats (
    threat_id INT PRIMARY KEY AUTO_INCREMENT,
    threat_type VARCHAR(100),
    threat_level VARCHAR(50),
    location VARCHAR(200),
    description VARCHAR(500),
    status VARCHAR(50),
    base_id INT,
    reported_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (base_id) REFERENCES bases(base_id)
);
```

**Step 3: Create Audit Tables & Triggers**

Run the section from `database/sql_queries_50.sql` starting at Query #51.

---

## 📐 Schema Design

### Entity Relationship Diagram

```
┌─────────────┐
│   BASES     │
│  (base_id)  │──┐
└─────────────┘  │
                 ├──→ UNITS (base_id FK)
                 ├──→ SUPPLIES (base_id FK)
                 └──→ THREATS (base_id FK)

┌─────────────┐
│   UNITS     │
│  (unit_id)  │──┐
└─────────────┘  │
                 └──→ MISSIONS (assigned_unit_id FK)
```

### Foreign Key Relationships

```
units.base_id          → bases.base_id
missions.assigned_unit_id → units.unit_id
supplies.base_id       → bases.base_id
threats.base_id        → bases.base_id
```

### Normalization Level
**3NF (Third Normal Form)**
- No data redundancy
- All non-key columns depend on primary key
- No transitive dependencies

---

## 📋 Tables Reference

### 1. BASES Table

**Purpose:** Store military base information

**Schema:**
```sql
CREATE TABLE bases (
    base_id INT PRIMARY KEY AUTO_INCREMENT,
    base_name VARCHAR(100) NOT NULL,
    location VARCHAR(200) NOT NULL,
    commander VARCHAR(100),
    personnel_strength INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Sample Data:**
```sql
SELECT * FROM bases;

base_id | base_name               | location              | commander          | personnel_strength
--------|------------------------|----------------------|-------------------|------------------
1       | Fort Liberty           | North Carolina, USA  | Colonel Smith     | 5000
2       | Camp Lejeune           | North Carolina, USA  | Major Johnson     | 4500
3       | Fort Hood              | Texas, USA           | Colonel Davis     | 6000
4       | Joint Base Lewis-McChord| Washington, USA      | Brigadier General | 3500
5       | Naval Station Norfolk  | Virginia, USA        | Admiral Wilson    | 4000
6       | Green Uni              | Bangladesh           | Us Bangla         | 3000
```

**Key Relationships:**
- One base has many units
- One base has many supplies
- One base has many threats

---

### 2. UNITS Table

**Purpose:** Store military unit information

**Schema:**
```sql
CREATE TABLE units (
    unit_id INT PRIMARY KEY AUTO_INCREMENT,
    unit_name VARCHAR(100) NOT NULL,
    base_id INT NOT NULL,
    unit_type VARCHAR(50),
    personnel_strength INT,
    status VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (base_id) REFERENCES bases(base_id)
);
```

**Valid Status Values:**
- `Active` - Operational and ready
- `Training` - In training phase
- `Retired` - No longer in service

**Valid Unit Types:**
- Infantry
- Armor
- Artillery
- Marines
- Medical
- Support
- Navy
- Cavalry
- Logistics

---

### 3. MISSIONS Table

**Purpose:** Track mission planning and execution

**Schema:**
```sql
CREATE TABLE missions (
    mission_id INT PRIMARY KEY AUTO_INCREMENT,
    mission_name VARCHAR(100) NOT NULL,
    objective VARCHAR(500),
    status VARCHAR(50),
    priority VARCHAR(50),
    start_date DATE,
    end_date DATE,
    assigned_unit_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assigned_unit_id) REFERENCES units(unit_id)
);
```

**Valid Status Values:**
- `Pending` - Not started
- `In Progress` - Currently executing
- `Completed` - Finished successfully
- `Cancelled` - Cancelled

**Valid Priority Levels:**
- `Low` - Can be deferred
- `Medium` - Normal priority
- `High` - Urgent
- `Critical` - Highest priority

---

### 4. SUPPLIES Table

**Purpose:** Manage inventory and supplies

**Schema:**
```sql
CREATE TABLE supplies (
    supply_id INT PRIMARY KEY AUTO_INCREMENT,
    item_name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    quantity INT,
    unit_of_measurement VARCHAR(50),
    base_id INT,
    reorder_level INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (base_id) REFERENCES bases(base_id)
);
```

**Supply Categories:**
- Ammunition
- Medical Supplies
- Equipment
- Fuel
- Food & Rations
- Maintenance
- Communications
- Other

**Unit of Measurement:**
- Cases
- Units
- Gallons
- Boxes
- Kg
- Tons

**Auto-Alert Trigger:**
When `quantity < reorder_level`, an alert is automatically logged to `supply_alerts` table.

---

### 5. THREATS Table

**Purpose:** Monitor and track security threats

**Schema:**
```sql
CREATE TABLE threats (
    threat_id INT PRIMARY KEY AUTO_INCREMENT,
    threat_type VARCHAR(100),
    threat_level VARCHAR(50),
    location VARCHAR(200),
    description VARCHAR(500),
    status VARCHAR(50),
    base_id INT,
    reported_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (base_id) REFERENCES bases(base_id)
);
```

**Threat Types:**
- Cyber
- Physical
- Personnel
- Equipment
- Communication
- Supply Chain
- Environmental
- Unknown

**Threat Levels:**
- `Low` - Monitor only
- `Medium` - Alert commanders
- `High` - Immediate action
- `Critical` - Full mobilization

**Valid Status Values:**
- `Active` - Ongoing threat
- `Contained` - Being managed
- `Mitigated` - Under control
- `Resolved` - No longer a threat

---

### 6. SUPPLY_ALERTS Table (Audit)

**Purpose:** Auto-logged by triggers when supplies run low

**Schema:**
```sql
CREATE TABLE supply_alerts (
    alert_id INT PRIMARY KEY AUTO_INCREMENT,
    supply_id INT NOT NULL,
    item_name VARCHAR(255),
    current_quantity INT,
    reorder_level INT,
    alert_type VARCHAR(50),
    alert_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (supply_id) REFERENCES supplies(supply_id)
);
```

**Automatically Logged When:**
- New supply inserted below reorder_level
- Supply quantity updated below reorder_level

**View Alerts:**
```sql
SELECT * FROM supply_alerts ORDER BY alert_date DESC;
```

---

### 7. MISSION_HISTORY Table (Audit)

**Purpose:** Track all mission status changes for compliance

**Schema:**
```sql
CREATE TABLE mission_history (
    history_id INT PRIMARY KEY AUTO_INCREMENT,
    mission_id INT NOT NULL,
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    old_priority VARCHAR(50),
    new_priority VARCHAR(50),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (mission_id) REFERENCES missions(mission_id)
);
```

**Automatically Logged When:**
- Mission status is changed
- Mission priority is changed

**Find Mission Timeline:**
```sql
SELECT * FROM mission_history WHERE mission_id = 1 ORDER BY changed_at;
```

---

### 8. THREAT_HISTORY Table (Audit)

**Purpose:** Track threat escalations and status changes

**Schema:**
```sql
CREATE TABLE threat_history (
    history_id INT PRIMARY KEY AUTO_INCREMENT,
    threat_id INT NOT NULL,
    old_threat_level VARCHAR(50),
    new_threat_level VARCHAR(50),
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (threat_id) REFERENCES threats(threat_id)
);
```

**Automatically Logged When:**
- Threat level is upgraded/downgraded
- Threat status changes

**View Escalations:**
```sql
SELECT * FROM threat_history WHERE new_threat_level IN ('Critical', 'High');
```

---

## ⚡ Triggers & Automation

### Trigger 1: trigger_low_stock_alert

**Event:** AFTER UPDATE on supplies  
**Condition:** IF NEW.quantity < NEW.reorder_level  
**Action:** INSERT into supply_alerts

**Purpose:** Automatically log when supply drops below reorder level during update

### Trigger 2: trigger_low_stock_insert

**Event:** AFTER INSERT on supplies  
**Condition:** IF NEW.quantity < NEW.reorder_level  
**Action:** INSERT into supply_alerts

**Purpose:** Automatically log when new supply is added below reorder level

### Trigger 3: trigger_mission_status_change

**Event:** BEFORE UPDATE on missions  
**Condition:** IF OLD.status != NEW.status OR OLD.priority != NEW.priority  
**Action:** INSERT into mission_history

**Purpose:** Automatically create audit trail of mission changes

### Trigger 4: trigger_threat_level_change

**Event:** BEFORE UPDATE on threats  
**Condition:** IF OLD.threat_level != NEW.threat_level OR OLD.status != NEW.status  
**Action:** INSERT into threat_history

**Purpose:** Automatically track threat escalations and status changes

### Trigger 5-7: Timestamp Triggers

**Events:** BEFORE UPDATE on bases, units, missions  
**Action:** SET NEW.updated_at = CURRENT_TIMESTAMP

**Purpose:** Automatically update the updated_at timestamp

### View All Triggers

```sql
SHOW TRIGGERS;

-- Output should show 6 triggers
```

### Disable Trigger (if needed)

```sql
-- Disable trigger
SET @disable_trigger = 0;

-- Re-enable
SET @disable_trigger = 1;
```

---

## 📊 Sample Data

### Insert Test Data Manually

```sql
-- Insert base
INSERT INTO bases (base_name, location, commander, personnel_strength)
VALUES ('New Base', 'Location, Country', 'Commander Name', 5000);

-- Insert unit
INSERT INTO units (unit_name, base_id, unit_type, personnel_strength, status)
VALUES ('Unit Name', 1, 'Infantry', 450, 'Active');

-- Insert mission
INSERT INTO missions (mission_name, objective, status, priority, start_date, end_date, assigned_unit_id)
VALUES ('Mission Name', 'Objective', 'Pending', 'High', '2024-01-01', '2024-01-31', 1);

-- Insert supply
INSERT INTO supplies (item_name, category, quantity, unit_of_measurement, base_id, reorder_level)
VALUES ('MRE Rations', 'Food', 500, 'Cases', 1, 200);

-- Insert threat
INSERT INTO threats (threat_type, threat_level, location, description, status, base_id)
VALUES ('Cyber', 'High', 'Network', 'DDoS Attack', 'Active', 1);
```

### View Sample Data

```sql
-- Count records
SELECT COUNT(*) FROM bases;           -- Expected: 6
SELECT COUNT(*) FROM units;           -- Expected: 10
SELECT COUNT(*) FROM missions;        -- Expected: 5+
SELECT COUNT(*) FROM supplies;        -- Expected: 12
SELECT COUNT(*) FROM threats;         -- Expected: 10

-- View all records
SELECT * FROM bases;
SELECT * FROM units;
SELECT * FROM missions;
SELECT * FROM supplies;
SELECT * FROM threats;
```

---

## 💾 Backup & Recovery

### Create Backup

**Full Database Backup:**
```bash
mysqldump -u root -p mlbs_db > mlbs_backup.sql

# Enter password when prompted
# Creates file mlbs_backup.sql
```

**Specific Table Backup:**
```bash
mysqldump -u root -p mlbs_db bases units > bases_units_backup.sql
```

**Backup with Triggers:**
```bash
mysqldump -u root -p --triggers mlbs_db > mlbs_full_backup.sql
```

### Restore from Backup

**Restore Entire Database:**
```bash
mysql -u root -p mlbs_db < mlbs_backup.sql

# Or create new database:
mysql -u root -p < mlbs_backup.sql
```

**Schedule Automated Backups (Linux/macOS):**
```bash
# Add to crontab for daily 2 AM backup
0 2 * * * mysqldump -u root -p[password] mlbs_db > /backups/mlbs_$(date +\%Y\%m\%d).sql
```

---

## 🔧 Maintenance

### Check Database Size

```sql
SELECT 
    table_name, 
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS size_mb
FROM information_schema.tables
WHERE table_schema = 'mlbs_db'
ORDER BY size_mb DESC;
```

### Optimize Tables

```sql
OPTIMIZE TABLE bases;
OPTIMIZE TABLE units;
OPTIMIZE TABLE missions;
OPTIMIZE TABLE supplies;
OPTIMIZE TABLE threats;
```

### Check for Errors

```sql
CHECK TABLE bases;
CHECK TABLE units;
CHECK TABLE missions;
CHECK TABLE supplies;
CHECK TABLE threats;
```

### View Table Statistics

```sql
-- Table row count
SELECT TABLE_NAME, TABLE_ROWS FROM information_schema.tables
WHERE TABLE_SCHEMA = 'mlbs_db';

-- Table structure
DESCRIBE bases;
DESCRIBE units;
DESCRIBE missions;
DESCRIBE supplies;
DESCRIBE threats;
```

### Rebuild Indexes

```sql
REPAIR TABLE bases;
REPAIR TABLE units;
REPAIR TABLE missions;
REPAIR TABLE supplies;
REPAIR TABLE threats;
```

---

## 🔐 User Management

### Create Database User

```sql
-- Create user with specific privileges
CREATE USER 'mlbs_user'@'localhost' IDENTIFIED BY 'secure_password';

-- Grant privileges
GRANT SELECT, INSERT, UPDATE, DELETE ON mlbs_db.* TO 'mlbs_user'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;
```

### Connection String for New User

```
mysql -u mlbs_user -p mlbs_db
```

---

## 📈 Performance Tuning

### Add Indexes for Common Queries

```sql
-- Index for base_id foreign key
CREATE INDEX idx_units_base_id ON units(base_id);
CREATE INDEX idx_supplies_base_id ON supplies(base_id);
CREATE INDEX idx_missions_unit_id ON missions(assigned_unit_id);

-- Index for status searches
CREATE INDEX idx_missions_status ON missions(status);
CREATE INDEX idx_threats_level ON threats(threat_level);
CREATE INDEX idx_units_status ON units(status);
```

### View Indexes

```sql
SHOW INDEXES FROM bases;
SHOW INDEXES FROM units;
```

---

## 📊 Useful Queries

### Get Statistics Dashboard

```sql
SELECT 
    (SELECT COUNT(*) FROM bases) as total_bases,
    (SELECT COUNT(*) FROM units) as total_units,
    (SELECT COUNT(*) FROM missions) as total_missions,
    (SELECT COUNT(*) FROM supplies) as total_supplies,
    (SELECT COUNT(*) FROM threats) as total_threats;
```

### Find Units by Base

```sql
SELECT b.base_name, COUNT(u.unit_id) as unit_count
FROM bases b
LEFT JOIN units u ON b.base_id = u.base_id
GROUP BY b.base_id;
```

### Find Low Stock Items

```sql
SELECT item_name, quantity, reorder_level, (reorder_level - quantity) as shortage
FROM supplies
WHERE quantity < reorder_level
ORDER BY shortage DESC;
```

### Find Critical Threats

```sql
SELECT threat_type, threat_level, status, base_id
FROM threats
WHERE threat_level IN ('Critical', 'High')
AND status != 'Resolved'
ORDER BY threat_level DESC;
```

### Recent Missions

```sql
SELECT m.mission_name, m.status, m.priority, u.unit_name
FROM missions m
LEFT JOIN units u ON m.assigned_unit_id = u.unit_id
ORDER BY m.start_date DESC
LIMIT 10;
```

---

## ✅ Database Health Check

Run this script to verify everything is working:

```bash
#!/bin/bash
# save as check_database.sh

echo "=== MLBS Database Health Check ==="
echo ""

echo "1. Checking database exists..."
mysql -u root -p mlbs_db -e "SELECT DATABASE();" 2>/dev/null && echo "✓ Database found" || echo "✗ Database not found"

echo ""
echo "2. Checking tables..."
mysql -u root -p mlbs_db -e "SHOW TABLES;" 2>/dev/null && echo "✓ Tables found" || echo "✗ No tables"

echo ""
echo "3. Checking triggers..."
mysql -u root -p mlbs_db -e "SHOW TRIGGERS;" 2>/dev/null | wc -l

echo ""
echo "4. Checking data..."
mysql -u root -p mlbs_db -e "SELECT 
    COUNT(*) as tables_count,
    (SELECT COUNT(*) FROM bases) as bases,
    (SELECT COUNT(*) FROM units) as units,
    (SELECT COUNT(*) FROM missions) as missions,
    (SELECT COUNT(*) FROM supplies) as supplies,
    (SELECT COUNT(*) FROM threats) as threats;" 2>/dev/null

echo ""
echo "=== Health Check Complete ==="
```

Run with:
```bash
bash check_database.sh
```

---

## 📞 Support

For database issues:
1. Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
2. Review [SQL_QUERIES_GUIDE.html](./SQL_QUERIES_GUIDE.html) for query examples
3. Check MySQL error logs
4. Restore from backup if corrupted

---

**Last Updated:** April 29, 2026  
**Version:** 1.0.0

