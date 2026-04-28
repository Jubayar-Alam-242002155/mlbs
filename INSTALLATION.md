# 📥 Installation Guide

Complete step-by-step instructions to download, install, and run the MLBS project.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Clone Repository](#clone-repository)
3. [Install Dependencies](#install-dependencies)
4. [Configure Environment](#configure-environment)
5. [Setup Database](#setup-database)
6. [Start Application](#start-application)
7. [Verify Installation](#verify-installation)

---

## ✅ Prerequisites

Before starting, ensure you have installed:

### 1. Node.js & npm

**Download:** https://nodejs.org/ (LTS version recommended)

**Verify installation:**
```bash
node --version      # Should be v14.0.0 or higher
npm --version       # Should be v6.0.0 or higher
```

**Windows:**
- Download installer from nodejs.org
- Run installer and follow prompts
- Restart command prompt

**macOS:**
```bash
# Using Homebrew
brew install node

# Or download from nodejs.org
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install nodejs npm
```

### 2. MySQL 8.0+

**Download:** https://dev.mysql.com/downloads/mysql/

**Verify installation:**
```bash
mysql --version     # Should be 8.0 or higher
```

**Windows:**
- Download MySQL installer
- Run installer (mysql-installer-community)
- Choose "Developer Default" setup type
- Follow configuration wizard
- Set password for root user

**macOS:**
```bash
# Using Homebrew
brew install mysql
brew services start mysql

# Or download from mysql.com
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

### 3. Git (Optional but recommended)

**Download:** https://git-scm.com/

**Verify:**
```bash
git --version
```

### 4. Text Editor (Optional)

Recommended editors:
- Visual Studio Code (https://code.visualstudio.com/)
- Sublime Text (https://www.sublimetext.com/)
- Atom (https://atom.io/)

---

## 📦 Clone Repository

### Option 1: Using Git (Recommended)

```bash
# Open terminal/command prompt
git clone https://github.com/yourusername/mlbs.git
cd mlbs
```

### Option 2: Download ZIP

1. Go to GitHub repository
2. Click "Code" button
3. Click "Download ZIP"
4. Extract ZIP file
5. Open terminal in extracted folder

### Verify Download

```bash
# Check files were downloaded
ls -la              # macOS/Linux
dir                 # Windows

# Should see:
# backend/
# frontend/
# database/
# README.md
# etc.
```

---

## 🔧 Install Dependencies

### Backend Dependencies

```bash
# Navigate to backend folder
cd backend

# Install npm packages
npm install

# Wait for installation to complete
# Should take 1-2 minutes
```

**Expected output:**
```
up to date, audited X packages
```

### Verify Installation

```bash
# Check if packages installed
ls node_modules

# Should see folders like:
# express/
# mysql2/
# cors/
# dotenv/
```

---

## ⚙️ Configure Environment

### Create .env File

```bash
# In backend folder
cp .env.example .env

# Or manually create backend/.env
```

### Edit .env File

Open `backend/.env` in text editor:

```env
# MySQL Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mlbs_db

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

**⚠️ Important:** Replace `your_mysql_password` with your actual MySQL root password set during installation.

### Configuration Reference

| Setting | Value | Purpose |
|---------|-------|---------|
| `DB_HOST` | `localhost` | MySQL server location |
| `DB_PORT` | `3306` | MySQL port (default) |
| `DB_USER` | `root` | MySQL username |
| `DB_PASSWORD` | `your_password` | MySQL password |
| `DB_NAME` | `mlbs_db` | Database name to create |
| `PORT` | `3000` | Express server port |
| `NODE_ENV` | `development` | Development mode |
| `CORS_ORIGIN` | `*` | Allow all origins (dev) |

---

## 🗄️ Setup Database

### Step 1: Start MySQL Server

**Windows:**
```bash
# Open Services (services.msc)
# Find "MySQL80"
# Right-click → Start

# Or use command:
net start MySQL80
```

**macOS:**
```bash
brew services start mysql

# Or if not using Homebrew:
mysql.server start
```

**Linux:**
```bash
sudo systemctl start mysql

# Verify it's running:
sudo systemctl status mysql
```

### Step 2: Connect to MySQL

```bash
# Open MySQL command line
mysql -u root -p

# Enter your password when prompted
# You should see:
# mysql>
```

### Step 3: Create Database

```sql
-- In MySQL prompt, run:
CREATE DATABASE IF NOT EXISTS mlbs_db;

-- Verify creation:
SHOW DATABASES;

-- You should see "mlbs_db" in the list
```

### Step 4: Exit MySQL

```sql
exit;
```

### Step 5: Run SQL Migrations

This creates all tables, triggers, and inserts test data:

```bash
# Go to project root
cd ..

# Run the SQL file
mysql -u root -p mlbs_db < database/sql_queries_50.sql

# Enter your password when prompted
```

**What this does:**
- ✅ Creates 5 main tables (bases, units, missions, supplies, threats)
- ✅ Creates 3 audit tables (supply_alerts, mission_history, threat_history)
- ✅ Creates 6 database triggers for automation
- ✅ Inserts sample data (6 bases, 10 units, 5 missions, etc.)

### Step 6: Verify Database Setup

```bash
# Connect to MySQL
mysql -u root -p mlbs_db

# Check tables
SHOW TABLES;

# Expected output (8 tables):
# bases
# missions
# mission_history
# supplies
# supply_alerts
# threats
# threat_history
# units

# Check triggers
SHOW TRIGGERS;

# Expected output (6 triggers):
# trigger_bases_timestamp
# trigger_low_stock_alert
# trigger_low_stock_insert
# trigger_mission_status_change
# trigger_missions_timestamp
# trigger_threat_level_change
# trigger_units_timestamp

# View sample data
SELECT COUNT(*) as base_count FROM bases;
SELECT COUNT(*) as unit_count FROM units;
SELECT COUNT(*) as mission_count FROM missions;

# Exit
exit;
```

---

## 🚀 Start Application

### Start Backend Server

```bash
# Navigate to backend
cd backend

# Start the server
npm start

# Expected output:
# Server is running on http://localhost:3000
# Connected to MySQL database
# All routes registered
```

**✅ If you see this, backend is running successfully!**

### Access Frontend

Open your web browser and navigate to:
```
http://localhost:3000
```

**You should see:**
- Login page or dashboard
- Navigation menu (Dashboard, Bases, Units, Missions, etc.)
- Data tables with sample data

### Keep Backend Running

- **Don't close the terminal** - it keeps the server running
- To stop: Press `Ctrl+C`
- To restart: Type `npm start` again

---

## ✔️ Verify Installation

### Check All Components

**1. Node.js & npm**
```bash
node --version      # v14+
npm --version       # v6+
```

**2. MySQL Server**
```bash
mysql --version     # 8.0+
```

**3. Database Connection**
```bash
mysql -u root -p mlbs_db -e "SELECT COUNT(*) FROM bases;"
# Should return: COUNT(*): 6
```

**4. Backend Server**
```bash
curl http://localhost:3000/api/dashboard/summary
# Should return JSON data (if curl installed)
```

**5. Frontend**
- Open http://localhost:3000 in browser
- Should load without errors
- Dashboard should show data

---

## 🧪 Test Data

The database comes pre-populated with:

**Bases (6 total):**
- Fort Liberty - North Carolina
- Fort Hood - Texas
- Camp Lejeune - North Carolina
- Joint Base Lewis-McChord - Washington
- Naval Station Norfolk - Virginia
- Green Uni - Bangladesh

**Units (10 total):**
- 1st Infantry Regiment
- 2nd Armor Battalion
- 3rd Cavalry Regiment
- Artillery Company A
- Combat Support Squadron
- Marine Expeditionary Unit
- Medical Battalion
- Mountain Warfare Company
- Naval Task Force
- Supply Company

**Missions (5 total):**
- Various statuses (Pending, In Progress, Completed)
- Different priorities (Low, Medium, High, Critical)

---

## 🆘 Troubleshooting

### Issue: Port 3000 Already in Use

```bash
# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# macOS/Linux:
lsof -i :3000
kill -9 [PID]
```

**Alternative:** Use different port in .env
```
PORT=3001
```

### Issue: MySQL Password Not Working

```bash
# Reset MySQL password (Windows):
mysql -u root < NUL

# Reset MySQL password (macOS/Linux):
sudo mysql

# Inside MySQL:
ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
FLUSH PRIVILEGES;
exit;
```

### Issue: Database Connection Failed

1. Check .env file for correct credentials
2. Verify MySQL is running
3. Test connection:
```bash
mysql -u root -p mlbs_db -e "SELECT 1;"
```

### Issue: Tables Not Created

```bash
# Re-run migrations:
mysql -u root -p mlbs_db < database/sql_queries_50.sql
```

### Issue: npm install Fails

```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install

# Or use yarn:
npm install -g yarn
yarn install
```

---

## 📱 Accessing the Application

### Local Access (Same Computer)
```
http://localhost:3000
```

### Network Access (Other Computers)
```
http://[your-ip-address]:3000
```

**Find your IP address:**
- Windows: `ipconfig` (look for IPv4 Address)
- macOS: `ifconfig` (look for inet)
- Linux: `hostname -I`

---

## 🛑 Stopping the Application

### Stop Backend Server
- Press `Ctrl+C` in terminal where server is running

### Stop MySQL
**Windows:**
```bash
net stop MySQL80
```

**macOS:**
```bash
brew services stop mysql
```

**Linux:**
```bash
sudo systemctl stop mysql
```

---

## 📚 Next Steps

1. **Explore the Application**
   - Click through all menus
   - Try creating/editing records
   - View analytics dashboard

2. **Review Code**
   - Check backend/server.js
   - Review service files in backend/services/
   - Examine frontend/assets/js/app.js

3. **Study SQL Queries**
   - Open SQL_QUERIES_GUIDE.html
   - Print/save as PDF
   - Review all 66 queries with explanations

4. **Customize**
   - Modify database schema
   - Add new endpoints
   - Enhance frontend UI

---

## ✅ Installation Complete!

Your MLBS system is ready to use. 

**Happy coding! 🎖️**

For more information, see:
- [README.md](./README_GITHUB.md) - Main documentation
- [DATABASE_SETUP.md](./DATABASE_SETUP.md) - Database guide
- [SQL_QUERIES_GUIDE.html](./SQL_QUERIES_GUIDE.html) - 66 queries reference
