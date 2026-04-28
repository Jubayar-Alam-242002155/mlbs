# 🆘 Troubleshooting Guide

Solutions for common issues with the MLBS project.

## Table of Contents
1. [Installation Issues](#installation-issues)
2. [Database Issues](#database-issues)
3. [Backend Server Issues](#backend-server-issues)
4. [Frontend Issues](#frontend-issues)
5. [API/Data Issues](#api--data-issues)
6. [Environment Issues](#environment-issues)
7. [Performance Issues](#performance-issues)

---

## Installation Issues

### Issue: npm install fails

**Error:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**

1. **Clear npm cache:**
```bash
npm cache clean --force
npm install
```

2. **Use npm ci (clean install):**
```bash
npm ci
```

3. **Use --legacy-peer-deps flag:**
```bash
npm install --legacy-peer-deps
```

4. **Check Node.js version:**
```bash
node --version    # Should be v14+
npm --version     # Should be v6+
```

5. **Delete node_modules and reinstall:**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

### Issue: Git clone fails

**Error:**
```
fatal: unable to access 'https://github.com/...': SSL certificate problem
```

**Solutions:**

1. **Disable SSL verification (temporary):**
```bash
git config --global http.sslVerify false
git clone https://github.com/yourusername/mlbs.git
git config --global http.sslVerify true
```

2. **Use SSH instead:**
```bash
git clone git@github.com:yourusername/mlbs.git
```

3. **Check internet connection and firewall**

---

### Issue: Node.js not found

**Error:**
```
node: command not found
```

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Verify installation:
```bash
node --version
npm --version
```
3. Restart terminal/command prompt

---

## Database Issues

### Issue: MySQL Connection Refused

**Error:**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solutions:**

1. **Check if MySQL is running:**

**Windows:**
```bash
# Check services
services.msc
# Find MySQL80 and click Start

# Or use command:
net start MySQL80
```

**macOS:**
```bash
brew services start mysql
```

**Linux:**
```bash
sudo systemctl start mysql
sudo systemctl status mysql
```

2. **Check MySQL socket (macOS specific):**
```bash
mysql.server start
```

3. **Verify MySQL port:**
```bash
mysql -u root -p -h 127.0.0.1 --port 3306
```

---

### Issue: Access Denied for User

**Error:**
```
Error: ER_ACCESS_DENIED_FOR_USER 'root'@'localhost'
```

**Solutions:**

1. **Check .env credentials:**
```bash
# Open backend/.env
# Verify DB_USER and DB_PASSWORD are correct
```

2. **Test MySQL connection:**
```bash
mysql -u root -p
# Enter your password

# If password is blank:
mysql -u root
```

3. **Reset MySQL password:**

**Windows:**
```bash
# Stop MySQL
net stop MySQL80

# Start in safe mode
mysqld --skip-grant-tables

# In another terminal:
mysql -u root
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
exit;

# Restart MySQL normally
net start MySQL80
```

**macOS/Linux:**
```bash
sudo /usr/local/mysql/support-files/mysql.server stop
sudo mysqld_safe --skip-grant-tables &
mysql -u root
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
exit;
sudo /usr/local/mysql/support-files/mysql.server restart
```

---

### Issue: Database 'mlbs_db' doesn't exist

**Error:**
```
Error: ER_BAD_DB_ERROR 'mlbs_db'
```

**Solutions:**

1. **Create database:**
```bash
mysql -u root -p

# In MySQL prompt:
CREATE DATABASE mlbs_db;
exit;
```

2. **Run migrations:**
```bash
mysql -u root -p mlbs_db < database/sql_queries_50.sql
```

3. **Verify database was created:**
```bash
mysql -u root -p -e "SHOW DATABASES;"
# Should see mlbs_db in the list
```

---

### Issue: Tables don't exist

**Error:**
```
Error: ER_NO_SUCH_TABLE 'mlbs_db.bases'
```

**Solutions:**

1. **Re-run SQL migrations:**
```bash
mysql -u root -p mlbs_db < database/sql_queries_50.sql
```

2. **Check what tables exist:**
```bash
mysql -u root -p mlbs_db -e "SHOW TABLES;"
```

3. **Manual table creation:**
See [DATABASE_SETUP.md](./DATABASE_SETUP.md) section "Manual Setup"

---

### Issue: Triggers not working

**Error:**
```
Low stock alerts not being logged
Mission history not recording changes
```

**Solutions:**

1. **Check if triggers exist:**
```bash
mysql -u root -p mlbs_db -e "SHOW TRIGGERS;"
# Should show 6 triggers
```

2. **Re-create triggers:**
```bash
# Extract trigger section from database/sql_queries_50.sql
# Run queries 51-60 in MySQL

# Or re-run entire file:
mysql -u root -p mlbs_db < database/sql_queries_50.sql
```

3. **Verify trigger syntax:**
```bash
mysql -u root -p mlbs_db
SHOW CREATE TRIGGER trigger_low_stock_alert\G
exit;
```

---

## Backend Server Issues

### Issue: Port 3000 already in use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solutions:**

1. **Find process using port:**

**Windows:**
```bash
netstat -ano | findstr :3000
# Find PID in last column
taskkill /PID [PID] /F
```

**macOS/Linux:**
```bash
lsof -i :3000
# Find PID
kill -9 [PID]
```

2. **Use different port:**
```bash
# Edit backend/.env
PORT=3001

# Restart server
npm start
```

3. **Wait a moment and retry:**
Sometimes port doesn't release immediately
```bash
wait 5 seconds
npm start
```

---

### Issue: Server won't start

**Error:**
```
Error: connect ECONNREFUSED
Cannot find module 'express'
```

**Solutions:**

1. **Check if in correct directory:**
```bash
cd backend
pwd  # Should show .../mlbs/backend
ls   # Should see server.js
```

2. **Reinstall dependencies:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm start
```

3. **Check for syntax errors:**
```bash
node -c server.js
# If valid, output will be silent
```

4. **Check Node.js version:**
```bash
node --version   # Should be v14+
```

---

### Issue: Cannot find module

**Error:**
```
Cannot find module 'express'
Cannot find module 'mysql2'
```

**Solutions:**

1. **Ensure you're in backend folder:**
```bash
cd backend
```

2. **Install missing packages:**
```bash
npm install
```

3. **Check package.json:**
```bash
# Verify dependencies section includes:
"express": "^4.18.2"
"mysql2": "^3.6.0"
"cors": "^2.8.5"
"dotenv": "^16.0.3"
"body-parser": "^1.20.2"
```

4. **Reinstall all packages:**
```bash
npm install --force
```

---

### Issue: Error: ENOENT: no such file or directory

**Error:**
```
Error: ENOENT: no such file or directory, open '.env'
```

**Solutions:**

1. **Create .env file:**
```bash
cd backend
cp .env.example .env
```

2. **Edit .env with correct values:**
```bash
# Edit backend/.env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mlbs_db
PORT=3000
NODE_ENV=development
CORS_ORIGIN=*
```

3. **Restart server:**
```bash
npm start
```

---

## Frontend Issues

### Issue: Blank page or errors loading

**Solutions:**

1. **Clear browser cache:**
- Chrome: Ctrl+Shift+Delete
- Firefox: Ctrl+Shift+Delete
- Safari: Cmd+Option+E

2. **Check browser console for errors:**
- Press F12 to open Developer Tools
- Go to Console tab
- Look for red error messages

3. **Verify backend is running:**
```bash
curl http://localhost:3000/api/dashboard/summary
# Should return JSON, not 404
```

4. **Check if page loads at all:**
- Open http://localhost:3000
- If blank page, check backend logs
- Press F12 to see console errors

---

### Issue: No data showing in tables

**Solutions:**

1. **Verify database has data:**
```bash
mysql -u root -p mlbs_db -e "SELECT COUNT(*) FROM bases;"
# Should show count > 0
```

2. **Check network requests:**
- Press F12 to open Developer Tools
- Go to Network tab
- Reload page
- Check if API calls succeed (status 200)
- Click each request to see response

3. **Verify API endpoints exist:**
```bash
curl http://localhost:3000/api/bases
curl http://localhost:3000/api/units
curl http://localhost:3000/api/missions
```

4. **Check browser console for errors:**
- Press F12
- Go to Console tab
- Look for fetch or CORS errors

---

### Issue: CORS errors

**Error:**
```
Access to XMLHttpRequest at 'http://localhost:3000/api/bases' from origin
'http://127.0.0.1:3000' has been blocked by CORS policy
```

**Solutions:**

1. **Check CORS_ORIGIN in .env:**
```bash
# Should be * for development
CORS_ORIGIN=*
```

2. **Restart backend after changing .env:**
```bash
# Stop server (Ctrl+C)
npm start
```

3. **Use same host/port:**
- Use http://localhost:3000
- NOT http://127.0.0.1:3000
- They're treated as different origins

---

## API & Data Issues

### Issue: 404 Not Found

**Error:**
```
GET http://localhost:3000/api/bases → 404
```

**Solutions:**

1. **Verify endpoint exists:**
- Check [API.md](./API.md) for correct endpoints
- Check backend/routes/ for registered routes

2. **Check request method:**
- GET for retrieving data
- POST for creating
- PUT for updating
- DELETE for removing

3. **Verify spelling and case:**
- /api/bases (not /api/base)
- /api/units (not /api/unit)

---

### Issue: 500 Internal Server Error

**Error:**
```
GET http://localhost:3000/api/bases → 500
```

**Solutions:**

1. **Check backend logs:**
- Look at terminal where `npm start` is running
- Find error message with stack trace

2. **Common causes:**
- Database connection failed
- SQL syntax error
- Missing/null fields
- Incorrect data types

3. **Verify database connection:**
```bash
mysql -u root -p mlbs_db -e "SELECT 1;"
# If this fails, database issue
```

4. **Check .env values:**
```bash
# Verify all DB_ settings are correct
cat backend/.env
```

---

### Issue: Inconsistent data between backend and database

**Solutions:**

1. **Check if triggers are firing:**
```bash
# Update a mission status manually
mysql -u root -p mlbs_db

UPDATE missions SET status = 'Completed' WHERE mission_id = 1;

# Check if history was logged
SELECT * FROM mission_history WHERE mission_id = 1;
exit;
```

2. **Verify service queries:**
```bash
# Check backend/services/missionService.js
# Look for getAllMissions() function
```

3. **Clear frontend cache:**
- Close browser tab
- Clear browser cache
- Reopen http://localhost:3000

---

## Environment Issues

### Issue: Node.js version too old

**Error:**
```
Error: The engine "node" is incompatible with this package: required: {"node":">=14.0.0"}
```

**Solution:**

1. **Check current version:**
```bash
node --version
```

2. **Update Node.js:**
- Download from https://nodejs.org/ (LTS version)
- Run installer
- Restart terminal
- Verify: `node --version` should be v14+

3. **Use Node Version Manager (optional):**
```bash
# macOS/Linux:
curl https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
```

---

### Issue: npm version too old

**Solution:**

```bash
npm install -g npm@latest
npm --version   # Should be 8+
```

---

### Issue: Environment variables not loading

**Error:**
```
undefined value for process.env.DB_HOST
```

**Solutions:**

1. **Verify .env file exists:**
```bash
ls -la backend/.env   # macOS/Linux
dir backend\.env      # Windows
```

2. **Restart backend server:**
```bash
# Stop (Ctrl+C)
npm start
# .env is loaded on startup
```

3. **Verify dotenv is imported:**
```bash
# Check server.js first line:
require('dotenv').config();
```

4. **Check .env syntax:**
```
# Correct:
DB_HOST=localhost
PORT=3000

# Wrong:
DB_HOST = localhost
DB_HOST='localhost'
"DB_HOST"="localhost"
```

---

## Performance Issues

### Issue: Slow database queries

**Solutions:**

1. **Add indexes:**
```bash
mysql -u root -p mlbs_db < database/indexes.sql
# Or create manually (see DATABASE_SETUP.md)
```

2. **Check query performance:**
```bash
EXPLAIN SELECT * FROM bases;
EXPLAIN SELECT * FROM units WHERE base_id = 1;
```

3. **Optimize tables:**
```bash
mysql -u root -p mlbs_db
OPTIMIZE TABLE bases;
OPTIMIZE TABLE units;
OPTIMIZE TABLE missions;
exit;
```

---

### Issue: High memory usage

**Solutions:**

1. **Check Node.js memory:**
```bash
node --max-old-space-size=4096 server.js
# Allocates 4GB RAM
```

2. **Restart server periodically:**
```bash
# Add to crontab for automatic restart
```

3. **Check for memory leaks:**
- Monitor task manager while using app
- Restart if memory keeps increasing

---

### Issue: Slow frontend loading

**Solutions:**

1. **Check network tab:**
- F12 → Network
- See which requests are slow
- Check file sizes

2. **Clear browser cache:**
- Ctrl+Shift+Delete
- Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

3. **Check backend response times:**
```bash
curl -w "Total time: %{time_total}s\n" http://localhost:3000/api/bases
# Should be < 100ms
```

---

## Getting Help

If you can't solve the issue:

1. **Check relevant documentation:**
   - [README.md](./README_GITHUB.md)
   - [INSTALLATION.md](./INSTALLATION.md)
   - [DATABASE_SETUP.md](./DATABASE_SETUP.md)

2. **Review logs:**
   - Backend terminal output
   - Browser console (F12)
   - MySQL error log

3. **Search known issues:**
   - GitHub Issues
   - Stack Overflow
   - MySQL documentation

4. **Create detailed bug report:**
   - Include error message
   - Include steps to reproduce
   - Include environment info (OS, Node version, MySQL version)
   - Include relevant logs

---

**Last Updated:** April 29, 2026  
**Version:** 1.0.0

