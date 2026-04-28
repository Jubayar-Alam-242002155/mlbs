/* ========================================
   MAIN APPLICATION LOGIC
   Learn: Event listeners, DOM manipulation, fetching data
   ======================================== */

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', function() {
    console.log('✓ Application loaded');
    
    // Set initial page
    loadPage('dashboard');
    
    // Setup menu navigation
    setupNavigation();
    
    // Update timestamp
    updateTimestamp();
    setInterval(updateTimestamp, 1000);
    
    // Setup global UI handlers
    setupGlobalHandlers();
});

// ============ NAVIGATION LOGIC ============
function setupNavigation() {
    // Get all menu items
    const menuItems = document.querySelectorAll('.menu-item');
    
    // Add click handlers
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the page to load
            const pageToLoad = this.dataset.page;
            
            // Remove active class from all items
            menuItems.forEach(m => m.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Load the page
            loadPage(pageToLoad);
        });
    });
}

function loadPage(pageName) {
    console.log(`Loading page: ${pageName}`);
    
    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'bases': 'Military Bases',
        'units': 'Military Units',
        'missions': 'Missions',
        'supplies': 'Supplies Management',
        'threats': 'Threat Monitoring',
        'analytics': 'Analytics'
    };
    
    document.getElementById('page-title').textContent = titles[pageName] || pageName;
    
    // Get the template for the page
    const template = document.getElementById(`${pageName}-template`);
    
    if (!template) {
        console.error(`Template not found for page: ${pageName}`);
        return;
    }
    
    // Clone the template content
    const content = template.content.cloneNode(true);
    
    // Clear and insert content
    const container = document.getElementById('content-container');
    container.innerHTML = '';
    container.appendChild(content);
    
    // Load data for this page
    loadPageData(pageName);
}

function loadPageData(pageName) {
    // This will be called after page is rendered
    // For now, we'll add mock data
    
    switch(pageName) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'bases':
            loadBasesData();
            break;
        case 'units':
            loadUnitsData();
            break;
        case 'missions':
            loadMissionsData();
            break;
        case 'supplies':
            loadSuppliesData();
            break;
        case 'threats':
            loadThreatsData();
            break;
        case 'analytics':
            loadAnalyticsData();
            break;
    }
}

// ============ DASHBOARD DATA LOADING ============
async function loadDashboardData() {
    console.log('Loading dashboard data...');

    const response = await fetchJson('/api/dashboard/summary');
    if (!response) {
        renderError('recent-missions-table', 'Unable to load dashboard data.', 5);
        return;
    }

    document.getElementById('total-bases').textContent = response.summary.totalBases;
    document.getElementById('total-units').textContent = response.summary.totalUnits;
    document.getElementById('active-missions').textContent = response.summary.activeMissions;
    document.getElementById('total-supplies').textContent = response.summary.totalSupplies;

    renderRecentMissions(response.recentMissions || []);
}

function renderRecentMissions(missions) {
    const tbody = document.getElementById('recent-missions-table');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (!missions.length) {
        tbody.innerHTML = `<tr><td colspan="5" class="no-data">No recent missions available.</td></tr>`;
        return;
    }

    missions.forEach(mission => {
        const row = document.createElement('tr');
        const statusClass = getStatusClass(mission.status);

        row.innerHTML = `
            <td>${mission.mission_id}</td>
            <td>${mission.mission_name}</td>
            <td><span class="status-badge ${statusClass}">${mission.status}</span></td>
            <td>${mission.priority}</td>
            <td>${formatDate(mission.start_date)}</td>
        `;

        tbody.appendChild(row);
    });
}

