// Initialization
window.onload = function() {
    const welcome = document.getElementById("welcome-message");
    const name = "Devansh";
    welcome.textContent = `Hello, I'm ${name}. Welcome to my space!`;
};

// Form submission feedback
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Thank you! Your feedback has been received.");
    this.reset();
});