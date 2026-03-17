// === Custom Cursor Initialization ===
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
const links = document.querySelectorAll('a, button, .skill-item, .project-card-premium, .social-icon');

// Only run custom cursor on non-touch devices
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener('mousemove', (e) => {
        // Move small cursor instantly
        cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
        
        // Move follower with slight delay
        requestAnimationFrame(() => {
            follower.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
        });
    });

    // Add hover effect for interactive elements
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            follower.classList.add('hover-active');
            cursor.style.display = 'none';
        });
        link.addEventListener('mouseleave', () => {
            follower.classList.remove('hover-active');
            cursor.style.display = 'block';
        });
    });
} else {
    // Hide custom cursor on mobile/touch
    if (cursor) cursor.style.display = 'none';
    if (follower) follower.style.display = 'none';
}

// === Typewriter Effect ===
const typeTarget = document.querySelector('.typewriter');
if (typeTarget) {
    const typewriter = new Typewriter(typeTarget, {
        loop: true,
        delay: 75,
        deleteSpeed: 50
    });

    typewriter
        .typeString('Veb Dasturchiman')
        .pauseFor(2000)
        .deleteAll()
        .typeString('UI/UX Dizaynerman')
        .pauseFor(2000)
        .deleteAll()
        .typeString('Kreator Man')
        .pauseFor(2000)
        .start();
}

// === ScrollReveal Animations ===
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 1000,
    delay: 200,
    easing: 'cubic-bezier(0.5, 0, 0, 1)',
});

// Hero Section
sr.reveal('.hero-subtitle', { delay: 200, origin: 'top', distance: '30px' });
sr.reveal('.hero-title', { delay: 400 });
sr.reveal('.hero-desc', { delay: 600 });
sr.reveal('.hero-buttons', { delay: 800 });
sr.reveal('.social-icons', { delay: 1000, origin: 'left', interval: 100 });
sr.reveal('.hero-visual', { delay: 800, origin: 'right', distance: '100px' });

// Generic Sections
sr.reveal('.section-subtitle', { delay: 200 });
sr.reveal('.section-title', { delay: 300 });

// About
sr.reveal('.about-text p', { delay: 300, interval: 100 });
sr.reveal('.stat-box', { delay: 500, interval: 150 });
sr.reveal('.skill-item', { delay: 400, interval: 100 });

// Projects
sr.reveal('.project-card-premium', { delay: 300, interval: 200, viewFactor: 0.2 });

// Contact
sr.reveal('.contact-info', { delay: 300, origin: 'left' });
sr.reveal('.contact-form-container', { delay: 400, origin: 'right' });

// === Numbers Counter Animation ===
const counters = document.querySelectorAll('.counter');
const speed = 200; // The lower the slower

const observeCounters = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            
            const updateCount = () => {
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target + '+';
                }
            };

            updateCount();
            observer.unobserve(counter); // Run only once
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    observeCounters.observe(counter);
});

// === Navbar Effect on Scroll ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// === Mobile Menu ===
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars-staggered');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars-staggered');
        }
    });
}

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars-staggered');
        }
    });
});

// Active Link highlighting on scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
});

// === Parallax Effect for Background Orbs ===
document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const moveX = (x * speed);
        const moveY = (y * speed);
        // Combine existing animation transforms with mouse movement
        orb.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    });
});

// Form Submission animation (visual only, prevent default)
const form = document.getElementById('premium-contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.submit-btn');
        const btnText = btn.querySelector('.btn-text');
        const btnIcon = btn.querySelector('.btn-icon');
        
        const originalText = btnText.innerText;
        
        btnText.innerText = 'Yuborilmoqda...';
        btnIcon.className = 'fas fa-spinner fa-spin btn-icon';
        btn.style.pointerEvents = 'none';
        
        setTimeout(() => {
            btnText.innerText = 'Muvaffaqiyatli!';
            btnIcon.className = 'fas fa-check btn-icon';
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            form.reset();
            
            setTimeout(() => {
                btnText.innerText = originalText;
                btnIcon.className = 'fas fa-paper-plane btn-icon';
                btn.style.background = ''; // Reverts to CSS default
                btn.style.pointerEvents = 'all';
            }, 3000);
            
        }, 2000);
    });
}
