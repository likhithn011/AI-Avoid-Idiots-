// In-memory state management (no localStorage)
let appState = {
    users: [],
    currentUser: null,
    rememberMe: false,
    callLogs: [],
    filteredLogs: [],
    currentFilter: 'all'
};

// Sample call logs data
const sampleCallLogs = [
    {
        id: 1,
        caller: "John Peterson",
        platform: "Zoom",
        contactInfo: "123-456-7890",
        date: "2025-10-29",
        time: "14:30",
        duration: "45 mins",
        status: "Verified",
        confidence: 98
    },
    {
        id: 2,
        caller: "Sarah Chen",
        platform: "Google Meet",
        contactInfo: "abc-defg-hij",
        date: "2025-10-28",
        time: "10:15",
        duration: "1h 20m",
        status: "Verified",
        confidence: 96
    },
    {
        id: 3,
        caller: "Michael Rodriguez",
        platform: "Teams",
        contactInfo: "+1-555-0123",
        date: "2025-10-27",
        time: "16:45",
        duration: "32 mins",
        status: "Suspicious",
        confidence: 67
    },
    {
        id: 4,
        caller: "Emma Williams",
        platform: "WhatsApp",
        contactInfo: "+44-7700-900123",
        date: "2025-10-26",
        time: "09:00",
        duration: "18 mins",
        status: "Verified",
        confidence: 94
    },
    {
        id: 5,
        caller: "David Kumar",
        platform: "Phone Call",
        contactInfo: "+91-98765-43210",
        date: "2025-10-25",
        time: "13:20",
        duration: "52 mins",
        status: "Deepfake Detected",
        confidence: 34
    },
    {
        id: 6,
        caller: "Lisa Anderson",
        platform: "Zoom",
        contactInfo: "987-654-3210",
        date: "2025-10-24",
        time: "11:00",
        duration: "1h 5m",
        status: "Verified",
        confidence: 99
    },
    {
        id: 7,
        caller: "Ahmed Hassan",
        platform: "Google Meet",
        contactInfo: "xyz-mnop-qrs",
        date: "2025-10-23",
        time: "15:30",
        duration: "28 mins",
        status: "Verified",
        confidence: 91
    },
    {
        id: 8,
        caller: "Maria Garcia",
        platform: "Teams",
        contactInfo: "team-5678",
        date: "2025-10-22",
        time: "08:45",
        duration: "40 mins",
        status: "Suspicious",
        confidence: 58
    },
    {
        id: 9,
        caller: "Robert Taylor",
        platform: "Telegram",
        contactInfo: "+1-555-9876",
        date: "2025-10-21",
        time: "12:15",
        duration: "25 mins",
        status: "Verified",
        confidence: 88
    },
    {
        id: 10,
        caller: "Yuki Tanaka",
        platform: "Zoom",
        contactInfo: "456-789-0123",
        date: "2025-10-20",
        time: "17:00",
        duration: "1h 15m",
        status: "Verified",
        confidence: 97
    },
    {
        id: 11,
        caller: "James Miller",
        platform: "WhatsApp",
        contactInfo: "+61-400-123-456",
        date: "2025-10-19",
        time: "10:30",
        duration: "15 mins",
        status: "Verified",
        confidence: 93
    },
    {
        id: 12,
        caller: "Priya Sharma",
        platform: "Phone Call",
        contactInfo: "+91-87654-32109",
        date: "2025-10-18",
        time: "14:00",
        duration: "55 mins",
        status: "Verified",
        confidence: 95
    },
    {
        id: 13,
        caller: "Thomas Brown",
        platform: "Google Meet",
        contactInfo: "gm-8765-4321",
        date: "2025-10-17",
        time: "09:45",
        duration: "38 mins",
        status: "Suspicious",
        confidence: 62
    },
    {
        id: 14,
        caller: "Anna Kowalski",
        platform: "Teams",
        contactInfo: "tm-2468-1357",
        date: "2025-10-16",
        time: "16:20",
        duration: "1h 10m",
        status: "Verified",
        confidence: 89
    },
    {
        id: 15,
        caller: "Carlos Mendez",
        platform: "Zoom",
        contactInfo: "135-246-8079",
        date: "2025-10-15",
        time: "11:30",
        duration: "22 mins",
        status: "Deepfake Detected",
        confidence: 28
    }
];