// ============ GLOBAL UI HANDLERS ============
function setupGlobalHandlers() {
    document.addEventListener('click', function(e) {
        const target = e.target;

        if (target.id === 'add-base-btn') {
            openBaseForm();
            return;
        }

        if (target.id === 'close-base-form' || target.id === 'cancel-base-form') {
            closeBaseForm();
            return;
        }

        if (target.id === 'add-unit-btn') {
            openUnitForm();
            return;
        }

        if (target.id === 'close-unit-form' || target.id === 'cancel-unit-form') {
            closeUnitForm();
            return;
        }

        if (target.id === 'add-mission-btn') {
            openMissionForm();
            return;
        }

        if (target.id === 'close-mission-form' || target.id === 'cancel-mission-form') {
            closeMissionForm();
            return;
        }

        if (target.classList.contains('edit')) {
            const type = target.closest('tr')?.dataset.type;
            const id = target.closest('tr')?.dataset.id;
            if (type === 'base') {
                editBase(id);
            } else if (type === 'unit') {
                editUnit(id);
            } else if (type === 'mission') {
                editMission(id);
            }
            return;
        }

        if (target.classList.contains('delete')) {
            const type = target.closest('tr')?.dataset.type;
            const id = target.closest('tr')?.dataset.id;
            if (type === 'base') {
                deleteBase(id);
            } else if (type === 'unit') {
                deleteUnit(id);
            } else if (type === 'mission') {
                deleteMission(id);
            }
            return;
        }
    });

    document.addEventListener('submit', function(e) {
        if (e.target.id === 'base-form') {
            handleBaseFormSubmit(e);
            return;
        }
        if (e.target.id === 'unit-form') {
            handleUnitFormSubmit(e);
            return;
        }
        if (e.target.id === 'mission-form') {
            handleMissionFormSubmit(e);
            return;
        }
    });
}

function openBaseForm(base = null) {
    const modal = document.getElementById('base-form-modal');
    modal.style.display = 'flex';
    document.getElementById('base-form').reset();
    const baseId = document.getElementById('base-id');
    baseId.value = base?.base_id || '';
    document.getElementById('base-name').value = base?.base_name || '';
    document.getElementById('base-location').value = base?.location || '';
    document.getElementById('base-commander').value = base?.commander || '';
    document.getElementById('base-strength').value = base?.personnel_strength || '';
    document.querySelector('#base-form-modal .modal-header h4').textContent = base ? 'Edit Base' : 'Add New Base';
}

function closeBaseForm() {
    document.getElementById('base-form-modal').style.display = 'none';
}

async function handleBaseFormSubmit(e) {
    e.preventDefault();

    const baseId = document.getElementById('base-id').value;
    const baseName = document.getElementById('base-name').value.trim();
    const location = document.getElementById('base-location').value.trim();
    const commander = document.getElementById('base-commander').value.trim();
    const strength = Number(document.getElementById('base-strength').value);

    if (!baseName || !location) {
        alert('Please enter a base name and location.');
        return;
    }

    const payload = {
        base_name: baseName,
        location,
        commander,
        personnel_strength: strength || 0
    };

    const method = baseId ? 'PUT' : 'POST';
    const url = baseId ? `/api/bases/${baseId}` : '/api/bases';

    const response = await fetchJson(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response) {
        alert('Failed to save base.');
        return;
    }

    closeBaseForm();
    alert(`Base ${baseId ? 'updated' : 'saved'} successfully!`);
    loadBasesData();
}

async function openUnitForm(unit = null) {
    const modal = document.getElementById('unit-form-modal');
    modal.style.display = 'flex';
    document.getElementById('unit-form').reset();
    document.getElementById('unit-id').value = unit?.unit_id || '';
    document.getElementById('unit-name').value = unit?.unit_name || '';
    document.getElementById('unit-type').value = unit?.unit_type || '';
    document.getElementById('unit-strength').value = unit?.personnel_strength || '';
    document.getElementById('unit-status').value = unit?.status || 'Active';
    document.querySelector('#unit-form-title').textContent = unit ? 'Edit Unit' : 'Add New Unit';
    await loadUnitBaseOptions(unit?.base_id);
}

function closeUnitForm() {
    document.getElementById('unit-form-modal').style.display = 'none';
}

async function handleUnitFormSubmit(e) {
    e.preventDefault();

    const unitId = document.getElementById('unit-id').value;
    const unitName = document.getElementById('unit-name').value.trim();
    const baseId = document.getElementById('unit-base').value;
    const unitType = document.getElementById('unit-type').value.trim();
    const strength = Number(document.getElementById('unit-strength').value);
    const status = document.getElementById('unit-status').value;

    if (!unitName || !baseId) {
        alert('Unit name and base are required.');
        return;
    }

    const payload = {
        unit_name: unitName,
        base_id: Number(baseId),
        unit_type: unitType,
        personnel_strength: strength || 0,
        status
    };

    const method = unitId ? 'PUT' : 'POST';
    const url = unitId ? `/api/units/${unitId}` : '/api/units';

    const response = await fetchJson(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response) {
        alert('Failed to save unit.');
        return;
    }

    closeUnitForm();
    alert(`Unit ${unitId ? 'updated' : 'saved'} successfully!`);
    loadUnitsData();
}

