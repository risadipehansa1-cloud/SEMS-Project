function goBack() {
    console.log('Going back...');
    window.location.href = 'community.html';
}

function openSettings() {
    console.log('Opening settings...');
    window.location.href = 'setting.html';
}

function editProfile() {
    console.log('Edit profile...');
    alert('Edit your profile information');
}

function navigate(section) {
    console.log('Navigate to:', section);
    
    if (section === 'downloads') {
        alert('Downloads section - View and manage your downloaded reports and data');
    } else {
        alert(`Navigate to ${section}`);
    }
}

function logout() {
    const confirm = window.confirm('Are you sure you want to logout?');
    if (confirm) {
        alert('Logging out...');
        // Add logout logic here
        // window.location.href = 'login.html';
    }
}

// Add fade-in animation on page load
document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);

    // Stagger animation for menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 300 + (index * 50));
    });
});