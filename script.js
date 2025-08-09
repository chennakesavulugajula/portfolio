// Initialize EmailJS (replace with your EmailJS public key)
emailjs.init('bcBH1qINpWIO9O60K');

// Smooth scrolling for navbar links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});

// Theme toggle button
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');

    // Change icon based on theme
    if (document.body.classList.contains('dark-theme')) {
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
});

// Mobile menu toggle (optional)
const menuToggle = document.querySelector('.menu-toggle');
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.toggle('active');
    });
}

// Contact form submission via EmailJS
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const submitButton = this.querySelector('button[type="submit"]');
    const messageDiv = document.getElementById('form-message');

    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    messageDiv.textContent = '';           // Clear previous messages
    messageDiv.style.color = '';           // Reset color

    emailjs.sendForm('service_z52lw2c', 'template_6zdeuf8', this)
        .then(() => {
            messageDiv.style.color = 'green';
            messageDiv.textContent = 'Email sent successfully!';
            this.reset();
            submitButton.disabled = false;
            submitButton.textContent = 'Send Email';
        })
        .catch(error => {
            messageDiv.style.color = 'red';
            messageDiv.textContent = 'Failed to send email. Please try again later.';
            console.error('EmailJS error:', error);
            submitButton.disabled = false;
            submitButton.textContent = 'Send Email';
        });
});
