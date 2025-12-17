// Custom Cursor
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.pageX + 'px';
    cursor.style.top = e.pageY + 'px';
});

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll('a, button, .value-card, .feature-card, .condo-card, .couple-feature, .benefit-card, .trust-item, .blog-card, .social-link');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
});

// Mobile Navigation
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const mobileCloseBtn = document.getElementById('mobileCloseBtn');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileNavLinks = document.querySelectorAll('.mobile-nav .nav-link, .mobile-nav .cta-button');

// Open mobile menu
mobileMenuBtn.addEventListener('click', () => {
    mobileNav.classList.add('active');
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close mobile menu
const closeMobileMenu = () => {
    mobileNav.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
};

mobileCloseBtn.addEventListener('click', closeMobileMenu);
mobileOverlay.addEventListener('click', closeMobileMenu);

// Close mobile menu when clicking on links
mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});


// Smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Back to Top Button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        header.style.padding = '10px 0';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.padding = '15px 0';
        header.style.boxShadow = 'none';
    }
});

// Animate elements on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.value-card, .feature-card, .condo-card, .couple-feature, .step, .benefit-card, .trust-item, .blog-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Newsletter form submission
const subscribeForm = document.getElementById('subscribe-form');
subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = subscribeForm.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    if (email) {
        // Create particles effect on successful submission
        createParticles();
        
        // Show success message
        const submitButton = subscribeForm.querySelector('.cta-button');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Subscribed!';
        submitButton.style.background = 'linear-gradient(45deg, var(--accent-yellow), var(--accent-pink))';
        
        // Reset form and button
        setTimeout(() => {
            subscribeForm.reset();
            submitButton.textContent = originalText;
            submitButton.style.background = 'linear-gradient(45deg, var(--accent-teal), var(--accent-purple))';
        }, 2000);
        
        // In a real app, you would send the email to your server here
        console.log('Subscribed email:', email);
    }
});

// Create particles effect
function createParticles() {
    const particleContainer = document.getElementById('particles');
    const colors = ['#00e6c3', '#ff7eb3', '#ffd166', '#9d7cff'];
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 10 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = color;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.opacity = '0';
        
        particleContainer.appendChild(particle);
        
        // Animate particle
        setTimeout(() => {
            particle.style.transition = 'all 1s ease';
            particle.style.opacity = '0.8';
            particle.style.transform = `translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0)`;
            
            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }, i * 30);
    }
}

// Animate hero title words
const titleWords = document.querySelectorAll('.title-word');
titleWords.forEach((word, index) => {
    word.style.animationDelay = `${0.1 + index * 0.1}s`;
});

// Parallax effect for background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxLayer = document.querySelector('.parallax-layer');
    if (parallaxLayer) {
        parallaxLayer.style.transform = `translateY(${scrolled * 0.05}px)`;
    }
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.5s ease';
    
    img.addEventListener('load', () => {
        img.style.opacity = '1';
    });
    
    // Fallback in case load event doesn't fire
    setTimeout(() => {
        img.style.opacity = '1';
    }, 1000);
});

// Initialize particles container on load
window.addEventListener('load', () => {
    const particleContainer = document.getElementById('particles');
    if (particleContainer) {
        particleContainer.innerHTML = '';
    }
    
    // Animate hero content
    const heroSubtitle = document.querySelector('.hero-subtitle');
    setTimeout(() => {
        heroSubtitle.style.opacity = '1';
        heroSubtitle.style.transform = 'translateY(0)';
    }, 800);
});

// Keyboard accessibility for mobile menu
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
        closeMobileMenu();
    }
});

// Prevent body scroll when mobile menu is open (touch devices)
let touchStartY = 0;
document.addEventListener('touchstart', (e) => {
    if (mobileNav.classList.contains('active')) {
        touchStartY = e.touches[0].clientY;
    }
}, { passive: true });

document.addEventListener('touchmove', (e) => {
    if (mobileNav.classList.contains('active')) {
        e.preventDefault();
    }
}, { passive: false });