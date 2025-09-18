// Simplified TRAE Dashboard Script - Functional MVP

// Sample employee data
const employeeData = [
    {
        individual_id: "1001",
        first_name: "John",
        last_name: "Smith",
        middle_name: "David",
        title: "Senior Developer",
        employment_type: "Full-time",
        employment_subtype: "Regular",
        employment_status: "active",
        manager_id: "2001",
        department_name: "IT",
        start_date: "2019-05-15",
        is_active: true,
        termination_friction_level: null
    },
    {
        individual_id: "1002",
        first_name: "Sarah",
        last_name: "Johnson",
        middle_name: "Marie",
        title: "HR Manager",
        employment_type: "Full-time",
        employment_subtype: "Regular",
        employment_status: "active",
        manager_id: "2002",
        department_name: "HR",
        start_date: "2018-03-10",
        is_active: true,
        termination_friction_level: null
    },
    {
        individual_id: "1003",
        first_name: "Michael",
        last_name: "Williams",
        middle_name: "Robert",
        title: "Security Analyst",
        employment_type: "Full-time",
        employment_subtype: "Regular",
        employment_status: "terminated",
        manager_id: "2001",
        department_name: "IT",
        start_date: "2020-01-20",
        is_active: false,
        termination_friction_level: "C"
    },
    {
        individual_id: "1004",
        first_name: "Emily",
        last_name: "Brown",
        middle_name: "Grace",
        title: "Financial Analyst",
        employment_type: "Full-time",
        employment_subtype: "Regular",
        employment_status: "active",
        manager_id: "2003",
        department_name: "Finance",
        start_date: "2021-02-15",
        is_active: true,
        termination_friction_level: null
    },
    {
        individual_id: "1005",
        first_name: "David",
        last_name: "Jones",
        middle_name: "Alan",
        title: "Sales Representative",
        employment_type: "Full-time",
        employment_subtype: "Regular",
        employment_status: "terminated",
        manager_id: "2004",
        department_name: "Sales",
        start_date: "2018-07-05",
        is_active: false,
        termination_friction_level: "A"
    },
    {
        individual_id: "1006",
        first_name: "Jessica",
        last_name: "Miller",
        middle_name: "Lynn",
        title: "Operations Manager",
        employment_type: "Full-time",
        employment_subtype: "Regular",
        employment_status: "active",
        manager_id: "2005",
        department_name: "Operations",
        start_date: "2019-11-12",
        is_active: true,
        termination_friction_level: null
    },
    {
        individual_id: "1007",
        first_name: "James",
        last_name: "Davis",
        middle_name: "Thomas",
        title: "Network Administrator",
        employment_type: "Full-time",
        employment_subtype: "Regular",
        employment_status: "terminated",
        manager_id: "2001",
        department_name: "IT",
        start_date: "2020-06-18",
        is_active: false,
        termination_friction_level: "E"
    },
    {
        individual_id: "1008",
        first_name: "Jennifer",
        last_name: "Wilson",
        middle_name: "Anne",
        title: "HR Specialist",
        employment_type: "Full-time",
        employment_subtype: "Regular",
        employment_status: "leave",
        manager_id: "1002",
        department_name: "HR",
        start_date: "2021-04-30",
        is_active: true,
        termination_friction_level: null
    }
];

// Global variables
let filteredData = [...employeeData];
let currentPage = 1;
let itemsPerPage = 10;
let isLoggedIn = false;
let notifications = [
    { id: 1, message: "High friction termination detected: James Davis", type: "warning", read: false, timestamp: new Date() },
    { id: 2, message: "New employee onboarded: Security clearance pending", type: "info", read: false, timestamp: new Date() },
    { id: 3, message: "Department risk score updated for IT", type: "alert", read: true, timestamp: new Date() }
];

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Show login modal first
    showLoginModal();
    
    // Setup login functionality
    document.getElementById('loginButton').addEventListener('click', handleLogin);
    document.getElementById('password').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') handleLogin();
    });
    
    // Setup other event listeners
    setupEventListeners();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.notifications-container')) {
            document.getElementById('notificationDropdown').style.display = 'none';
        }
    });
});

function showLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
    document.querySelector('.dashboard').style.display = 'none';
}

function hideLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.querySelector('.dashboard').style.display = 'flex';
}

