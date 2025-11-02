// main.js

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Active Navigation Link ---
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });

    // --- 2. Light/Dark Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const sunIcon = themeToggle.querySelector('.sun');
    const moonIcon = themeToggle.querySelector('.moon');

    // Function to apply the saved theme on load
    const applyTheme = (theme) => {
        if (theme === 'light') {
            body.classList.add('light-mode');
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        } else {
            body.classList.remove('light-mode');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    };

    // Check for saved theme in localStorage
    let savedTheme = localStorage.getItem('theme');
    if (!savedTheme) {
        // If no theme saved, check user's OS preference
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        savedTheme = prefersLight ? 'light' : 'dark';
    }

    // Apply the determined theme
    applyTheme(savedTheme);

    // Add click event for the toggle button
    themeToggle.addEventListener('click', () => {
        let newTheme;
        if (body.classList.contains('light-mode')) {
            newTheme = 'dark';
        } else {
            newTheme = 'light';
        }
        
        // Apply the new theme and save it
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
});