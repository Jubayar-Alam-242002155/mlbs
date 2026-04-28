/* ========================================
   DATABASE RELATIONSHIPS DIAGRAM
   Learn: How tables connect via Foreign Keys
   ======================================== */

/*
ENTITY RELATIONSHIP DIAGRAM (ERD)
====================================

                    BASES
                  ┌──────────┐
                  │ base_id  │ (PK)
                  │ base_name│
                  │ location │
                  │ commander│
                  └──────────┘
                       │
                       │ 1:Many relationship
                       │ (One base has many units)
                       │
                       ▼
                    UNITS
                  ┌──────────┐
                  │ unit_id  │ (PK)
                  │unit_name │
                  │base_id   │ (FK) ──┘
                  │unit_type │
                  └──────────┘
                       │
                       │ 1:Many relationship
                       │ (One unit has many missions)
                       │
                       ▼
                  MISSIONS
                  ┌──────────┐
                  │mission_id│ (PK)
                  │mission_ame
                  │status    │
                  │unit_id   │ (FK) ──┘
                  └──────────┘


                  SUPPLIES
                  ┌──────────┐
                  │supply_id │ (PK)
                  │item_name │
                  │category  │
                  │quantity  │
                  │base_id   │ (FK) ──┐ Points to BASES
                  └──────────┘        │
                                      │
                                  BASES
                                  (from above)


                  THREATS
                  ┌──────────┐
                  │threat_id │ (PK)
                  │threat_type
                  │level     │
                  │base_id   │ (FK) ──┐ Points to BASES
                  └──────────┘        │
                                      │
                                  BASES
                                  (from above)

====================================

RELATIONSHIPS EXPLAINED:

1. BASES → UNITS (1:Many)
   One base can have many units
   Example: Fort Liberty has 12 units
   
   Foreign Key: UNITS.base_id → BASES.base_id
   This means every unit must belong to exactly one base

2. UNITS → MISSIONS (1:Many)
   One unit can have many missions
   Example: 1st Infantry Regiment has 5 missions
   
   Foreign Key: MISSIONS.unit_id → UNITS.unit_id

3. BASES → SUPPLIES (1:Many)
   One base can store many supply items
   
   Foreign Key: SUPPLIES.base_id → BASES.base_id

4. BASES → THREATS (1:Many)
   One base can have many threats to monitor
   
   Foreign Key: THREATS.base_id → BASES.base_id

====================================

KEY CONCEPTS:

Primary Key (PK):
- Uniquely identifies each row
- Example: base_id = 1 is unique
- No two rows can have same PK
- Usually INT with AUTO_INCREMENT

Foreign Key (FK):
- Points to another table's Primary Key
- Creates the relationship
- Ensures data integrity
- Example: UNITS.base_id references BASES.base_id

Cardinality (1:Many, Many:Many, etc):
- 1:Many means one parent has many children
- Each child has only ONE parent
- Example: One base, many units

====================================

EXAMPLE QUERIES YOU'LL WRITE:

1. Simple SELECT
   SELECT * FROM bases;
   → Get all bases

2. WHERE clause
   SELECT * FROM units WHERE base_id = 1;
   → Get all units at base 1

3. INNER JOIN
   SELECT b.base_name, u.unit_name
   FROM bases b
   INNER JOIN units u ON b.base_id = u.base_id;
   → Get bases with their units

4. GROUP BY
   SELECT base_id, COUNT(*) as unit_count
   FROM units
   GROUP BY base_id;
   → Count units per base

5. LEFT JOIN with WHERE
   SELECT b.base_name, COUNT(u.unit_id) as units
   FROM bases b
   LEFT JOIN units u ON b.base_id = u.base_id
   WHERE b.base_name LIKE '%Fort%'
   GROUP BY b.base_id;
   → Get specific bases with unit counts

====================================

YOUR TASK SEQUENCE:

Step 1: Create all 5 tables with proper structure
        (I'll review your CREATE TABLE statements)

Step 2: Insert sample data
        (INSERT statements)

Step 3: Write SELECT queries
        (GET all, GET filtered)

Step 4: Write JOIN queries
        (Connect related tables)

Step 5: Write aggregate queries
        (COUNT, SUM, GROUP BY)

Each step builds on the previous!

====================================
*/