function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simple login validation
    if (username === 'admin' && password === 'admin123') {
        isLoggedIn = true;
        hideLoginModal();
        initializeDashboard();
    } else {
        document.getElementById('loginError').textContent = 'Invalid credentials. Try admin/admin123';
        document.getElementById('loginError').style.display = 'block';
    }
}

function initializeDashboard() {
    updateStats();
    populateTable();
    populateDepartmentFilter();
    initializeCharts();
    addResetButton();
}

function setupEventListeners() {
    document.getElementById('applyFilters').addEventListener('click', applyFilters);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('prevPage').addEventListener('click', () => changePage(-1));
    document.getElementById('nextPage').addEventListener('click', () => changePage(1));
    document.getElementById('exportCSV').addEventListener('click', exportCSV);
    document.getElementById('exportPDF').addEventListener('click', exportPDF);
    document.getElementById('generateReport').addEventListener('click', generateSecurityReport);
    document.getElementById('notificationIcon').addEventListener('click', toggleNotifications);
    document.getElementById('markAllReadBtn').addEventListener('click', markAllNotificationsRead);
    
    // Modal close events
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('closeReportModal').addEventListener('click', closeReportModal);
    
    // Initialize notifications
    initializeNotifications();
}

function updateStats() {
    const totalEmployees = employeeData.length;
    const recentTerminations = employeeData.filter(emp => emp.employment_status === 'terminated').length;
    const highFrictionCases = employeeData.filter(emp => 
        emp.termination_friction_level === 'D' || emp.termination_friction_level === 'E'
    ).length;
    
    // Update stat cards
    const statValues = document.querySelectorAll('.stat-value');
    statValues[0].textContent = totalEmployees;
    statValues[1].textContent = recentTerminations;
    statValues[2].textContent = highFrictionCases;
    statValues[3].textContent = '87%';
}

function populateDepartmentFilter() {
    const departments = [...new Set(employeeData.map(emp => emp.department_name))];
    const select = document.getElementById('departmentFilter');
    
    departments.forEach(dept => {
        const option = document.createElement('option');
        option.value = dept;
        option.textContent = dept;
        select.appendChild(option);
    });
}

function applyFilters() {
    const departmentFilter = document.getElementById('departmentFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    const frictionFilter = document.getElementById('frictionFilter').value;
    
    filteredData = employeeData.filter(employee => {
        if (departmentFilter !== 'all' && employee.department_name !== departmentFilter) return false;
        if (statusFilter !== 'all' && employee.employment_status !== statusFilter) return false;
        if (frictionFilter !== 'all' && employee.termination_friction_level !== frictionFilter) return false;
        return true;
    });
    
    currentPage = 1;
    populateTable();
}

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        filteredData = [...employeeData];
    } else {
        filteredData = employeeData.filter(employee => {
            const fullName = `${employee.first_name} ${employee.last_name}`.toLowerCase();
            return fullName.includes(searchTerm) || 
                   employee.individual_id.toLowerCase().includes(searchTerm) ||
                   employee.title.toLowerCase().includes(searchTerm) ||
                   employee.department_name.toLowerCase().includes(searchTerm);
        });
    }
    
    currentPage = 1;
    populateTable();
}

