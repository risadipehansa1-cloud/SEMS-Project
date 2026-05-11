// Toggle hamburger menu
function toggleMenu() {
    const sideMenu = document.getElementById('sideMenu');
    const overlay = document.getElementById('overlay');
    const hamburger = document.getElementById('hamburger');

    sideMenu.classList.toggle('open');
    overlay.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Close menu
function closeMenu() {
    const sideMenu = document.getElementById('sideMenu');
    const overlay = document.getElementById('overlay');
    const hamburger = document.getElementById('hamburger');

    sideMenu.classList.remove('open');
    overlay.classList.remove('active');
    hamburger.classList.remove('active');
}

// Navigate to different pages
function navigateTo(page) {
    console.log('Navigating to:', page);
    
    const pageMap = {
        'dashboard': '/dashboard',
        'prediction': '/prediction',
        'alerts': '/alert',
        'community': '/community',
        'budget': '/budget',
        'monthly-summary': '/summary',
        'transactions': '/transaction_history',
        'spending': '/spending',
        'upload': '/bill_upload',
        'profile': '/profile',
        'settings': '/setting',
        'help': '/help',
        'about': '/about'
    };

    if (pageMap[page]) {
        window.location.href = pageMap[page];
    }
}

function selectBudget(budget) {
    console.log('Selected budget:', budget);
    
    // Add animation effect
    const budgets = document.querySelectorAll('.budget-circle');
    budgets.forEach(b => {
        b.style.transform = 'scale(1)';
    });
    
    event.target.closest('.budget-circle').style.transform = 'scale(1.15)';
    
    setTimeout(() => {
        event.target.closest('.budget-circle').style.transform = 'scale(1)';
    }, 200);
    
    alert(`You selected: ${budget}`);
}

function goToNextPage() {
    console.log('Next button clicked');
    window.location.href = 'Bill upload.html';
}

// Navigation items interaction
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            console.log('Navigation item clicked:', index);
            
            if (index === 0) {
                window.location.href = 'dashboard.html';
            } else if (index === 1) {
                window.location.href = 'transaction history.html';
            } else if (index === 2) {
                window.location.href = 'Bill upload.html';
            } else if (index === 3) {
                window.location.href = 'profile.html';
            }
        });
    });

    // Add fade-in animation on page load
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});