function loadAlerts() {
        fetch('/api/alerts')
        .then(res => res.json())
        .then(data => {

        // Alerts
        const alertContainer = document.querySelector('.alert-card');
        alertContainer.innerHTML = '<div class="alert-header"><div class="alert-icon">⚠️</div><div class="alert-title">Overspending Detected</div></div>'
        
        data.alerts.forEach(a => {
            alertContainer.innerHTML += `<div class="alert-item">${a}</div>`;
        });

        // Recommendations
        const recContainer = document.querySelector('.recommendation-card');
        recContainer.innerHTML = '<div class="recommendation-header"><div class="recommendation-icon">💡</div><div class="recommendation-title">Smart Recommendation</div></div>';
            

        data.recommendations.forEach(r => {
            recContainer.innerHTML += `<div class="recommendation-item">${r}</div>`;
        });

        // Info
        const infoItems = document.querySelectorAll('.info-item');

        infoItems[1].innerHTML = `<span class="info-label">Most expensive category:</span> ${data.top_category}`;
        infoItems[2].innerHTML = `<span class="info-label">Spending trend:</span> ${data.trend}%`;
        infoItems[3].innerHTML = `<span class="info-label">Total spending:</span> Rs.${data.total}`;
    })
    .catch(err => console.error("Error loading alerts:", err));
}

function goToProfile() {
    console.log('Next button clicked - Going to Community');
    window.location.href = 'community.html';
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

    // Add stagger animation to cards
    const cards = document.querySelectorAll('.alert-card, .recommendation-card, .info-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 300 + (index * 150));
    });

    loadAlerts();
});