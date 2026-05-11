function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        console.log('File selected:', file.name);
        alert(`File selected: ${file.name}`);
    }
}

function chooseFromGallery() {
    document.getElementById('fileInput').click();
}

function takePhoto() {
    console.log('Opening camera...');
    const fileInput = document.getElementById('fileInput');
    fileInput.setAttribute('capture', 'camera');
    fileInput.click();
}

function goToBillDetails() {
    console.log('Next button clicked - Going to Bill Details');
    // Redirect to Bill Details page
    window.location.href = 'bill details.html';
}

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
                // AI/Analytics icon - go to transaction history
                window.location.href = 'transaction-history.html';
            } else if (index === 2) {
                // Add button - stay on upload page
                window.location.href = 'upload-receipt.html';
            } else if (index === 3) {
                // Profile
                window.location.href = 'profile.html';
            }
        });
    });

    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});