/* 
   Shree Ji Town - About Page Logic
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation
    const revealItems = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        
        revealItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            
            if (itemTop < triggerBottom) {
                item.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // 2. Parallax Effect for About Hero
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const aboutHero = document.querySelector('.about-hero');
        if (aboutHero) {
            aboutHero.style.backgroundPositionY = (scrolled * 0.4) + 'px';
        }
    });

    // 3. Navbar logic already handled by browser/OS but let's add a minor tweak
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.backgroundColor = 'rgba(12, 10, 9, 0.98)';
            nav.style.padding = '1rem 0';
        } else {
            nav.style.backgroundColor = 'rgba(12, 10, 9, 0.98)';
            nav.style.padding = '1.5rem 0';
        }
    });
});
