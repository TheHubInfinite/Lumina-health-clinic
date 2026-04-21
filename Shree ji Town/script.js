/* 
   Shree Ji Town - Luxury Indian Restaurant 
   Refined Interactions Script
*/

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const nav = document.getElementById('main-nav');
    const heroText = document.getElementById('hero-text');
    const bookingCard = document.getElementById('booking-card');
    const navLinks = document.querySelectorAll('#nav-menu a');
    
    // 1. Initial Animations
    setTimeout(() => {
        if (heroText) heroText.classList.add('fade-in');
    }, 400);

    // 2. Sticky Navbar on Scroll
    const handleScroll = () => {
        if (window.scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger once on load in case page is already scrolled
    handleScroll();

    // 3. Navigation Active State Handling
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // If it's just a placeholder link
            if (link.getAttribute('href') === '#') {
                e.preventDefault();
            }
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // 4. Parallax Effect for Hero Background (Subtle)
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroBg = document.querySelector('.hero-bg img');
        if (heroBg) {
            heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.15}px)`;
        }
    });

    // 5. Mobile Menu Suggestion
    // Since images are a common source of "errors", let's verify ellos locally
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', () => {
            console.warn(`Image failed to load: ${img.src}`);
            // Fallback to a colored block if image fails
            img.style.display = 'none';
            img.parentElement.style.backgroundColor = '#1c1917';
        });
    });
});