async function openMissionForm(mission = null) {
    const modal = document.getElementById('mission-form-modal');
    modal.style.display = 'flex';
    document.getElementById('mission-form').reset();
    document.getElementById('mission-id').value = mission?.mission_id || '';
    document.getElementById('mission-name').value = mission?.mission_name || '';
    document.getElementById('mission-objective').value = mission?.objective || '';
    document.getElementById('mission-status').value = mission?.status || 'Pending';
    document.getElementById('mission-priority').value = mission?.priority || 'Medium';
    document.getElementById('mission-start-date').value = mission?.start_date ? mission.start_date.split('T')[0] : '';
    document.getElementById('mission-end-date').value = mission?.end_date ? mission.end_date.split('T')[0] : '';
    document.querySelector('#mission-form-title').textContent = mission ? 'Edit Mission' : 'Create Mission';
    await loadMissionUnitOptions(mission?.assigned_unit_id);
}

function closeMissionForm() {
    document.getElementById('mission-form-modal').style.display = 'none';
}

async function handleMissionFormSubmit(e) {
    e.preventDefault();

    const missionId = document.getElementById('mission-id').value;
    const missionName = document.getElementById('mission-name').value.trim();
    const objective = document.getElementById('mission-objective').value.trim();
    const status = document.getElementById('mission-status').value;
    const priority = document.getElementById('mission-priority').value;
    const startDate = document.getElementById('mission-start-date').value;
    const endDate = document.getElementById('mission-end-date').value;
    const assignedUnitId = Number(document.getElementById('mission-unit').value);

    if (!missionName || !startDate || !assignedUnitId) {
        alert('Mission name, start date, and assigned unit are required.');
        return;
    }

    const payload = {
        mission_name: missionName,
        objective,
        status,
        priority,
        start_date: startDate,
        end_date: endDate || null,
        assigned_unit_id: assignedUnitId
    };

    const method = missionId ? 'PUT' : 'POST';
    const url = missionId ? `/api/missions/${missionId}` : '/api/missions';

    const response = await fetchJson(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response) {
        alert('Failed to save mission.');
        return;
    }

    closeMissionForm();
    alert(`Mission ${missionId ? 'updated' : 'created'} successfully!`);
    loadMissionsData();
}

async function editBase(id) {
    const bases = await fetchJson('/api/bases');
    const base = bases?.find(item => item.base_id === Number(id));
    if (!base) return;
    openBaseForm(base);
}

async function editUnit(id) {
    const units = await fetchJson('/api/units');
    const unit = units?.find(item => item.unit_id === Number(id));
    if (!unit) return;
    openUnitForm(unit);
}

async function editMission(id) {
    const missions = await fetchJson('/api/missions');
    const mission = missions?.find(item => item.mission_id === Number(id));
    if (!mission) return;
    openMissionForm(mission);
}

async function deleteBase(id) {
    if (!confirm('Delete this base and all related units?')) return;
    await fetchJson(`/api/bases/${id}`, { method: 'DELETE' });
    loadBasesData();
}

async function deleteUnit(id) {
    if (!confirm('Delete this unit?')) return;
    await fetchJson(`/api/units/${id}`, { method: 'DELETE' });
    loadUnitsData();
}

async function deleteMission(id) {
    if (!confirm('Delete this mission?')) return;
    await fetchJson(`/api/missions/${id}`, { method: 'DELETE' });
    loadMissionsData();
}

async function loadUnitBaseOptions(selectedBaseId = '') {
    const bases = await fetchJson('/api/bases');
    const select = document.getElementById('unit-base');
    if (!select) return;
    select.innerHTML = '<option value="">Select Base</option>';
    bases?.forEach(base => {
        const option = document.createElement('option');
        option.value = base.base_id;
        option.textContent = base.base_name;
        select.appendChild(option);
    });
    if (selectedBaseId) {
        select.value = selectedBaseId;
    }
}

async function loadMissionUnitOptions(selectedUnitId = '') {
    const units = await fetchJson('/api/units');
    const select = document.getElementById('mission-unit');
    if (!select) return;
    select.innerHTML = '<option value="">Select Unit</option>';
    units?.forEach(unit => {
        const option = document.createElement('option');
        option.value = unit.unit_id;
        option.textContent = `${unit.unit_name} (${unit.base_name || 'Unknown'})`;
        select.appendChild(option);
    });
    if (selectedUnitId) {
        select.value = selectedUnitId;
    }
}


