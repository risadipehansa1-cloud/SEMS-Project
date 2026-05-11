function goBack() {
    console.log('Going back to alerts...');
    window.location.href = 'alert.html';
}

function likePost(postId) {
    const likesElement = document.getElementById(`likes-${postId}`);
    const currentLikes = parseInt(likesElement.textContent);
    likesElement.textContent = currentLikes + 1;
    
    // Add animation
    likesElement.style.transform = 'scale(1.3)';
    likesElement.style.color = '#667eea';
    setTimeout(() => {
        likesElement.style.transform = 'scale(1)';
        likesElement.style.color = '';
    }, 300);
}

function commentPost(postId) {
    alert(`Comment feature coming soon for post ${postId}!`);
}

function createPost() {
    let username = prompt("Enter your name:");
            let message = prompt("Share your saving tip;");
            if(username && message){
                let container =  document.getElementById("tip-container");
                let newCard = `
                    <div class="tip-card">
                        <h3>${tip.username}</h3>
                        <p>${tip.message}</p>
                    </div>`;
                container.innerHTML = newCard + container.innerHTML;
            }
}

function goToProfile() {
    console.log('Next button clicked - Going to Profile');
    window.location.href = 'profile.html';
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

    // Stagger animation for post cards
    const cards = document.querySelectorAll('.post-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateX(0)';
        }, 400 + (index * 150));
    });
});