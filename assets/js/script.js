// ===========================
// Mobile Menu Toggle
// ===========================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    // Close menu when a link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });
}

// ===========================
// Smooth Scrolling
// ===========================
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

// ===========================
// Newsletter Form
// ===========================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // Validation
        if (email.trim() === '') {
            alert('Por favor, insira um email válido!');
            return;
        }

        // Show success message
        const button = this.querySelector('button');
        const originalText = button.textContent;
        button.textContent = '✓ Inscrição realizada!';
        button.style.backgroundColor = '#43e97b';

        // Reset form
        this.reset();

        // Restore button after 3 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '';
        }, 3000);
    });
}

// ===========================
// Read More Link Animation
// ===========================
const readMoreLinks = document.querySelectorAll('.read-more');
readMoreLinks.forEach(link => {
    link.addEventListener('mouseenter', function () {
        this.style.paddingRight = '10px';
    });
    
    link.addEventListener('mouseleave', function () {
        this.style.paddingRight = '0';
    });
});

// ===========================
// Post Card Click Navigation
// ===========================
const postCards = document.querySelectorAll('.post-card');
postCards.forEach(card => {
    const readMoreLink = card.querySelector('.read-more');
    if (readMoreLink) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function () {
            readMoreLink.click();
        });
    }
});

// ===========================
// Scroll Animation (Fade In On Scroll)
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all post cards
const postsToObserve = document.querySelectorAll('.post-card, .category-card');
postsToObserve.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// ===========================
// Header Scroll Effect
// ===========================
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ===========================
// CTA Button Click
// ===========================
const ctaBtn = document.querySelector('.cta-btn');
if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
        const postsSection = document.querySelector('#posts');
        if (postsSection) {
            postsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ===========================
// Category Card Interaction
// ===========================
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// ===========================
// Console Welcome Message
// ===========================
console.log('%c👋 Bem-vindo ao Digital Blog!', 'font-size: 20px; color: #00d4ff; font-weight: bold;');
console.log('%cO seu portal de tecnologia 🚀', 'font-size: 14px; color: #666;');
console.log('%cVisit: https://digitalblog.com.br', 'font-size: 12px; color: #999;');
