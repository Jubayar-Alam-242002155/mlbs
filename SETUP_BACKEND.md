## 🚀 **PHASE 4: Backend Connected to Database!**

Congratulations! You've built:

✅ **Services** - Functions that execute SQL queries
✅ **Controllers** - API endpoint handlers  
✅ **Routes** - REST API endpoints
✅ **Complete Backend Architecture**

---

## 📊 **Architecture Overview**

```
Frontend (HTML/CSS/JS)
    ↓
REST API (Express)
    ↓
Controllers (baseController, unitController, etc.)
    ↓
Services (baseService, unitService, etc.)
    ↓
Database Queries (Your SQL!)
    ↓
MySQL Database
```

---

## 🚀 **Setup & Installation**

### **Step 1: Install Node Dependencies**

Open PowerShell and run:

```powershell
cd g:\program files\mlbs\backend
npm install
```

This will download:
- `express` - Web server
- `mysql2/promise` - Database driver (with async/await)
- `cors` - Cross-origin requests
- `body-parser` - Parse JSON

### **Step 2: Verify Database Configuration**

Edit `backend/config/database.js` and make sure:

```javascript
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',        // ← YOUR MySQL PASSWORD HERE
    database: 'mlbs_db',
    ...
});
```

Update the password if needed!

### **Step 3: Start the Backend Server**

```powershell
cd g:\program files\mlbs\backend
npm start
```

You should see:

```
✓ Database connected successfully

╔════════════════════════════════════════════╗
║  MLBS Backend Server Started              ║
║  Server: http://localhost:3000           ║
╚════════════════════════════════════════════╝
```

---

## 📡 **Testing the API Endpoints**

### **Test 1: Health Check**
```bash
curl http://localhost:3000/api/health
```

Response:
```json
{
  "status": "OK",
  "message": "Military Logistics Backend is running",
  "timestamp": "2025-04-29T10:00:00.000Z"
}
```

### **Test 2: Get All Bases**
```bash
curl http://localhost:3000/api/bases
```

Response:
```json
[
  {
    "base_id": 1,
    "base_name": "Fort Liberty",
    "location": "North Carolina, USA",
    "commander": "Colonel Smith",
    "personnel_strength": 5000,
    "unit_count": 3
  },
  ...
]
```

### **Test 3: Get Dashboard Summary**
```bash
curl http://localhost:3000/api/dashboard/summary
```

Response:
```json
{
  "summary": {
    "totalBases": 5,
    "totalUnits": 10,
    "activeMissions": 2,
    "totalSupplies": 6
  },
  "recentMissions": [...],
  "criticalThreats": [...]
}
```

### **Test 4: Get All Units**
```bash
curl http://localhost:3000/api/units
```

### **Test 5: Get Missions**
```bash
curl http://localhost:3000/api/missions
```

---

## 📝 **Complete API Endpoints Reference**

### **DASHBOARD**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/dashboard/summary` | Get all summary stats |

### **BASES**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/bases` | Get all bases with unit count |
| GET | `/api/bases/:id` | Get specific base |
| GET | `/api/bases/:id/units` | Get units at a base |
| POST | `/api/bases` | Create new base |
| PUT | `/api/bases/:id` | Update base |
| DELETE | `/api/bases/:id` | Delete base |

### **UNITS**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/units` | Get all units |
| GET | `/api/units/base/:baseId` | Get units at base |
| POST | `/api/units` | Create new unit |

### **MISSIONS**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/missions` | Get all missions |
| GET | `/api/missions/recent` | Get recent missions |
| POST | `/api/missions` | Create new mission |

### **SUPPLIES**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/supplies` | Get all supplies |
| GET | `/api/supplies/category/:category` | Filter by category |
| GET | `/api/supplies/low-stock` | Get low stock items |

### **THREATS**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/threats` | Get all threats |
| GET | `/api/threats/critical` | Get critical threats only |

---

## 📋 **SQL Queries Used (Learn These!)**

### **Get All Bases with Unit Count**
```sql
SELECT 
    bases.base_id,
    bases.base_name,
    bases.location,
    bases.commander,
    bases.personnel_strength,
    COUNT(units.unit_id) as unit_count
FROM bases
LEFT JOIN units ON bases.base_id = units.base_id
GROUP BY bases.base_id
ORDER BY bases.base_name;
```

**What this does:**
- Joins BASES with UNITS
- Counts units per base
- Uses LEFT JOIN (includes bases with no units)
- Groups by base_id
- Orders alphabetically

### **Get All Missions with Unit Details**
```sql
SELECT 
    missions.mission_id,
    missions.mission_name,
    missions.objective,
    missions.status,
    missions.priority,
    missions.start_date,
    missions.end_date,
    units.unit_name,
    units.unit_id
FROM missions
LEFT JOIN units ON missions.assigned_unit_id = units.unit_id
ORDER BY missions.start_date DESC;
```

### **Get Critical Threats**
```sql
SELECT * FROM threats
WHERE threat_level IN ('High', 'Critical')
AND status != 'Resolved'
ORDER BY threat_level DESC;
```

### **Get Low Stock Supplies**
```sql
SELECT * FROM supplies
WHERE quantity <= reorder_level
ORDER BY quantity;
```

---

## ❓ **Testing Checklist**

Before moving to the frontend, verify:

✅ Server starts without errors
✅ Database connection successful
✅ `/api/health` returns OK
✅ `/api/bases` returns all 5 bases
✅ `/api/units` returns all 10 units
✅ `/api/dashboard/summary` returns correct counts
✅ All endpoints return proper JSON

---

## 🎯 **Next: Update Frontend to Use Real API**

Once backend is working, we'll update the frontend JavaScript to:

1. Remove mock data
2. Fetch from `/api/*` endpoints
3. Display real database data
4. Add form handling for Create/Update/Delete

---

## 🚀 **Your Next Action:**

1. **Install dependencies:** `npm install`
2. **Update database password** if needed
3. **Start server:** `npm start`
4. **Test endpoints** with curl commands
5. **Report back** which endpoints are working!

Ready? Let's go! 🎉
