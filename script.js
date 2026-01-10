/* =====================================================
   PORTFOLIO SCRIPTS - Ayush Anjay
   Dark Theme Only - Simplified
   ===================================================== */

// =====================================================
// SMOOTH SCROLL
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// =====================================================
// ACTIVE NAV LINK
// =====================================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.style.color = '';
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.color = 'var(--accent-primary)';
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// =====================================================
// PARALLAX DECORATIONS
// =====================================================
const decoItems = document.querySelectorAll('.deco-item');

window.addEventListener('scroll', () => {
    if (window.innerWidth > 768) {
        const scrolled = window.pageYOffset;
        decoItems.forEach((item, index) => {
            const speed = 0.1 + (index * 0.05);
            item.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});

// =====================================================
// CONSOLE EASTER EGG
// =====================================================
console.log('%c🎨 Hey there!', 'font-size: 20px; font-weight: bold; color: #e85a4f;');
console.log('%cWelcome to Ayush\'s portfolio!', 'font-size: 14px; color: #d64545;');
console.log('%c📧 GitHub: github.com/anjay1011', 'font-size: 12px;');
