function goBack() {
    console.log('Going back...');
    // Navigate back to Dashboard
    window.location.href = 'Dashboard.html';
}

function goToCategories() {
    console.log('Next button clicked - Going to Categories');
    // Redirect to Categories page
    window.location.href = 'categories.html';
}

function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.value = '';
    searchInput.focus();
}

function filterTransactions(filter, element) {
    console.log('Filter selected:', filter);
    
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    element.classList.add('active');
    
    // Add your filter logic here
    window.location.href = "/transactions/" + filter;
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const transactions = document.querySelectorAll('.transaction-card');
    
    transactions.forEach(transaction => {
        const name = transaction.querySelector('.transaction-name').textContent.toLowerCase();
        if (name.includes(searchTerm)) {
            transaction.style.display = 'flex';
        } else {
            transaction.style.display = 'none';
        }
    });
});

// Navigation items interaction
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            console.log('Navigation item clicked:', index);
            
            // Navigate to different pages based on index
            if (index === 0) {
                // Home - go to dashboard
                window.location.href = 'Dashboard.html';
            } else if (index === 1) {
                // AI/Analytics icon - stay on transaction history
                window.location.href = 'transaction history.html';
            } else if (index === 2) {
                // Add button - go to upload receipt
                window.location.href = 'bill upload.html';
            } else if (index === 3) {
                // Profile
                window.location.href = 'profile.html';
            }
        });
    });

    // Add fade-in animation
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});