function populateTable() {
    const tableBody = document.querySelector('#employeeTable tbody');
    tableBody.innerHTML = '';
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, endIndex);
    
    // Update pagination
    document.getElementById('prevPage').disabled = currentPage === 1;
    document.getElementById('nextPage').disabled = endIndex >= filteredData.length;
    document.getElementById('pageInfo').textContent = `Page ${currentPage} of ${Math.ceil(filteredData.length / itemsPerPage)}`;
    
    paginatedData.forEach(employee => {
        const row = document.createElement('tr');
        
        let statusBadge = `<span class="status-badge status-${employee.employment_status}">${employee.employment_status}</span>`;
        let frictionLevel = employee.termination_friction_level || 'N/A';
        
        row.innerHTML = `
            <td>${employee.individual_id}</td>
            <td>${employee.first_name} ${employee.last_name}</td>
            <td>${employee.title}</td>
            <td>${employee.department_name}</td>
            <td>${statusBadge}</td>
            <td>${new Date(employee.start_date).toLocaleDateString()}</td>
            <td><span class="friction-level friction-${employee.termination_friction_level}">${frictionLevel}</span></td>
            <td>
                <button class="action-btn view-employee" data-id="${employee.individual_id}">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
    
    // Add click events to view buttons
    document.querySelectorAll('.view-employee').forEach(btn => {
        btn.addEventListener('click', () => openEmployeeModal(btn.dataset.id));
    });
}

function changePage(direction) {
    currentPage += direction;
    populateTable();
}

function openEmployeeModal(employeeId) {
    const employee = employeeData.find(emp => emp.individual_id === employeeId);
    if (!employee) return;
    
    // Populate modal
    document.getElementById('modalEmployeeName').textContent = `${employee.first_name} ${employee.last_name}`;
    document.getElementById('modalEmployeeTitle').textContent = employee.title;
    document.getElementById('modalEmployeeId').textContent = employee.individual_id;
    document.getElementById('modalEmployeeFullName').textContent = `${employee.first_name} ${employee.middle_name} ${employee.last_name}`;
    document.getElementById('modalEmployeeDepartment').textContent = employee.department_name;
    document.getElementById('modalEmploymentType').textContent = employee.employment_type;
    document.getElementById('modalEmploymentSubtype').textContent = employee.employment_subtype;
    document.getElementById('modalStartDate').textContent = new Date(employee.start_date).toLocaleDateString();
    document.getElementById('modalManager').textContent = employee.manager_id || 'N/A';
    
    const statusElement = document.getElementById('modalEmployeeStatus');
    statusElement.textContent = employee.employment_status;
    statusElement.className = `profile-status ${employee.employment_status}`;
    
    // Show/hide termination details
    const terminationDetails = document.getElementById('terminationDetails');
    if (employee.employment_status === 'terminated') {
        terminationDetails.style.display = 'block';
        document.getElementById('modalFrictionLevel').textContent = employee.termination_friction_level;
    } else {
        terminationDetails.style.display = 'none';
    }
    
    // Show modal
    document.getElementById('employeeModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('employeeModal').style.display = 'none';
}

function exportCSV() {
    let csvContent = 'ID,Name,Title,Department,Status,Start Date,Friction Level\n';
    
    filteredData.forEach(employee => {
        const row = [
            employee.individual_id,
            `${employee.first_name} ${employee.last_name}`,
            employee.title,
            employee.department_name,
            employee.employment_status,
            new Date(employee.start_date).toLocaleDateString(),
            employee.termination_friction_level || 'N/A'
        ];
        csvContent += row.join(',') + '\n';
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employee_data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

function initializeCharts() {
    // Friction Chart
    const terminatedEmployees = employeeData.filter(emp => emp.employment_status === 'terminated');
    const frictionCounts = { 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0 };
    
    terminatedEmployees.forEach(emp => {
        if (emp.termination_friction_level in frictionCounts) {
            frictionCounts[emp.termination_friction_level]++;
        }
    });
    
    const ctx1 = document.getElementById('frictionChart').getContext('2d');
    new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['Level A', 'Level B', 'Level C', 'Level D', 'Level E'],
            datasets: [{
                label: 'Terminations',
                data: [frictionCounts.A, frictionCounts.B, frictionCounts.C, frictionCounts.D, frictionCounts.E],
                backgroundColor: ['#2ecc71', '#27ae60', '#f39c12', '#e67e22', '#e74c3c']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
    
    // Department Risk Chart
    const departments = [...new Set(employeeData.map(emp => emp.department_name))];
    const riskScores = departments.map(() => Math.floor(Math.random() * 100));
    
    const ctx2 = document.getElementById('departmentRiskChart').getContext('2d');
    new Chart(ctx2, {
        type: 'radar',
        data: {
            labels: departments,
            datasets: [{
                label: 'Risk Score',
                data: riskScores,
                backgroundColor: 'rgba(52, 152, 219, 0.2)',
                borderColor: 'rgba(52, 152, 219, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function exportPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('HR Security Report', 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 35);
    doc.text(`Total Records: ${filteredData.length}`, 20, 45);
    
    const tableData = filteredData.map(emp => [
        emp.individual_id,
        `${emp.first_name} ${emp.last_name}`,
        emp.title,
        emp.department_name,
        emp.employment_status,
        new Date(emp.start_date).toLocaleDateString(),
        emp.termination_friction_level || 'N/A'
    ]);
    
    doc.autoTable({
        head: [['ID', 'Name', 'Title', 'Department', 'Status', 'Start Date', 'Friction']],
        body: tableData,
        startY: 55
    });
    
    doc.save('hr_security_report.pdf');
}

function generateSecurityReport() {
    const employeeId = document.getElementById('modalEmployeeId').textContent;
    const employee = employeeData.find(emp => emp.individual_id === employeeId);
    
    if (!employee) return;
    
    const reportContent = `
        <div class="security-report">
            <h3>Security Assessment Report</h3>
            <div class="report-section">
                <h4>Employee Information</h4>
                <p><strong>Name:</strong> ${employee.first_name} ${employee.last_name}</p>
                <p><strong>ID:</strong> ${employee.individual_id}</p>
                <p><strong>Department:</strong> ${employee.department_name}</p>
                <p><strong>Status:</strong> ${employee.employment_status}</p>
            </div>
            <div class="report-section">
                <h4>Risk Assessment</h4>
                <p><strong>Access Risk:</strong> Low - Standard access permissions</p>
                <p><strong>Data Handling:</strong> Medium - Has access to sensitive data</p>
                <p><strong>Overall Risk:</strong> Medium-Low - Regular monitoring recommended</p>
            </div>
            <div class="report-section">
                <h4>Recommendations</h4>
                <ul>
                    <li>Continue regular access reviews</li>
                    <li>Monitor data access patterns</li>
                    <li>Ensure security training is up to date</li>
                </ul>
            </div>
        </div>
    `;
    
    document.getElementById('reportContent').innerHTML = reportContent;
    document.getElementById('reportModal').style.display = 'block';
}

function initializeNotifications() {
    updateNotificationBadge();
    populateNotificationList();
}

function toggleNotifications() {
    const dropdown = document.getElementById('notificationDropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function updateNotificationBadge() {
    const unreadCount = notifications.filter(n => !n.read).length;
    document.getElementById('notificationBadge').textContent = unreadCount;
}

function populateNotificationList() {
    const list = document.getElementById('notificationList');
    list.innerHTML = '';
    
    notifications.forEach(notification => {
        const item = document.createElement('div');
        item.className = `notification-item ${notification.read ? 'read' : 'unread'}`;
        item.innerHTML = `
            <div class="notification-content">
                <p>${notification.message}</p>
                <small>${notification.timestamp.toLocaleTimeString()}</small>
            </div>
            <div class="notification-type ${notification.type}">
                <i class="fas fa-${notification.type === 'warning' ? 'exclamation-triangle' : notification.type === 'alert' ? 'bell' : 'info-circle'}"></i>
            </div>
        `;
        list.appendChild(item);
    });
}

function markAllNotificationsRead() {
    notifications.forEach(n => n.read = true);
    updateNotificationBadge();
    populateNotificationList();
}

function closeReportModal() {
    document.getElementById('reportModal').style.display = 'none';
}

function handleKeyboardShortcuts(e) {
    // Ctrl/Cmd + K for search focus
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        closeModal();
        closeReportModal();
        document.getElementById('notificationDropdown').style.display = 'none';
    }
    
    // Ctrl/Cmd + E for export
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        exportCSV();
    }
}

// Add loading states for better UX
function showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'loadingOverlay';
    loadingDiv.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
    loadingDiv.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        color: white;
        font-size: 18px;
    `;
    document.body.appendChild(loadingDiv);
}

function hideLoading() {
    const loading = document.getElementById('loadingOverlay');
    if (loading) loading.remove();
}

// Enhanced filter functionality
function resetFilters() {
    document.getElementById('departmentFilter').value = 'all';
    document.getElementById('statusFilter').value = 'all';
    document.getElementById('frictionFilter').value = 'all';
    document.getElementById('searchInput').value = '';
    filteredData = [...employeeData];
    currentPage = 1;
    populateTable();
}

// Add this to the setupEventListeners function
function addResetButton() {
    const filtersDiv = document.querySelector('.filters');
    const resetBtn = document.createElement('button');
    resetBtn.textContent = 'Reset Filters';
    resetBtn.className = 'btn-secondary';
    resetBtn.onclick = resetFilters;
    filtersDiv.appendChild(resetBtn);
}
