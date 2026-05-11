function goBack() {
    console.log('Going back to profile...');
    window.location.href = 'profile.html';
}

// Settings state
const settings = {
    darkMode: false,
    notifications: false,
    dataBackup: false,
    autoSync: false
};

function toggleSetting(settingName) {
    // Toggle the setting state
    settings[settingName] = !settings[settingName];
    
    // Get the toggle element
    const toggleId = settingName + 'Toggle';
    const toggleElement = document.getElementById(toggleId);
    
    // Update the toggle UI
    if (settings[settingName]) {
        toggleElement.classList.add('active');
    } else {
        toggleElement.classList.remove('active');
    }
    
    // Log the change
    console.log(`${settingName} is now: ${settings[settingName]}`);
    
    // Show feedback
    const settingLabel = settingName.replace(/([A-Z])/g, ' $1').trim();
    const status = settings[settingName] ? 'enabled' : 'disabled';
    
    // Apply dark mode if enabled
    if (settingName === 'darkMode') {
        if (settings[settingName]) {
            document.body.style.background = '#2c2c2c';
            document.querySelector('.container').style.background = 'linear-gradient(to bottom, #3c3c3c 0%, #2c2c2c 100%)';
        } else {
            document.body.style.background = '#f5f5f5';
            document.querySelector('.container').style.background = 'linear-gradient(to bottom, #f8f8ff 0%, #f0f0f8 100%)';
        }
    }
    
    setTimeout(() => {
        alert(`${settingLabel.charAt(0).toUpperCase() + settingLabel.slice(1)} ${status}`);
    }, 100);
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

    // Stagger animation for setting cards
    const cards = document.querySelectorAll('.setting-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, 300 + (index * 100));
    });
});