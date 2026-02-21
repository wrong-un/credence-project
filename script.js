// ========== MODAL FUNCTIONS ==========

// Show login modal
function showLogin() {
    document.getElementById('loginModal').classList.add('active');
    document.getElementById('registerModal').classList.remove('active');
}

// Show register modal
function showRegister() {
    document.getElementById('registerModal').classList.add('active');
    document.getElementById('loginModal').classList.remove('active');
}

// Close login modal
function closeLogin() {
    document.getElementById('loginModal').classList.remove('active');
}

// Close register modal
function closeRegister() {
    document.getElementById('registerModal').classList.remove('active');
}

// Switch to register from login
function switchToRegister() {
    closeLogin();
    showRegister();
}

// Switch to login from register
function switchToLogin() {
    closeRegister();
    showLogin();
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
};

// ========== IMAGE SLIDER ==========

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Auto advance slides every 3 seconds
if (slides.length > 0) {
    setInterval(nextSlide, 3000);
}

// ========== ANIMATED COUNTERS ==========

function animateCounter(element, target, suffix = '') {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 30);
}

// Start counters when page loads
document.addEventListener('DOMContentLoaded', function() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const suffix = counter.textContent.includes('%') ? '%' : '';
        animateCounter(counter, target, suffix);
    });
});

// ========== DEMO LOGIN FORM HANDLER ==========

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (!email || !password) {
            alert('Please fill all fields');
            return;
        }
        
        // Demo login – replace with real backend if needed
        if (email === 'demo@test.com' && password === 'password') {
            localStorage.setItem('user', JSON.stringify({
                name: 'Demo User',
                email: email
            }));
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid credentials. Try demo@test.com / password');
        }
    });
}

// ========== DEMO REGISTER FORM HANDLER ==========

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        
        if (!name || !email || !password) {
            alert('Please fill all fields');
            return;
        }
        
        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }
        
        // Demo registration – just store in localStorage
        localStorage.setItem('user', JSON.stringify({
            name: name,
            email: email
        }));
        window.location.href = 'dashboard.html';
    });
}

// ========== LOGOUT FUNCTION ==========

function logout() {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

// ========== CHECK LOGIN STATUS ==========

function checkLogin() {
    const user = localStorage.getItem('user');
    const welcomeElement = document.getElementById('welcomeUser');
    
    if (welcomeElement) {
        if (user) {
            const userData = JSON.parse(user);
            welcomeElement.textContent = `Welcome, ${userData.name}!`;
        } else {
            window.location.href = 'index.html';
        }
    }
}

// Run on dashboard load
if (window.location.pathname.includes('dashboard.html')) {
    checkLogin();
}

// ========== LOAN PREDICTION FORM – UPDATED to use Flask API ==========

const predictionForm = document.getElementById('predictionForm');
if (predictionForm) {
    predictionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading
        document.getElementById('loading').style.display = 'block';
        document.getElementById('result').style.display = 'none';
        document.getElementById('predictBtn').disabled = true;
        
        // Collect form data
        const data = {
            fullName: document.getElementById('fullName').value,
            income: parseFloat(document.getElementById('income').value),
            coapplicantIncome: parseFloat(document.getElementById('coapplicantIncome').value || 0),
            loanAmount: parseFloat(document.getElementById('loanAmount').value),
            education: document.getElementById('education').value,
            employment: document.getElementById('employment').value,
            gender: document.getElementById('gender').value,
            married: document.getElementById('married').value,
            creditHistory: parseInt(document.getElementById('creditHistory').value),
            dependents: document.getElementById('dependents').value
        };
        
        // Send to Flask API
        fetch('http://localhost:5000/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            // Hide loading
            document.getElementById('loading').style.display = 'none';
            
            const eligible = result.eligible;
            const confidence = Math.round(result.confidence * 100);
            
            // Show result
            const resultDiv = document.getElementById('result');
            resultDiv.className = 'result-box ' + (eligible ? 'eligible' : 'not-eligible');
            resultDiv.style.display = 'block';
            
            resultDiv.innerHTML = `
                <h3>${eligible ? '🎉 Congratulations ' + data.fullName + '!' : '😔 Sorry ' + data.fullName}</h3>
                <p style="font-size: 1.2rem; margin: 1rem 0;">
                    ${eligible ? 'You are eligible for the loan!' : 'You are not eligible at this time.'}
                </p>
                <p style="font-size: 1.1rem;">Confidence Score: ${confidence}% (Logistic Regression)</p>
            `;
            
            document.getElementById('predictBtn').disabled = false;
        })
        .catch(error => {
            document.getElementById('loading').style.display = 'none';
            alert('Error connecting to prediction server. Make sure Flask API is running on port 5000.');
            document.getElementById('predictBtn').disabled = false;
        });
    });
}

// ========== LOAD DASHBOARD DATA (Demo) ==========

function loadDashboardData() {
    const tbody = document.getElementById('applicationsList');
    if (!tbody) return;
    
    // Simulate loading applications (in real app, this would fetch from backend)
    const applications = [
        { date: '2026-02-14', amount: 500000, status: 'Approved', confidence: 92 },
        { date: '2026-02-10', amount: 750000, status: 'Rejected', confidence: 34 },
        { date: '2026-02-05', amount: 300000, status: 'Approved', confidence: 85 }
    ];
    
    // Update stats
    const totalApps = applications.length;
    const approvedApps = applications.filter(app => app.status === 'Approved').length;
    const successRate = Math.round((approvedApps / totalApps) * 100);
    
    document.getElementById('totalApps').textContent = totalApps;
    document.getElementById('approvedApps').textContent = approvedApps;
    document.getElementById('successRate').textContent = successRate + '%';
    
    // Update table
    tbody.innerHTML = '';
    applications.forEach(app => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${app.date}</td>
            <td>Rs. ${app.amount.toLocaleString()}</td>
            <td style="color: ${app.status === 'Approved' ? 'green' : 'red'}">${app.status}</td>
            <td>${app.confidence}%</td>
        `;
        tbody.appendChild(row);
    });
}

// Run on dashboard load
if (window.location.pathname.includes('dashboard.html')) {
    loadDashboardData();
}