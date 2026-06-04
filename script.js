document.addEventListener('DOMContentLoaded', async () => {
    // Initialize Vytal Dashboard
    window.healthDashboard = new VytalDashboard();

    const aiCoachForm = document.getElementById('aiCoachForm');
    const aiCoachMessages = document.getElementById('aiCoachMessages');
    const aiCoachInput = document.getElementById('aiCoachInput');

    // Auto-login check
    const savedUserId = localStorage.getItem('userId');
    if (savedUserId) {
        window.currentUser = { id: savedUserId, email: localStorage.getItem('userEmail') || 'user@vytal.ai' };
        if (document.getElementById('dashboard')) {
            setTimeout(renderDashboard, 100);
        }
    }

    // If running on Live Server (usually port 5500), point to the Node backend (port 3000)
    const API_BASE = window.location.port !== '3000' ? 'http://localhost:3000' : '';

    // Verify Server Connection
    try {
        const ping = await fetch(`${API_BASE}/api/ping`);
        if (ping.ok) console.log("✅ Vytal Server Connected");
    } catch (e) {
        console.error("❌ Vytal Server not reached. Ensure the server is running on http://localhost:3000");
    }

    // Chat functionality
    if (aiCoachForm) {
        aiCoachForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const message = aiCoachInput.value;
            appendMessage('user', message);
            aiCoachInput.value = '';

            try {
                const response = await fetch(`${API_BASE}/api/chat`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        prompt: message,
                        mood: 'motivated',
                        healthData: JSON.parse(localStorage.getItem('healthData') || '{}')
                    })
                });
                if (!response.ok) throw new Error("Backend API not reachable");
                const data = await response.json();
                appendMessage('ai', data.response || 'Sorry, I encountered an error.');
            } catch (err) {
                console.warn("Backend API failed, trying public fallback API...", err);
                try {
                    // Fallback to a public API as requested
                    const publicRes = await fetch('https://api.adviceslip.com/advice');
                    const publicData = await publicRes.json();
                    appendMessage('ai', `Here's my advice: ${publicData.slip.advice} Stay healthy!`);
                } catch (publicErr) {
                    console.warn("Public API also failed, using local AI coach.", publicErr);
                    if (window.healthDashboard) {
                        const localRes = await window.healthDashboard.processMoodAdaptiveResponse(message, 'motivated', {});
                        appendMessage('ai', localRes.message);
                    } else {
                        appendMessage('ai', 'Error connecting to any API.');
                    }
                }
            }
        });
    }

    function appendMessage(sender, text) {
        const div = document.createElement('div');
        div.style.marginBottom = '10px';
        div.style.padding = '8px';
        div.style.borderRadius = '8px';
        div.style.backgroundColor = sender === 'user' ? '#e3f2fd' : '#f5f5f5';
        div.innerHTML = `<strong>${sender === 'user' ? 'You' : 'Coach'}:</strong> ${text}`;
        aiCoachMessages.appendChild(div);
        aiCoachMessages.scrollTop = aiCoachMessages.scrollHeight;
    }
});

// UI Functions
window.showLoginModal = () => document.getElementById('loginModal').style.display = 'block';
window.closeLoginModal = () => document.getElementById('loginModal').style.display = 'none';
window.switchTab = (tab) => {
    document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
    const btns = document.querySelectorAll('.tab-btn');
    if (btns.length >= 2) {
        btns[0].classList.toggle('active', tab === 'login');
        btns[1].classList.toggle('active', tab === 'signup');
    }
};

const renderDashboard = () => {
    const dashboard = document.getElementById('dashboard');
    if (!dashboard) return;

    // This fills the empty div with the actual feature cards
    dashboard.innerHTML = `
        <div class="dashboard-header">
            <div class="dashboard-nav">
                <h1 class="dashboard-title">Vytal Dashboard</h1>
                <button class="btn-secondary" onclick="handleLogout()">Logout</button>
            </div>
        </div>
        <div class="dashboard-content">
            <div class="dashboard-grid">
                ${window.healthDashboard.generateHealthTimelineCard()}
                ${window.healthDashboard.generateDigitalTwinCard()}
                ${window.healthDashboard.generateAICoachCard()}
                ${window.healthDashboard.generateRiskRadarCard()}
                ${window.healthDashboard.generateSmartTrackingCard()}
                ${window.healthDashboard.generateCommunityHubCard()}
                ${window.healthDashboard.generateDoctorPortalCard()}
                ${window.healthDashboard.generateCaregiverPortalCard()}
                ${window.healthDashboard.generateSecureDataCard()}
            </div>
        </div>
    `;
    
    // Fetch and populate timeline
    loadHealthTimeline();

    // Hide the hero section and show the dashboard
    document.getElementById('home').style.display = 'none';
    document.getElementById('features').style.display = 'none';
    dashboard.style.display = 'block';

    // Update navigation button
    const getStartedBtn = document.querySelector('.nav-menu .btn-primary');
    if (getStartedBtn) {
        getStartedBtn.textContent = 'Logout';
        getStartedBtn.onclick = handleLogout;
    }
};

