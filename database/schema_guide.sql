/* ========================================
   DATABASE SCHEMA GUIDE
   This file shows what tables we need to create
   Learn: TABLE structure, PRIMARY KEY, FOREIGN KEY, DATA TYPES
   ======================================== */

/*
IMPORTANT: You will write the CREATE TABLE statements yourself!
This file is just a guide showing the structure.

Step 1: Create the database
    CREATE DATABASE mlbs_db;
    USE mlbs_db;

Step 2: Create each table (follow the structure below)
*/

/*
TABLE 1: BASES
=====================================
Purpose: Store military base information

Fields:
- base_id (INT, PRIMARY KEY, AUTO_INCREMENT): Unique identifier
- base_name (VARCHAR): Name of the base
- location (VARCHAR): Physical location
- commander (VARCHAR): Base commander name
- personnel_strength (INT): Number of personnel
- created_at (TIMESTAMP): When record was created
- updated_at (TIMESTAMP): When record was last updated

Example structure:
CREATE TABLE bases (
    base_id INT PRIMARY KEY AUTO_INCREMENT,
    base_name VARCHAR(100) NOT NULL,
    location VARCHAR(200) NOT NULL,
    commander VARCHAR(100),
    personnel_strength INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

Learning Points:
- INT: whole number type
- VARCHAR(n): variable string, max n characters
- PRIMARY KEY: unique identifier for each row
- AUTO_INCREMENT: automatically increases
- NOT NULL: field is required
- TIMESTAMP: date/time
- DEFAULT CURRENT_TIMESTAMP: automatically set to current date/time
*/

/*
TABLE 2: UNITS
=====================================
Purpose: Store military unit information

Fields:
- unit_id (INT, PRIMARY KEY, AUTO_INCREMENT)
- unit_name (VARCHAR): Name of the unit
- base_id (INT, FOREIGN KEY): Links to BASES table
- unit_type (VARCHAR): Infantry, Armor, Artillery, etc.
- personnel_strength (INT): Unit size
- status (VARCHAR): Active, Training, Retired, etc.
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

Learning Points:
- FOREIGN KEY: creates relationship with another table
- Each unit belongs to a base
- This allows us to use JOIN queries later
*/

/*
TABLE 3: MISSIONS
=====================================
Purpose: Store mission information

Fields:
- mission_id (INT, PRIMARY KEY, AUTO_INCREMENT)
- mission_name (VARCHAR)
- objective (VARCHAR): Purpose of the mission
- status (VARCHAR): Pending, In Progress, Completed, Cancelled
- priority (VARCHAR): Low, Medium, High, Critical
- start_date (DATE)
- end_date (DATE)
- assigned_unit_id (INT, FOREIGN KEY): Links to UNITS
- created_at (TIMESTAMP)

Learning Points:
- DATE type for dates only (no time)
- Multiple status options using VARCHAR
- Can link to units to see which unit is assigned
*/

/*
TABLE 4: SUPPLIES
=====================================
Purpose: Track supplies and inventory

Fields:
- supply_id (INT, PRIMARY KEY, AUTO_INCREMENT)
- item_name (VARCHAR)
- category (VARCHAR): Ammunition, Food, Fuel, Medical, etc.
- quantity (INT): Current quantity
- unit_of_measurement (VARCHAR): pieces, liters, tons, etc.
- location (VARCHAR) or base_id (INT): Where stored
- reorder_level (INT): Minimum quantity before reorder
- created_at (TIMESTAMP)

Learning Points:
- Inventory tracking
- Relationship to bases
- Status tracking
*/

/*
TABLE 5: THREATS
=====================================
Purpose: Monitor and track threats

Fields:
- threat_id (INT, PRIMARY KEY, AUTO_INCREMENT)
- threat_type (VARCHAR): Cyber, Physical, Personnel, etc.
- threat_level (VARCHAR): Low, Medium, High, Critical
- location (VARCHAR)
- status (VARCHAR): Active, Monitored, Resolved
- description (TEXT): Long text description
- reported_date (TIMESTAMP)
- base_id (INT, FOREIGN KEY): Affects which base

Learning Points:
- TEXT type for longer content (vs VARCHAR for short)
- Multiple classification fields (type, level, status)
*/

// ========================================
// YOUR TASK:
// ========================================
// Write the CREATE TABLE statements above in MySQL
// Then show me your queries!
// I will review them and explain what's correct/incorrect