async function loadBasesData() {
    console.log('Loading bases data...');

    const bases = await fetchJson('/api/bases');
    const tbody = document.getElementById('bases-table');
    if (!tbody) return;

    if (!bases) {
        renderError('bases-table', 'Unable to load bases.', 6);
        return;
    }

    tbody.innerHTML = '';

    if (!bases.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="no-data">No bases found.</td></tr>`;
        return;
    }

    bases.forEach(base => {
        const row = document.createElement('tr');
        row.dataset.type = 'base';
        row.dataset.id = base.base_id;
        row.innerHTML = `
            <td>${base.base_id}</td>
            <td>${base.base_name}</td>
            <td>${base.location}</td>
            <td>${base.commander || 'N/A'}</td>
            <td>${base.unit_count}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit">Edit</button>
                    <button class="action-btn view">View</button>
                    <button class="action-btn delete">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// ============ OTHER PAGES DATA LOADING ============
async function loadUnitsData() {
    console.log('Loading units data...');

    const units = await fetchJson('/api/units');
    const tbody = document.getElementById('units-table');
    if (!tbody) return;

    if (!units) {
        renderError('units-table', 'Unable to load units.', 7);
        return;
    }

    tbody.innerHTML = '';

    if (!units.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="no-data">No units found.</td></tr>`;
        return;
    }

    units.forEach(unit => {
        const statusClass = getStatusClass(unit.status);
        const row = document.createElement('tr');
        row.dataset.type = 'unit';
        row.dataset.id = unit.unit_id;
        row.innerHTML = `
            <td>${unit.unit_id}</td>
            <td>${unit.unit_name}</td>
            <td>${unit.base_name || 'Unknown'}</td>
            <td>${unit.unit_type}</td>
            <td>${unit.personnel_strength}</td>
            <td><span class="status-badge ${statusClass}">${unit.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit">Edit</button>
                    <button class="action-btn delete">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function loadMissionsData() {
    console.log('Loading missions data...');

    const missions = await fetchJson('/api/missions');
    const tbody = document.getElementById('missions-table');
    if (!tbody) return;

    if (!missions) {
        renderError('missions-table', 'Unable to load missions.', 6);
        return;
    }

    tbody.innerHTML = '';

    if (!missions.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="no-data">No missions found.</td></tr>`;
        return;
    }

    missions.forEach(mission => {
        const statusClass = getStatusClass(mission.status);
        const row = document.createElement('tr');
        row.dataset.type = 'mission';
        row.dataset.id = mission.mission_id;
        row.innerHTML = `
            <td>${mission.mission_id}</td>
            <td>${mission.mission_name}</td>
            <td>${mission.objective || 'N/A'}</td>
            <td><span class="status-badge ${statusClass}">${mission.status}</span></td>
            <td>${formatDate(mission.start_date)}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit">Edit</button>
                    <button class="action-btn delete">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function loadSuppliesData() {
    console.log('Loading supplies data...');

    const supplies = await fetchJson('/api/supplies');
    const tbody = document.getElementById('supplies-table');
    if (!tbody) return;

    if (!supplies) {
        renderError('supplies-table', 'Unable to load supplies.', 6);
        return;
    }

    tbody.innerHTML = '';

    if (!supplies.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="no-data">No supplies found.</td></tr>`;
        return;
    }

    supplies.forEach(supply => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${supply.supply_id}</td>
            <td>${supply.item_name}</td>
            <td>${supply.category}</td>
            <td>${supply.quantity.toLocaleString()}</td>
            <td>${supply.base_name || 'Unknown'}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit">Edit</button>
                    <button class="action-btn delete">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function loadThreatsData() {
    console.log('Loading threats data...');

    const threats = await fetchJson('/api/threats');
    const tbody = document.getElementById('threats-table');
    if (!tbody) return;

    if (!threats) {
        renderError('threats-table', 'Unable to load threats.', 6);
        return;
    }

    tbody.innerHTML = '';

    if (!threats.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="no-data">No threats found.</td></tr>`;
        return;
    }

    threats.forEach(threat => {
        const levelClass = getThreatLevelClass(threat.threat_level);
        const statusClass = getStatusClass(threat.status);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${threat.threat_id}</td>
            <td>${threat.threat_type}</td>
            <td><span class="status-badge ${levelClass}">${threat.threat_level}</span></td>
            <td>${threat.location}</td>
            <td><span class="status-badge ${statusClass}">${threat.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view">View</button>
                    <button class="action-btn delete">Resolve</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function loadAnalyticsData() {
    console.log('Loading analytics data...');

    const data = await fetchJson('/api/analytics/summary');
    const unitsByBase = data?.unitsPerBase || [];
    const missionsByUnit = data?.missionsPerUnit || [];
    const baseSummary = data?.baseSummary || {};
    const unitSummary = data?.unitSummary || {};
    const missionSummary = data?.missionSummary || {};
    const supplySummary = data?.supplySummary || {};
    const threatSummary = data?.threatSummary || [];

    const analyticsBases = document.getElementById('analytics-bases');
    const analyticsUnits = document.getElementById('analytics-units');
    const analyticsMissions = document.getElementById('analytics-active-missions');
    const unitsBody = document.getElementById('analytics-units-per-base');
    const missionsBody = document.getElementById('analytics-missions-by-unit');
    const supplyBody = document.getElementById('analytics-supply-summary');
    const threatBody = document.getElementById('analytics-threat-summary');

    analyticsBases.textContent = baseSummary.total_bases ?? 0;
    analyticsUnits.textContent = unitSummary.total_units ?? 0;
    analyticsMissions.textContent = missionSummary.in_progress ?? 0;

    unitsBody.innerHTML = '';
    if (!unitsByBase.length) {
        unitsBody.innerHTML = `<tr><td colspan="3" class="no-data">No analytics data available.</td></tr>`;
    } else {
        unitsByBase.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.base_name}</td>
                <td>${item.unit_count}</td>
                <td>${item.total_personnel}</td>
            `;
            unitsBody.appendChild(row);
        });
    }

    missionsBody.innerHTML = '';
    if (!missionsByUnit.length) {
        missionsBody.innerHTML = `<tr><td colspan="5" class="no-data">No analytics data available.</td></tr>`;
    } else {
        missionsByUnit.forEach(item => {
            const statusClass = getStatusClass(item.status);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.unit_name || 'Unassigned'}</td>
                <td>${item.base_name || 'Unknown'}</td>
                <td>${item.mission_name || 'No mission'}</td>
                <td><span class="status-badge ${statusClass}">${item.status || 'Unknown'}</span></td>
                <td>${item.priority || 'N/A'}</td>
            `;
            missionsBody.appendChild(row);
        });
    }

    supplyBody.innerHTML = `
        <tr>
            <td>${supplySummary.total_items ?? 0}</td>
            <td>${supplySummary.total_quantity ?? 0}</td>
            <td>${supplySummary.low_stock_count ?? 0}</td>
            <td>${supplySummary.min_quantity ?? 0}</td>
            <td>${supplySummary.max_quantity ?? 0}</td>
        </tr>
    `;

    threatBody.innerHTML = `
        <tr>
            <td>${threatSummary.total_threats ?? 0}</td>
            <td>${threatSummary.critical_threats ?? 0}</td>
            <td>${threatSummary.high_threats ?? 0}</td>
            <td>${threatSummary.medium_threats ?? 0}</td>
            <td>${threatSummary.unresolved_threats ?? 0}</td>
        </tr>
    `;
}

// ============ UTILITY FUNCTIONS ============
async function fetchJson(url, options = {}) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            console.error('Fetch error', response.status, response.statusText);
            return null;
        }
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        return null;
    }
}

function renderError(elementId, message, colspan = 6) {
    const tbody = document.getElementById(elementId);
    if (!tbody) return;
    tbody.innerHTML = `<tr><td colspan="${colspan}" class="no-data">${message}</td></tr>`;
}

function getStatusClass(status) {
    if (!status) return 'status-inactive';
    return status === 'Active' || status === 'In Progress' ? 'status-active'
         : status === 'Completed' ? 'status-completed'
         : status === 'Pending' ? 'status-pending'
         : 'status-inactive';
}

function getThreatLevelClass(level) {
    if (!level) return 'status-inactive';
    return level === 'Critical' ? 'status-critical'
         : level === 'High' ? 'status-critical'
         : level === 'Medium' ? 'status-warning'
         : 'status-active';
}

function formatDate(value) {
    if (!value) return 'N/A';
    const date = new Date(value);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function updateTimestamp() {
    const now = new Date();
    const formatted = now.toLocaleString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        month: 'short',
        day: 'numeric'
    });
    document.getElementById('timestamp').textContent = formatted;
}
