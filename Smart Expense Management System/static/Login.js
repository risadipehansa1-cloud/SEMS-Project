function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please fill in all fields");
    return;
  }

  // In a real app, you would verify credentials with a server
  console.log('Login attempt:', { email, password });

  alert("Login successful! Welcome back!");
  
  // Redirect to Dashboard
  setTimeout(() => {
    window.location.href = "Dashboard.html";
  }, 100);
}

function forgotPassword(event) {
  event.preventDefault();
  alert("Password reset link will be sent to your email!");
}

// Add fade-in animation on page load
document.addEventListener('DOMContentLoaded', function() {
  const card = document.querySelector('.login-card');
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  
  setTimeout(() => {
    card.style.transition = 'all 0.6s ease';
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  }, 100);
});