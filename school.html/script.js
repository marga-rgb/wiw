// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('nav ul');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });
}

// Student Data Management
let students = JSON.parse(localStorage.getItem('universityStudents')) || [];

// Save students to localStorage
function saveStudents() {
    localStorage.setItem('universityStudents', JSON.stringify(students));
}

// Password Strength Meter
const passwordInput = document.getElementById('password');
const strengthMeter = document.getElementById('password-strength-meter');

if (passwordInput && strengthMeter) {
    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        let strength = 0;
        
        if (password.length >= 8) strength += 25;
        if (/[A-Z]/.test(password)) strength += 25;
        if (/[0-9]/.test(password)) strength += 25;
        if (/[^A-Za-z0-9]/.test(password)) strength += 25;
        
        strengthMeter.style.width = `${strength}%`;
        
        if (strength < 50) {
            strengthMeter.style.backgroundColor = '#e53e3e'; // Red
        } else if (strength < 100) {
            strengthMeter.style.backgroundColor = '#ecc94b'; // Yellow
        } else {
            strengthMeter.style.backgroundColor = '#48bb78'; // Green
        }
    });
}

// Registration Form Validation
const registrationForm = document.getElementById('registration-form');

if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        // Validate full name
        const fullName = document.getElementById('fullname');
        if (!fullName.value.trim()) {
            document.getElementById('fullname-error').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('fullname-error').style.display = 'none';
        }
        
        // Validate email
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            document.getElementById('email-error').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('email-error').style.display = 'none';
        }
        
        // Validate phone
        const phone = document.getElementById('phone');
        if (!phone.value.trim()) {
            document.getElementById('phone-error').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('phone-error').style.display = 'none';
        }
        
        // Validate password
        const password = document.getElementById('password');
        if (password.value.length < 8) {
            document.getElementById('password-error').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('password-error').style.display = 'none';
        }
        
        // Validate confirm password
        const confirmPassword = document.getElementById('confirm-password');
        if (password.value !== confirmPassword.value) {
            document.getElementById('confirm-password-error').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('confirm-password-error').style.display = 'none';
        }
        
        // Validate terms
        const terms = document.getElementById('terms');
        if (!terms.checked) {
            document.getElementById('terms-error').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('terms-error').style.display = 'none';
        }
        
        if (isValid) {
            // Create student object
            const student = {
                fullname: fullName.value,
                email: email.value,
                phone: phone.value,
                dob: document.getElementById('dob').value,
                address: document.getElementById('address').value,
                education: document.getElementById('education').value,
                institution: document.getElementById('institution').value,
                gpa: document.getElementById('gpa').value,
                program: document.getElementById('program').value,
                username: document.getElementById('username').value,
                password: password.value,
                registrationDate: new Date().toISOString()
            };
            
            // Add to students array
            students.push(student);
            
            // Save to localStorage
            saveStudents();
            
            // Show success message
            document.getElementById('registration-success').style.display = 'block';
            
            // Reset form
            registrationForm.reset();
            if (strengthMeter) {
                strengthMeter.style.width = '0';
            }
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                document.getElementById('registration-success').style.display = 'none';
            }, 5000);
        }
    });
}

// Login Form Validation
const loginForm = document.getElementById('login-form');
const adminLoginForm = document.getElementById('admin-login-form');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        // Validate username
        const username = document.getElementById('login-username');
        if (!username.value.trim()) {
            document.getElementById('login-username-error').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('login-username-error').style.display = 'none';
        }
        
        // Validate password
        const password = document.getElementById('login-password');
        if (!password.value.trim()) {
            document.getElementById('login-password-error').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('login-password-error').style.display = 'none';
        }
        
        if (!isValid) return;
        
        // Check if it's a student login
        const student = students.find(s => s.username === username.value && s.password === password.value);
        if (student) {
            // Store current user info
            localStorage.setItem('currentUser', JSON.stringify(student));
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
            loginForm.reset();
        } else {
            document.getElementById('login-error').style.display = 'block';
        }
    });
}

// Admin Login
if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('admin-username');
        const password = document.getElementById('admin-password');
        
        // Simple admin authentication
        if (username.value === 'admin' && password.value === 'admin123') {
            // Show admin panel
            document.getElementById('admin-login').style.display = 'none';
            document.getElementById('admin-panel').style.display = 'block';
            
            // Set last login time
            document.getElementById('last-login').textContent = new Date().toLocaleString();
            
            // Load student data
            loadStudentData();
        } else {
            document.getElementById('admin-login-error').style.display = 'block';
        }
    });
}

// Load student data for admin panel
function loadStudentData() {
    const tableBody = document.getElementById('students-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    if (students.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No students registered yet.</td></tr>';
        return;
    }
    
    students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.fullname}</td>
            <td>${student.email}</td>
            <td>${student.program}</td>
            <td><span class="status-badge">Active</span></td>
            <td>
                <button class="action-btn view-btn" data-id="${index}">View</button>
                <button class="action-btn edit-btn" data-id="${index}">Edit</button>
                <button class="action-btn delete-btn" data-id="${index}">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    
    // Add event listeners to action buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            viewStudent(id);
        });
    });
    
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            editStudent(id);
        });
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            deleteStudent(id);
        });
    });
}

function viewStudent(id) {
    const student = students[id];
    alert(`Student Details:\nName: ${student.fullname}\nEmail: ${student.email}\nProgram: ${student.program}\nPhone: ${student.phone}`);
}

function editStudent(id) {
    alert('Edit functionality would be implemented here.');
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        students.splice(id, 1);
        saveStudents();
        loadStudentData();
    }
}

// Admin tab functionality
const tabBtns = document.querySelectorAll('.tab-btn');

if (tabBtns) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Hide all tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Show the selected tab content
            const tabId = btn.getAttribute('data-tab') + '-tab';
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Program filter functionality
const programFilterBtns = document.querySelectorAll('.filter-btn');

if (programFilterBtns) {
    programFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            programFilterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Get filter value
            const filter = btn.getAttribute('data-filter');
            
            // Filter programs
            const programCards = document.querySelectorAll('.program-card');
            programCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Export students functionality
const exportBtn = document.getElementById('export-students');

if (exportBtn) {
    exportBtn.addEventListener('click', () => {
        if (students.length === 0) {
            alert('No data to export!');
            return;
        }
        
        // Create CSV content
        let csvContent = "Name,Email,Phone,Program,Education Level,Institution,GPA\n";
        students.forEach(student => {
            csvContent += `"${student.fullname}","${student.email}","${student.phone}","${student.program}","${student.education}","${student.institution}","${student.gpa}"\n`;
        });
        
        // Create download link
        const encodedUri = encodeURI("data:text/csv;charset=utf-8," + csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "university_students.csv");
        document.body.appendChild(link);
        
        // Trigger download
        link.click();
        document.body.removeChild(link);
    });
}

// Search functionality
const searchInput = document.getElementById('search-students');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#students-table-body tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in (for dashboard)
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (window.location.pathname.includes('dashboard.html') && !currentUser) {
        window.location.href = 'login.html';
    }
    
    // Load student data if on admin page
    if (window.location.pathname.includes('admin.html')) {
        const adminPanel = document.getElementById('admin-panel');
        if (adminPanel && adminPanel.style.display === 'block') {
            loadStudentData();
        }
    }
});