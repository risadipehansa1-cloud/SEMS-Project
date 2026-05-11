function selectCategory(category) {
    console.log('Selected category:', category);
    
    // Add animation effect
    const card = event.target.closest('.category-card');
    card.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        card.style.transform = 'scale(1)';
    }, 150);
    
    // Add your navigation logic here
    setTimeout(() => {
        alert(`You selected: ${category}`);
    }, 200);
}

function goToSummary() {
    console.log('Next button clicked - Going to Monthly Summary');
    // Redirect to Monthly Summary page
    window.location.href = '/summary';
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

    // Stagger animation for category cards
    const cards = document.querySelectorAll('.category-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 300 + (index * 50));
    });
});