# 🎖️ Military Logistics & Tactical Decision Support System (MLBS)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/Node.js-14%2B-green)](https://nodejs.org/)
[![MySQL Version](https://img.shields.io/badge/MySQL-8.0%2B-blue)](https://www.mysql.com/)

A comprehensive full-stack application for managing military bases, units, missions, supplies, and threats. Built with **Node.js/Express** backend and **vanilla JavaScript** frontend.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Requirements](#system-requirements)
- [Installation](#installation)
  - [Quick Start](#quick-start)
  - [Step-by-Step Setup](#step-by-step-setup)
- [Database Setup](#database-setup)
  - [Creating Database](#creating-database)
  - [Running Migrations & Triggers](#running-migrations--triggers)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [SQL Queries Reference](#sql-queries-reference)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### Core Functionality
- ✅ **Base Management** - Create, read, update, delete military bases
- ✅ **Unit Management** - Manage military units with personnel tracking
- ✅ **Mission Planning** - Track missions with status and priority levels
- ✅ **Supply Management** - Inventory tracking with low-stock alerts
- ✅ **Threat Monitoring** - Security threat management with escalation tracking
- ✅ **Analytics Dashboard** - Real-time statistics and reporting

### Advanced Features
- 🗄️ **66 SQL Queries** - Comprehensive database operations
- 🔔 **Automatic Triggers** - Database-level business logic automation
- 📊 **Audit Trail** - Complete change history for compliance
- 🔍 **Advanced Search** - LIKE, BETWEEN, IN filters
- 📈 **Reporting** - Summary statistics and analytics

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js 14+
- **Framework**: Express.js 4.18+
- **Database**: MySQL 8.0+
- **Driver**: mysql2/promise
- **Middleware**: CORS, body-parser

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Responsive design
- **JavaScript (ES6+)** - Vanilla JS (no frameworks)
- **Fetch API** - Async HTTP requests

### Additional Tools
- **dotenv** - Environment configuration
- **Git** - Version control
- **npm** - Package management

---

## 💻 System Requirements

### Minimum Requirements
- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher
- **MySQL**: v8.0 or higher
- **RAM**: 2GB minimum
- **Disk Space**: 500MB minimum

### Recommended
- **Node.js**: v18.0.0 or higher
- **MySQL**: v8.0.21 or higher
- **RAM**: 4GB
- **Storage**: SSD (faster performance)

### Supported Operating Systems
- ✅ Windows (10, 11, Server 2019+)
- ✅ macOS (10.14+)
- ✅ Linux (Ubuntu 18.04+, CentOS 7+)

---

## 📥 Installation

### Quick Start (5 minutes)

```bash
# 1. Clone repository
git clone https://github.com/yourusername/mlbs.git
cd mlbs

# 2. Install backend dependencies
cd backend
npm install
cd ..

# 3. Setup environment
cp backend/.env.example backend/.env
# Edit backend/.env with your MySQL credentials

# 4. Setup database
mysql -u root -p mlbs_db < database/sql_queries_50.sql

# 5. Start backend
cd backend
npm start

# 6. Open frontend
# Navigate to http://localhost:3000 in your browser
```

### Step-by-Step Setup

See [INSTALLATION.md](./INSTALLATION.md) for detailed setup instructions with screenshots and troubleshooting.

See [DATABASE_SETUP.md](./DATABASE_SETUP.md) for comprehensive database configuration guide.

---

## 🗄️ Database Setup

### Prerequisites
- MySQL 8.0+ installed and running
- MySQL command-line client or MySQL Workbench
- Admin/root access to MySQL

### Creating Database

**Option 1: Command Line (Recommended)**

```bash
# 1. Connect to MySQL
mysql -u root -p

# 2. Run in MySQL prompt:
CREATE DATABASE IF NOT EXISTS mlbs_db;
USE mlbs_db;
```

**Option 2: MySQL Workbench**
1. Open MySQL Workbench
2. Click "Create New Schema"
3. Name: `mlbs_db`
4. Click "Apply"

### Running Migrations & Triggers

The project includes 66 pre-built SQL queries with 6 active database triggers.

```bash
# Run all migrations and triggers
mysql -u root -p mlbs_db < database/sql_queries_50.sql

# Verify triggers were created
mysql -u root -p mlbs_db
SHOW TRIGGERS;
```

### What Gets Created

**5 Core Tables:**
1. `bases` - Military base information
2. `units` - Military units and personnel
3. `missions` - Mission planning and tracking
4. `supplies` - Inventory management
5. `threats` - Security threat monitoring

**3 Audit Tables (Trigger Logging):**
1. `supply_alerts` - Low stock alerts
2. `mission_history` - Mission change audit trail
3. `threat_history` - Threat escalation tracking

**6 Active Triggers:**
- Auto-log low stock supplies on INSERT/UPDATE
- Log mission status changes
- Log threat escalations
- Auto-update timestamps on modifications

---

## ⚙️ Configuration

### Environment Variables

Create `backend/.env` from template:

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
# MySQL Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mlbs_db

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

**Environment Variables Explained:**

| Variable | Purpose | Default |
|----------|---------|---------|
| `DB_HOST` | MySQL server address | localhost |
| `DB_PORT` | MySQL port number | 3306 |
| `DB_USER` | MySQL username | root |
| `DB_PASSWORD` | MySQL password | (set your password) |
| `DB_NAME` | Database name | mlbs_db |
| `PORT` | Express server port | 3000 |
| `NODE_ENV` | Environment (dev/prod) | development |
| `CORS_ORIGIN` | Allowed frontend URLs | * |

---

## 🚀 Running the Application

### Start Backend Server

```bash
cd backend
npm install      # First time only
npm start        # Starts on http://localhost:3000
```

**Output should show:**
```
Server is running on http://localhost:3000
Database connected successfully
```

### Access Frontend

Open browser and navigate to:
```
http://localhost:3000
```

### Stop Server

Press `Ctrl+C` in terminal

### Development Mode

For auto-reload on file changes (requires nodemon):

```bash
npm install --save-dev nodemon
npm run dev
```

---

## 📁 Project Structure

```
mlbs/
├── backend/
│   ├── config/
│   │   └── database.js          # MySQL connection config
│   ├── controllers/
│   │   ├── analyticsController.js
│   │   ├── baseController.js
│   │   ├── dashboardController.js
│   │   ├── missionController.js
│   │   ├── supplyController.js
│   │   ├── threatController.js
│   │   └── unitController.js
│   ├── routes/
│   │   ├── analyticsRoutes.js
│   │   ├── baseRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── missionRoutes.js
│   │   ├── supplyRoutes.js
│   │   ├── threatRoutes.js
│   │   └── unitRoutes.js
│   ├── services/
│   │   ├── analyticsService.js  # 16 helper functions
│   │   ├── baseService.js       # Base queries
│   │   ├── missionService.js    # Mission queries
│   │   ├── supplyService.js     # Supply queries
│   │   ├── threatService.js     # Threat queries
│   │   └── unitService.js       # Unit queries
│   ├── server.js                # Express app entry point
│   ├── package.json             # Dependencies
│   └── .env.example             # Environment template
│
├── frontend/
│   ├── index.html               # Main template
│   ├── assets/
│   │   ├── css/
│   │   │   ├── dashboard.css
│   │   │   └── style.css
│   │   └── js/
│   │       └── app.js           # Client-side logic
│   └── pages/                   # Additional pages
│
├── database/
│   ├── sql_queries_50.sql       # All 66 queries & triggers
│   ├── schema_guide.sql         # Schema documentation
│   ├── relationships.md         # Table relationships
│   └── 50_queries.sql           # Original 50 queries
│
├── SQL_QUERIES_GUIDE.html       # Complete reference guide (66 queries)
├── README.md                    # This file
├── INSTALLATION.md              # Detailed setup guide
├── DATABASE_SETUP.md            # Database configuration
├── SETUP_BACKEND.md             # Backend setup notes
├── .gitignore                   # Git exclusions
└── .env.example                 # Environment template
```

---

## 🔌 API Endpoints

### Base Management
```
GET    /api/bases                    # Get all bases
GET    /api/bases/:id                # Get single base
POST   /api/bases                    # Create base
PUT    /api/bases/:id                # Update base
DELETE /api/bases/:id                # Delete base
GET    /api/bases/search?keyword=... # Search bases
GET    /api/bases/filter-by-locations # Filter by location
```

### Unit Management
```
GET    /api/units                    # Get all units
GET    /api/units/:id                # Get single unit
POST   /api/units                    # Create unit
PUT    /api/units/:id                # Update unit
DELETE /api/units/:id                # Delete unit
```

### Mission Management
```
GET    /api/missions                 # Get all missions
GET    /api/missions/:id             # Get single mission
POST   /api/missions                 # Create mission
PUT    /api/missions/:id             # Update mission
DELETE /api/missions/:id             # Delete mission
GET    /api/missions/search?keyword=... # Search missions
GET    /api/missions/date-range?start=...&end=... # Date filter
GET    /api/missions/filter-by-priority?priorities=... # Priority filter
```

### Supply Management
```
GET    /api/supplies                 # Get all supplies
GET    /api/supplies/:id             # Get single supply
POST   /api/supplies                 # Create supply
PUT    /api/supplies/:id             # Update supply
DELETE /api/supplies/:id             # Delete supply
GET    /api/supplies/search?keyword=... # Search supplies
GET    /api/supplies/range?minQty=...&maxQty=... # Quantity range
```

### Threat Management
```
GET    /api/threats                  # Get all threats
GET    /api/threats/:id              # Get single threat
POST   /api/threats                  # Create threat
PUT    /api/threats/:id              # Update threat
DELETE /api/threats/:id              # Delete threat
GET    /api/threats/search?keyword=... # Search by type
GET    /api/threats/filter-by-level?levels=... # Filter by level
```

### Analytics & Reporting
```
GET    /api/analytics/summary              # Dashboard summary
GET    /api/analytics/units-by-strength    # Personnel range analytics
GET    /api/analytics/mission-stats        # Mission statistics
GET    /api/analytics/supply-metrics       # Supply metrics
GET    /api/analytics/supply-alerts        # Low stock alerts
GET    /api/analytics/mission-changes      # Mission change history
GET    /api/analytics/threat-escalations   # Threat escalations
GET    /api/analytics/audit-summary        # Complete audit stats
```

### Dashboard
```
GET    /api/dashboard/summary        # All summary data
```

**Full API documentation:** See [API.md](./API.md) (optional advanced reference)

---

## 📚 SQL Queries Reference

The project includes **66 comprehensive SQL queries** covering:

- ✅ DDL (Database Definition): CREATE, ALTER, DROP
- ✅ DML (Data Manipulation): INSERT, UPDATE, DELETE, SELECT
- ✅ Filtering: WHERE, AND, OR, BETWEEN, IN, LIKE
- ✅ Aggregates: COUNT, SUM, AVG, MIN, MAX
- ✅ Grouping: GROUP BY, HAVING
- ✅ Joins: INNER JOIN, LEFT JOIN
- ✅ Triggers: 6 active database triggers with automation
- ✅ Audit: 3 audit tables with complete change tracking

### View Complete Guide

Open the HTML guide in your browser:
```
SQL_QUERIES_GUIDE.html
```

Or access via:
1. Open `SQL_QUERIES_GUIDE.html` in browser
2. Press `Ctrl+P` to print
3. Choose "Save as PDF"

---

## 🐛 Troubleshooting

### Database Connection Issues

**Error: "ER_ACCESS_DENIED_FOR_USER"**
```
Solution: Check MySQL credentials in .env file
- Verify DB_USER and DB_PASSWORD
- Default user is usually 'root'
```

**Error: "ER_BAD_DB_ERROR"**
```
Solution: Database doesn't exist
1. mysql -u root -p
2. CREATE DATABASE mlbs_db;
3. Restart application
```

**Error: "ECONNREFUSED"**
```
Solution: MySQL not running
- Windows: services.msc → Start MySQL80
- macOS: brew services start mysql
- Linux: sudo systemctl start mysql
```

### Application Issues

**Port 3000 already in use**
```
Solution 1: Kill process on port 3000
- Windows: netstat -ano | findstr :3000, taskkill /PID [PID] /F
- macOS: lsof -ti:3000 | xargs kill -9
- Linux: lsof -i :3000 | awk 'NR!=1 {print $2}' | xargs kill -9

Solution 2: Use different port
- Edit backend/.env: PORT=3001
```

**npm dependencies not found**
```
Solution: Reinstall dependencies
1. rm -rf node_modules package-lock.json
2. npm install
3. npm start
```

**Triggers not working**
```
Solution: Re-run trigger setup
1. mysql -u root -p mlbs_db
2. Show triggers;
3. If empty, run: mysql -u root -p mlbs_db < database/sql_queries_50.sql
```

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for more solutions.

---

## 📊 Test Data

The database comes with pre-populated test data:
- **6 Bases** across the USA
- **10 Units** with personnel strength
- **5 Missions** with various statuses
- **12 Supply Items** with inventory levels
- **10 Threats** with different severity levels

---

## 🔐 Security Notes

### Development Only
This project is configured for **development/educational use only**.

For production deployment:
1. ✅ Change default MySQL password
2. ✅ Use environment-specific configurations
3. ✅ Enable HTTPS
4. ✅ Implement authentication
5. ✅ Add rate limiting
6. ✅ Validate all inputs
7. ✅ Use connection pooling
8. ✅ Enable firewall rules

---

## 📖 Additional Documentation

- **[INSTALLATION.md](./INSTALLATION.md)** - Detailed installation with screenshots
- **[DATABASE_SETUP.md](./DATABASE_SETUP.md)** - Database configuration guide
- **[SETUP_BACKEND.md](./SETUP_BACKEND.md)** - Backend-specific setup
- **[SQL_QUERIES_GUIDE.html](./SQL_QUERIES_GUIDE.html)** - 66 queries reference
- **[API.md](./API.md)** - Complete API documentation (optional)

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see [LICENSE](./LICENSE) file for details.

---

## 📧 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- Review [SQL_QUERIES_GUIDE.html](./SQL_QUERIES_GUIDE.html) for query details

---

## 🎓 Educational Value

**Perfect for learning:**
- Full-stack web development
- Express.js REST APIs
- MySQL database design
- Database triggers and automation
- Frontend-backend communication
- CRUD operations
- SQL query patterns

**66 SQL queries covering 20+ patterns** make this ideal for SQL education.

---

## 📈 Project Stats

- **66 SQL Queries** - Comprehensive database operations
- **6 Database Triggers** - Business logic automation
- **20+ SQL Patterns** - Complete SQL education
- **4 Audit Tables** - Change tracking and compliance
- **12 API Endpoints** - RESTful operations
- **5 Main Tables** - Normalized schema
- **100% Functional** - Ready for production setup

---

**Version:** 1.0.0  
**Last Updated:** April 29, 2026  
**Status:** ✅ Production Ready (after security hardening)

