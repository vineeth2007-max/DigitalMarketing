// Core App Initialization & Utilities

document.addEventListener('DOMContentLoaded', () => {
    // 1. Authentication Check
    if (window.location.pathname.indexOf('index.html') === -1 && window.location.pathname !== '/' && !window.location.pathname.endsWith('AI-Social-Marketing-Dashboard/')) {
        const isLoggedIn = sessionStorage.getItem('isLoggedIn');
        if (!isLoggedIn) {
            window.location.href = 'index.html';
        }
    }

    // 2. Initialize Theme
    initTheme();

    // 3. Sidebar Toggle
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    const sidebar = document.getElementById('sidebar');
    if (sidebarCollapse && sidebar) {
        sidebarCollapse.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            if (sidebar.style.marginLeft === '-250px') {
                sidebar.style.marginLeft = '0';
            } else {
                sidebar.style.marginLeft = '-250px';
            }
        });
    }

    // 4. Logout handler
    const logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('isLoggedIn');
            window.location.href = 'index.html';
        });
    }

    // 5. Global Search setup (Mock)
    const globalSearch = document.getElementById('globalSearch');
    if(globalSearch) {
        globalSearch.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') {
                e.preventDefault();
                alert(`Searching for: ${e.target.value}`);
            }
        });
    }
});

function initTheme() {
    const savedTheme = localStorage.getItem('devseed_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if(themeToggleBtn) {
        // Set initial icon
        themeToggleBtn.innerHTML = savedTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('devseed_theme', newTheme);
            
            // Toggle icon
            themeToggleBtn.innerHTML = newTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

            // Optional: Re-render charts if they exist
            if(typeof renderCharts === 'function') {
                renderCharts(); // Will need to define this in individual modules
            }
        });
    }
}

// Layout HTML template helper for pages
function getSidebarHtml(activePage) {
    return `
        <nav id="sidebar">
            <div class="sidebar-header d-flex align-items-center justify-content-center">
                <h4 class="fw-bold m-0"><i class="fas fa-chart-line me-2"></i>DEVSEED</h4>
            </div>
            <ul class="list-unstyled components">
                <li class="${activePage === 'dashboard' ? 'active' : ''}">
                    <a href="dashboard.html"><i class="fas fa-home"></i> Dashboard</a>
                </li>
                <li class="${activePage === 'campaigns' ? 'active' : ''}">
                    <a href="campaigns.html"><i class="fas fa-bullhorn"></i> Campaigns</a>
                </li>
                <li class="${activePage === 'content-planner' ? 'active' : ''}">
                    <a href="content-planner.html"><i class="fas fa-calendar-alt"></i> Content Planner</a>
                </li>
                <li class="${activePage === 'analytics' ? 'active' : ''}">
                    <a href="analytics.html"><i class="fas fa-chart-pie"></i> Analytics</a>
                </li>
                <li class="${activePage === 'audience' ? 'active' : ''}">
                    <a href="audience.html"><i class="fas fa-users"></i> Audience</a>
                </li>
                <li class="${activePage === 'ai-assistant' ? 'active' : ''}">
                    <a href="ai-assistant.html"><i class="fas fa-robot"></i> AI Assistant</a>
                </li>
                <li class="${activePage === 'reports' ? 'active' : ''}">
                    <a href="reports.html"><i class="fas fa-file-alt"></i> Reports</a>
                </li>
                <li class="${activePage === 'settings' ? 'active' : ''}">
                    <a href="settings.html"><i class="fas fa-cog"></i> Settings</a>
                </li>
            </ul>
        </nav>
    `;
}

function getTopbarHtml(title) {
    return `
        <div class="top-navbar">
            <div class="d-flex align-items-center">
                <button type="button" id="sidebarCollapse" class="btn btn-primary d-md-none me-3">
                    <i class="fas fa-bars"></i>
                </button>
                <h4 class="m-0 fw-bold">${title}</h4>
            </div>
            <div class="d-flex align-items-center gap-3">
                <input type="text" id="globalSearch" class="search-bar d-none d-md-block" placeholder="Search...">
                <button class="btn btn-light rounded-circle" id="themeToggleBtn"><i class="fas fa-moon"></i></button>
                <div class="dropdown">
                    <button class="btn btn-light rounded-circle position-relative" type="button" data-bs-toggle="dropdown">
                        <i class="fas fa-bell"></i>
                        <span class="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
                            <span class="visually-hidden">New alerts</span>
                        </span>
                    </button>
                    <ul class="dropdown-menu dropdown-menu-end shadow-sm">
                        <li><h6 class="dropdown-header">Notifications</h6></li>
                        <li><a class="dropdown-item" href="#">Campaign "Summer Sale" completed</a></li>
                        <li><a class="dropdown-item" href="#">AI recommendation available</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item text-center small text-primary" href="#">View all</a></li>
                    </ul>
                </div>
                <div class="dropdown">
                    <a href="#" class="d-flex align-items-center text-decoration-none dropdown-toggle" data-bs-toggle="dropdown">
                        <img src="https://ui-avatars.com/api/?name=Admin+User&background=4361ee&color=fff" alt="mdo" width="32" height="32" class="rounded-circle me-2">
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end shadow-sm">
                        <li><a class="dropdown-item" href="settings.html">Profile</a></li>
                        <li><a class="dropdown-item" href="settings.html">Settings</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item text-danger" href="#" id="logoutBtn">Sign out</a></li>
                    </ul>
                </div>
            </div>
        </div>
    `;
}

// Function to inject layout into pages
function renderLayout(activePage, title) {
    const wrapper = document.getElementById('app-wrapper');
    if(wrapper) {
        wrapper.innerHTML = `
            ${getSidebarHtml(activePage)}
            <div id="content">
                ${getTopbarHtml(title)}
                <div class="container-fluid p-4" id="page-content">
                    <!-- Page content injected here -->
                </div>
            </div>
        `;
    }
}