async function loadHealthTimeline() {
    const API_BASE = window.location.port !== '3000' ? 'http://localhost:3000' : '';
    const userId = window.currentUser?.id || localStorage.getItem('userId');
    const timelineEl = document.getElementById('healthTimeline');
    if (!timelineEl || !userId) return;

    try {
        const [eventsRes, wearablesRes] = await Promise.all([
            fetch(`${API_BASE}/api/events/${userId}`),
            fetch(`${API_BASE}/api/wearables/${userId}`)
        ]);
        
        let allEvents = [];
        if (eventsRes.ok) allEvents = allEvents.concat(await eventsRes.json());
        if (wearablesRes.ok) {
            const wearables = await wearablesRes.json();
            allEvents = allEvents.concat(wearables.map(w => ({
                timestamp: w.timestamp,
                type: 'wearable_sync',
                description: `Synced ${w.steps} steps and ${w.heartRate} bpm heart rate.`
            })));
        }

        allEvents.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        
        if (allEvents.length === 0) {
            timelineEl.innerHTML = '<p style="text-align: center; color: #64748b;">No health events recorded yet.</p>';
            return;
        }

        timelineEl.innerHTML = allEvents.map(event => {
            const eventType = event.type || event.eventType || 'unknown';
            return `
            <div style="border-left: 2px solid #3b82f6; padding-left: 15px; margin-bottom: 15px; position: relative;">
                <div style="position: absolute; left: -6px; top: 0; width: 10px; height: 10px; border-radius: 50%; background: #3b82f6;"></div>
                <div style="font-size: 0.8rem; color: #64748b;">${new Date(event.timestamp).toLocaleString()}</div>
                <div style="font-weight: 500; color: #1e293b;">${eventType.replace(/_/g, ' ').toUpperCase()}</div>
                ${event.description || event.data ? `<div style="font-size: 0.9rem; color: #475569; margin-top: 5px;">${event.description || JSON.stringify(event.data)}</div>` : ''}
            </div>
            `;
        }).join('');

    } catch (e) {
        console.warn('Could not load timeline', e);
        timelineEl.innerHTML = '<p style="text-align: center; color: #ef4444;">Failed to load timeline.</p>';
    }
}

window.handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    if (window.firebaseService && window.firebaseService.isReady()) {
        window.firebaseService.signOutUser();
    }
    window.currentUser = null;
    location.reload();
};

window.handleLogin = async (e) => {
    e.preventDefault();
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    document.getElementById('loginModal').style.display = 'none';

    // Prefer Firebase auth if available, otherwise use demo/local mode
    if (window.firebaseService && window.firebaseService.isReady()) {
        try {
            const user = await window.firebaseService.signInUser(email, password);
            window.currentUser = { id: user.uid, email: user.email };
            // attempt to load health data from backend
            try {
                const API_BASE = window.location.port !== '3000' ? 'http://localhost:3000' : '';
                const res = await fetch(`${API_BASE}/api/health-data/${user.uid}`);
                if (res.ok) {
                    const healthData = await res.json();
                    localStorage.setItem('healthData', JSON.stringify(healthData));
                }
            } catch (err) {
                console.warn('Could not fetch health data from backend:', err);
            }
            renderDashboard();
            console.log('Logged in via Firebase:', user.uid);
            return;
        } catch (err) {
            console.warn('Firebase login failed, falling back to demo mode:', err);
        }
    }

    // Demo fallback login
    const userId = 'user_' + Math.random().toString(36).substr(2, 9);
    window.currentUser = { id: userId, email: email || 'demo@local' };
    localStorage.setItem('userId', userId);
    localStorage.setItem('userEmail', window.currentUser.email);
    localStorage.setItem('healthData', JSON.stringify({ bloodSugarHistory: [], medications: [] }));
    renderDashboard();
    console.log('Logged in in demo mode as', userId);
};

window.handleSignup = async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('signupEmail');
    if (!emailInput) return;
    const email = emailInput.value;
    const password = document.getElementById('signupPassword')?.value;
    const role = document.getElementById('role')?.value || 'patient';
    document.getElementById('loginModal').style.display = 'none';

    // Prefer to create a Firebase user if available
    if (window.firebaseService && window.firebaseService.isReady()) {
        try {
            const user = await window.firebaseService.createUser(email, password, { role, name: email.split('@')[0], healthData: {} });
            window.currentUser = { id: user.uid, email: user.email };
            renderDashboard();
            console.log('Signed up via Firebase:', user.uid);
            return;
        } catch (err) {
            console.warn('Firebase signup failed, falling back to demo mode:', err);
        }
    }

    // Demo fallback signup
    const userId = 'user_' + Math.random().toString(36).substr(2, 9);
    const healthData = { bloodSugarHistory: [], medications: [] };
    const profile = { email, name: email.split('@')[0], role };

    try {
        const API_BASE = window.location.port !== '3000' ? 'http://localhost:3000' : '';
        await fetch(`${API_BASE}/api/user/init`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, profile, healthData })
        });
    } catch (err) {
        console.warn('Backend server not reached. Proceeding in local/demo mode.');
    }

    localStorage.setItem('userId', userId);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('healthData', JSON.stringify(healthData));
    renderDashboard();
    console.log('Signed up in demo mode as', userId);
};