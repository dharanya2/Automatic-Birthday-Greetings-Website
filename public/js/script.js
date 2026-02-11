const API_URL = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', () => {
    // Auth Check on Dashboard
    if (window.location.pathname.includes('dashboard.html')) {
        fetchCardHistory();
    }
});

/* ================= Auth Logic ================= */
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (res.ok) {
                window.location.href = 'dashboard.html';
            } else {
                alert(data.error);
            }
        } catch (err) {
            console.error(err);
        }
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('reg-username').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            const data = await res.json();
            if (res.ok) {
                alert('Registration successful! Please login.');
                toggleAuth();
            } else {
                alert(data.error);
            }
        } catch (err) {
            console.error(err);
        }
    });
}

// Toggle Auth Forms
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');

if (showRegister) {
    showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuth();
    });
}

if (showLogin) {
    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuth();
    });
}

function toggleAuth() {
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');
    if (loginBox.style.display === 'none') {
        loginBox.style.display = 'block';
        registerBox.style.display = 'none';
    } else {
        loginBox.style.display = 'none';
        registerBox.style.display = 'block';
    }
}

/* ================= Dashboard Logic ================= */
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        await fetch(`${API_URL}/auth/logout`, { method: 'POST' });
        window.location.href = 'index.html';
    });
}

async function fetchCardHistory() {
    // TODO: Get actual user ID from session/token. For now, hardcoded as 1/demo.
    const userId = 1;
    try {
        const res = await fetch(`${API_URL}/cards/history/${userId}`);
        const cards = await res.json();
        renderCardHistory(cards);
    } catch (err) {
        console.error(err);
    }
}

function renderCardHistory(cards) {
    const list = document.getElementById('cards-history');
    if (!list) return;

    list.innerHTML = '';
    if (cards.length === 0) {
        list.innerHTML = '<p>No cards generated yet. Start creating!</p>';
        return;
    }

    cards.forEach(card => {
        const div = document.createElement('div');
        div.className = 'history-card glass-card';
        div.innerHTML = `
            <h4>${card.occasion_name}</h4>
            <p><strong>To:</strong> ${card.receiver_name}</p>
            <p><strong>Template:</strong> ${card.template_name}</p>
            <p class="date">Created: ${new Date(card.created_at).toLocaleDateString()}</p>
        `;
        list.appendChild(div);
    });
}


