// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('nav ul');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });
}

// Material Filter
const filterBtns = document.querySelectorAll('.filter-btn');

if (filterBtns) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Here you would normally filter the materials
            // For this example, we'll just simulate filtering
            console.log(`Filtering by: ${btn.textContent}`);
        });
    });
}

// Logout Functionality
const logoutBtn = document.getElementById('logout-btn');

if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Clear user session
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('currentUser');
            // Redirect to login page
            window.location.href = 'login.html';
        }
    });
}

// Display Student Name
const studentName = document.getElementById('student-name');

// Check if we have a stored student name
const currentUser = JSON.parse(localStorage.getItem('currentUser'));

if (studentName && currentUser) {
    studentName.textContent = currentUser.fullname || 'Student';
}

// Simulate loading student data
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (!currentUser) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
        return;
    }
    
    // Update dashboard with user-specific data
    updateDashboardData();
});

function updateDashboardData() {
    // Simulate fetching user-specific data
    setTimeout(() => {
        // Update course progress (randomized for demo)
        const progressBars = document.querySelectorAll('.progress');
        progressBars.forEach(bar => {
            const randomProgress = Math.floor(Math.random() * 30) + 50; // 50-80%
            bar.style.width = `${randomProgress}%`;
            bar.nextElementSibling.textContent = `${randomProgress}% Complete`;
        });
    }, 500);
}

// Simulate download button functionality
const downloadBtns = document.querySelectorAll('.btn-download');

if (downloadBtns) {
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const materialTitle = btn.parentElement.querySelector('h3').textContent;
            alert(`Downloading: ${materialTitle}`);
            
            // In a real application, this would trigger a file download
        });
    });
}