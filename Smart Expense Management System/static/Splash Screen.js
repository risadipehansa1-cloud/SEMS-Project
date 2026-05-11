document.addEventListener("DOMContentLoaded", function () {
  const getStartedBtn = document.querySelector("button");

  getStartedBtn.addEventListener("click", function () {
    // Small button click effect
    getStartedBtn.style.transform = "scale(0.95)";

    setTimeout(() => {
      getStartedBtn.style.transform = "scale(1)";
      
      // Redirect to Sign Up page
      window.location.href = "signup.html";
    }, 150);
  });
});
