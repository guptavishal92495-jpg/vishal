// SoleMate Premium Subscriptions & Interactivity

document.addEventListener('DOMContentLoaded', () => {
    // 0. Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        body.classList.add('light-mode');
        themeToggle.innerText = '🌙'; // Suggest dark mode
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        
        const isLight = body.classList.contains('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        
        // Update icon
        themeToggle.innerText = isLight ? '🌙' : '☀️';
        
        // Interaction feedback
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => themeToggle.style.transform = 'rotate(0deg)', 400);
    });

    // 1. Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 4%';
            navbar.style.background = 'var(--nav-bg)';
            navbar.style.borderBottom = '1px solid var(--primary-color)';
        } else {
            navbar.style.padding = '1.5rem 4%';
            navbar.style.background = 'var(--nav-bg)';
            navbar.style.borderBottom = '1px solid var(--border-color)';
        }
    });

    // 3. Simple Cart Simulation
    let cartCount = 0;
    const cartBtn = document.getElementById('cart-btn');
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('click', () => {
            cartCount++;
            cartBtn.innerText = `🛒 (${cartCount})`;
            
            // Neon pulse effect on cart button
            cartBtn.style.color = '#ccff00';
            setTimeout(() => {
                cartBtn.style.color = '#fff';
            }, 500);
            
            // Add a small toast or visual feedback
            console.log("Added to cart: " + card.querySelector('.product-name').innerText);
        });
    });

    // 4. Reveal Animations on Scroll
    const reveal = () => {
        const reveals = document.querySelectorAll('.product-card, .section-header');
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        reveals.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initialize reveal styles
    document.querySelectorAll('.product-card, .section-header').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    window.addEventListener('scroll', reveal);
    reveal(); // Run once on load
});