// Navigation function
function navigateTo(page) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));
    
    const targetPage = document.getElementById(`${page}-page`);
    if (targetPage) {
        setTimeout(() => {
            targetPage.classList.add('active');
        }, 100);
    }
}

// Password visibility toggle
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.eye-toggle');
    const icon = button.querySelector('.eye-icon');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
    } else {
        input.type = 'password';
        icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
    }
}

// Form validation functions
function validateName(name) {
    if (!name || name.trim().length < 2) {
        return 'Name must be at least 2 characters long';
    }
    return '';
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return '';
}

function validatePassword(password) {
    if (!password || password.length < 8) {
        return 'Password must be at least 8 characters long';
    }
    if (!/\d/.test(password)) {
        return 'Password must contain at least one number';
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        return 'Password must contain at least one special character';
    }
    return '';
}

function validateConfirmPassword(password, confirmPassword) {
    if (password !== confirmPassword) {
        return 'Passwords do not match';
    }
    return '';
}

// Toast notification
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>',
        error: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
        info: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
    };
    
    toast.innerHTML = `
        ${icons[type]}
        <div class="toast-message">${message}</div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.5s ease reverse';
        setTimeout(() => {
            container.removeChild(toast);
        }, 500);
    }, 3000);
}

// Clear error messages
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => el.textContent = '');
}

// Handle Sign Up
function handleSignup(event) {
    event.preventDefault();
    clearErrors();
    
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    
    let hasError = false;
    
    // Validate name
    const nameError = validateName(name);
    if (nameError) {
        document.getElementById('signup-name-error').textContent = nameError;
        hasError = true;
    }
    
    // Validate email
    const emailError = validateEmail(email);
    if (emailError) {
        document.getElementById('signup-email-error').textContent = emailError;
        hasError = true;
    } else {
        // Check if email already exists
        const existingUser = appState.users.find(u => u.email === email);
        if (existingUser) {
            document.getElementById('signup-email-error').textContent = 'Email already registered';
            hasError = true;
        }
    }
    
    // Validate password
    const passwordError = validatePassword(password);
    if (passwordError) {
        document.getElementById('signup-password-error').textContent = passwordError;
        hasError = true;
    }
    
    // Validate confirm password
    const confirmPasswordError = validateConfirmPassword(password, confirmPassword);
    if (confirmPasswordError) {
        document.getElementById('signup-confirm-password-error').textContent = confirmPasswordError;
        hasError = true;
    }
    
    if (hasError) {
        showToast('Please fix the errors in the form', 'error');
        return;
    }
    
    // Create user
    const newUser = {
        name: name,
        email: email,
        password: password
    };
    
    appState.users.push(newUser);
    
    showToast('Account created successfully! Please login.', 'success');
    
    // Clear form
    document.getElementById('signup-form').reset();
    
    // Navigate to login
    setTimeout(() => {
        navigateTo('login');
    }, 1500);
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    clearErrors();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    let hasError = false;
    
    // Validate email
    const emailError = validateEmail(email);
    if (emailError) {
        document.getElementById('login-email-error').textContent = emailError;
        hasError = true;
    }
    
    // Validate password
    if (!password) {
        document.getElementById('login-password-error').textContent = 'Password is required';
        hasError = true;
    }
    
    if (hasError) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    // Find user
    const user = appState.users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        document.getElementById('login-email-error').textContent = 'Invalid email or password';
        showToast('Invalid email or password', 'error');
        return;
    }
    
    // Set current user
    appState.currentUser = user;
    appState.rememberMe = rememberMe;
    
    showToast(`Welcome back, ${user.name}!`, 'success');
    
    // Clear form
    document.getElementById('login-form').reset();
    
    // Update welcome message
    document.getElementById('welcome-message').textContent = `Welcome, ${user.name}!`;
    
    // Navigate to dashboard
    setTimeout(() => {
        navigateTo('dashboard');
        // Load dashboard content
        setTimeout(() => {
            loadDashboard();
        }, 100);
    }, 1000);
}

// Handle Logout
function handleLogout() {
    if (!appState.rememberMe) {
        appState.currentUser = null;
    }
    
    showToast('Logged out successfully', 'info');
    
    // Close dropdown if open
    const dropdown = document.getElementById('user-dropdown-menu');
    dropdown.classList.remove('active');
    
    setTimeout(() => {
        navigateTo('landing');
    }, 1000);
}

// Toggle user dropdown
function toggleUserMenu() {
    const dropdown = document.getElementById('user-dropdown-menu');
    dropdown.classList.toggle('active');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('user-dropdown-menu');
    const userIcon = document.querySelector('.user-icon');
    
    if (dropdown && userIcon) {
        if (!userIcon.contains(event.target) && !dropdown.contains(event.target)) {
            dropdown.classList.remove('active');
        }
    }
});

// Get initials from name
function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
}

// Get status icon
function getStatusIcon(status) {
    const icons = {
        'Verified': '<svg class="status-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
        'Suspicious': '<svg class="status-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
        'Deepfake Detected': '<svg class="status-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>'
    };
    return icons[status] || icons['Verified'];
}

// Get status class
function getStatusClass(status) {
    if (status === 'Verified') return 'verified';
    if (status === 'Suspicious') return 'suspicious';
    if (status === 'Deepfake Detected') return 'deepfake';
    return 'verified';
}

// Render call logs
function renderCallLogs(logs) {
    const container = document.getElementById('call-logs-table');
    
    if (!logs || logs.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <h3>No call logs found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = logs.map(log => `
        <div class="call-log-card" onclick="openCallDetail(${log.id})">
            <div class="caller-avatar">${getInitials(log.caller)}</div>
            <div class="call-info">
                <div class="info-group">
                    <h4>Caller</h4>
                    <p>${log.caller}</p>
                </div>
                <div class="info-group">
                    <h4>Platform</h4>
                    <p><span class="platform-badge">${log.platform}</span></p>
                </div>
                <div class="info-group">
                    <h4>Date & Time</h4>
                    <p>${log.date} ${log.time}</p>
                </div>
                <div class="info-group">
                    <h4>Duration</h4>
                    <p>${log.duration}</p>
                </div>
                <div class="info-group">
                    <h4>Status</h4>
                    <p><span class="status-badge ${getStatusClass(log.status)}">
                        ${getStatusIcon(log.status)}
                        ${log.status}
                    </span></p>
                </div>
            </div>
            <div class="call-actions">
                <button class="action-btn" onclick="event.stopPropagation(); openCallDetail(${log.id})">View Details</button>
            </div>
        </div>
    `).join('');
}

// Filter call logs by search
function filterCallLogs() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const platform = appState.currentFilter;
    
    let filtered = appState.callLogs.filter(log => {
        const matchesSearch = log.caller.toLowerCase().includes(searchTerm) ||
                            log.contactInfo.toLowerCase().includes(searchTerm) ||
                            log.platform.toLowerCase().includes(searchTerm);
        
        const matchesPlatform = platform === 'all' ||
                              log.platform === platform ||
                              (platform === 'other' && !['Zoom', 'Google Meet', 'Teams', 'WhatsApp'].includes(log.platform));
        
        return matchesSearch && matchesPlatform;
    });
    
    appState.filteredLogs = filtered;
    renderCallLogs(filtered);
}

// Filter by platform
function filterByPlatform(platform) {
    appState.currentFilter = platform;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    filterCallLogs();
}

// Open call detail modal
function openCallDetail(logId) {
    const log = appState.callLogs.find(l => l.id === logId);
    if (!log) return;
    
    const modal = document.getElementById('call-detail-modal');
    const modalBody = document.getElementById('modal-body');
    
    const confidenceClass = log.confidence >= 80 ? 'high' : (log.confidence >= 50 ? 'medium' : 'low');
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <div class="caller-avatar" style="width: 80px; height: 80px; font-size: 2rem; margin: 0 auto 1rem;">${getInitials(log.caller)}</div>
            <h2 class="modal-title">${log.caller}</h2>
            <span class="status-badge ${getStatusClass(log.status)}">
                ${getStatusIcon(log.status)}
                ${log.status}
            </span>
        </div>
        
        <div class="confidence-score">
            <h3 style="color: rgba(255, 255, 255, 0.7); margin-bottom: 1rem;">Confidence Score</h3>
            <div class="confidence-number" style="color: ${log.confidence >= 80 ? '#10b981' : (log.confidence >= 50 ? '#f59e0b' : '#ef4444')}">${log.confidence}%</div>
            <div class="confidence-bar">
                <div class="confidence-fill ${confidenceClass}" style="width: ${log.confidence}%"></div>
            </div>
        </div>
        
        <div class="detail-grid">
            <div class="detail-item">
                <div class="detail-label">Platform</div>
                <div class="detail-value">${log.platform}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Contact Info</div>
                <div class="detail-value">${log.contactInfo}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Date</div>
                <div class="detail-value">${log.date}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Time</div>
                <div class="detail-value">${log.time}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Duration</div>
                <div class="detail-value">${log.duration}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Analysis Time</div>
                <div class="detail-value">Real-time</div>
            </div>
        </div>
        
        <div class="waveform-container">
            <h3 style="margin-bottom: 1rem; color: rgba(255, 255, 255, 0.8);">Audio Waveform Analysis</h3>
            <div class="waveform-placeholder">
                ${Array(30).fill(0).map((_, i) => `<div class="waveform-bar" style="height: ${Math.random() * 80 + 20}%;"></div>`).join('')}
            </div>
        </div>
        
        <div class="modal-actions">
            <button class="btn-download" onclick="downloadReport(${log.id})">
                <svg style="width: 20px; height: 20px; display: inline; vertical-align: middle; margin-right: 0.5rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download Report
            </button>
        </div>
    `;
    
    modal.classList.add('active');
}

// Close modal
function closeModal() {
    const modal = document.getElementById('call-detail-modal');
    modal.classList.remove('active');
}

// Download report
function downloadReport(logId) {
    const log = appState.callLogs.find(l => l.id === logId);
    if (!log) return;
    
    showToast(`Downloading report for ${log.caller}...`, 'info');
    
    setTimeout(() => {
        showToast('Report downloaded successfully!', 'success');
    }, 1500);
}

// Close modal on outside click
window.addEventListener('click', function(event) {
    const modal = document.getElementById('call-detail-modal');
    if (event.target === modal) {
        closeModal();
    }
});

// Load call logs when dashboard is shown
function loadDashboard() {
    // Initialize call logs
    appState.callLogs = [...sampleCallLogs];
    appState.filteredLogs = [...sampleCallLogs];
    appState.currentFilter = 'all';
    
    // Render call logs
    renderCallLogs(appState.callLogs);
    
    // Clear search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = '';
    }
}

// Initialize app
window.addEventListener('DOMContentLoaded', () => {
    // Show landing page by default
    navigateTo('landing');
    
    // Add some sample users for testing
    appState.users.push({
        name: 'Test User',
        email: 'test@example.com',
        password: 'Test@123'
    });
});