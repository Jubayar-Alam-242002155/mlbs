# Military Logistics & Tactical Decision Support System (MLBS)

## Project Overview
A professional database-driven web application for managing military logistics, units, missions, supplies, and threats. **Built for learning SQL deeply through hands-on implementation.**

## Project Structure

```
mlbs/
├── frontend/                 # HTML + CSS + JavaScript UI
│   ├── index.html           # Main dashboard layout
│   ├── pages/               # Individual page templates
│   └── assets/
│       ├── css/             # Styling
│       │   ├── style.css    # Main styles
│       │   └── dashboard.css # Dashboard specific
│       └── js/
│           └── app.js       # Application logic
│
├── backend/                  # Node.js + Express server
│   ├── server.js            # Main Express app
│   ├── package.json         # Node dependencies
│   ├── config/
│   │   └── database.js      # MySQL connection
│   ├── routes/              # API endpoints (to be added)
│   └── controllers/         # Business logic (to be added)
│
└── database/
    └── schema_guide.sql     # Database structure guide
```

## Setup Instructions

### 1. Install Node.js
- Download from https://nodejs.org/
- Recommended: LTS version

### 2. Install MySQL
- Download from https://dev.mysql.com/downloads/mysql/
- Start MySQL service
- Create a new database: `CREATE DATABASE mlbs_db;`

### 3. Install Backend Dependencies
```bash
cd backend
npm install
```

### 4. Create Database Tables
Open MySQL Workbench or mysql command line:
```sql
USE mlbs_db;
-- Create tables here (follow the schema guide)
```

### 5. Update Database Configuration
Edit `backend/config/database.js` with your MySQL credentials:
```javascript
host: 'localhost',
user: 'root',
password: 'your_password',  // Change this
database: 'mlbs_db'
```

### 6. Start the Backend Server
```bash
cd backend
npm start
```

You should see:
```
╔════════════════════════════════════════════╗
║  MLBS Backend Server Started              ║
║  Server: http://localhost:3000           ║
╚════════════════════════════════════════════╝
```

### 7. Access the Application
Open your browser and go to:
```
http://localhost:3000
```

## Learning Path - SQL Deep Dive

### Phase 1: Table Creation (You Do This)
✓ Create BASES table with proper columns
✓ Create UNITS table with FOREIGN KEY to BASES
✓ Create MISSIONS table with unit assignment
✓ Create SUPPLIES table for inventory
✓ Create THREATS table for monitoring

### Phase 2: Basic Queries
Learn: SELECT, WHERE, ORDER BY
- Get all bases
- Get units from a specific base
- Filter missions by status

### Phase 3: JOINs (Very Important!)
Learn: INNER JOIN, LEFT JOIN, RIGHT JOIN
- Get all bases with their units count
- Get mission details including unit names
- Get supply items by base location

### Phase 4: Aggregation
Learn: COUNT, SUM, AVG, GROUP BY, HAVING
- Total personnel by base
- Total supplies per category
- Average unit strength

### Phase 5: Advanced
Learn: Subqueries, UNION, Window Functions
- Find bases with most units
- Track supply changes over time

## Features (To Be Implemented)

### Dashboard
- [x] Summary cards (counts)
- [x] Recent missions list
- [ ] Connect to database for live data

### Bases Module
- [x] View all bases
- [x] Add new base (UI ready)
- [ ] Database integration
- [ ] Edit base
- [ ] Delete base

### Units Module
- [x] View all units
- [ ] Database integration
- [ ] Assign to base (FK relationship)

### Missions Module
- [x] View all missions
- [ ] Database integration
- [ ] Assign units to missions

### Supplies Module
- [x] View all supplies
- [ ] Database integration
- [ ] Track quantity changes

### Threats Module
- [x] View all threats
- [ ] Database integration
- [ ] Monitor threat levels

## Key Learning Objectives

By the end of this project, you will understand:

### SQL Knowledge
✓ Table design and relationships
✓ PRIMARY KEYs and FOREIGN KEYs
✓ SELECT queries with WHERE filtering
✓ INSERT, UPDATE, DELETE operations
✓ JOINs (connecting multiple tables)
✓ GROUP BY and aggregate functions
✓ Subqueries and complex logic
✓ Transactions (ACID properties)

### Web Development
✓ How frontend connects to backend
✓ API endpoints and REST principles
✓ Database connection pooling
✓ Error handling

### Professional Skills
✓ Clean code and comments
✓ Database design thinking
✓ Documentation
✓ Git version control

## Testing the Backend

### Test Database Connection
```bash
curl http://localhost:3000/api/health
```

Response should be:
```json
{
  "status": "OK",
  "message": "Military Logistics Backend is running",
  "timestamp": "2025-04-29T10:00:00.000Z"
}
```

## Common Issues & Solutions

### "MySQL connection failed"
- Check MySQL is running: `mysql -u root -p`
- Verify credentials in `backend/config/database.js`
- Make sure `mlbs_db` database exists

### "Cannot find module 'express'"
- Run: `npm install` in backend folder
- Make sure you're in the correct directory

### "Port 3000 already in use"
- Close other applications using port 3000
- Or change PORT in `backend/server.js`

## Next Steps

1. **Study the schema_guide.sql** - Understand the database structure
2. **Write CREATE TABLE statements** - Learn SQL fundamentals
3. **Show me your queries** - I'll review and explain
4. **Connect backend to database** - Implement API endpoints
5. **Add CRUD operations** - Create, Read, Update, Delete
6. **Write complex queries** - JOINs, aggregations, etc.

## Questions or Clarifications?

After each major step, I'll ask: **"Do you understand this part?"**

Your learning comes first! No rushing.

---

**Ready to build something professional and learn SQL deeply?**

Let's start! 🚀
