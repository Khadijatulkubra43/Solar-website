
        // JavaScript from previous implementation
        const cursor = document.querySelector('.cursor');
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.pageX + 'px';
            cursor.style.top = e.pageY + 'px';
        });

        const interactiveElements = document.querySelectorAll('a, button, .feature-card, .commitment-card, .couple-feature, .different-card, .trust-item, .community-card, .social-link');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
            });
        });

        // Mobile Navigation
        // const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        // const mobileNav = document.getElementById('mobileNav');
        // const mobileCloseBtn = document.getElementById('mobileCloseBtn');
        // const mobileOverlay = document.getElementById('mobileOverlay');
        // const mobileNavLinks = document.querySelectorAll('.mobile-nav .nav-link, .mobile-nav .cta-button');

        // const openMobileMenu = () => {
        //     mobileNav.classList.add('active');
        //     mobileOverlay.classList.add('active');
        //     document.body.style.overflow = 'hidden';
        // };

        // const closeMobileMenu = () => {
        //     mobileNav.classList.remove('active');
        //     mobileOverlay.classList.remove('active');
        //     document.body.style.overflow = '';
        // };

        // mobileMenuBtn.addEventListener('click', openMobileMenu);
        // mobileCloseBtn.addEventListener('click', closeMobileMenu);
        // mobileOverlay.addEventListener('click', closeMobileMenu);
        // mobileNavLinks.forEach(link => {
        //     link.addEventListener('click', closeMobileMenu);
        // });

        // CUSTOM CURSOR - SIMPLE IMPLEMENTATION
        document.addEventListener('DOMContentLoaded', function() {
            const cursor = document.querySelector('.cursor');
            
            if (cursor) {
                // Move cursor with mouse
                document.addEventListener('mousemove', (e) => {
                    cursor.style.left = e.clientX + 'px';
                    cursor.style.top = e.clientY + 'px';
                });

                // Add hover effect to interactive elements
                const interactiveElements = document.querySelectorAll(
                    'a, button, .modern-card, .category-item, .nav-link, .cta-button, ' +
                    '.nav-arrow, .form-input, .social-link-modern, .mobile-menu-btn, ' +
                    '.mobile-close-btn, .card-action, .trending-item'
                );
                
                interactiveElements.forEach(el => {
                    el.addEventListener('mouseenter', () => {
                        cursor.classList.add('hover');
                    });
                    
                    el.addEventListener('mouseleave', () => {
                        cursor.classList.remove('hover');
                    });
                });

                // Hide cursor when leaving window
                document.addEventListener('mouseleave', () => {
                    cursor.style.opacity = '0';
                });

                // Show cursor when entering window
                document.addEventListener('mouseenter', () => {
                    cursor.style.opacity = '1';
                });

                // Initialize cursor position
                cursor.style.left = '50%';
                cursor.style.top = '50%';
                cursor.style.opacity = '1';
            }
        });

        // MOBILE NAVIGATION
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileNav = document.getElementById('mobileNav');
        const mobileCloseBtn = document.getElementById('mobileCloseBtn');
        const mobileOverlay = document.getElementById('mobileOverlay');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav .nav-link, .mobile-nav .cta-button');

        const openMobileMenu = () => {
            mobileNav.classList.add('active');
            mobileOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeMobileMenu = () => {
            mobileNav.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
        if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileMenu);
        if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);
        
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // HEADER SCROLL EFFECT
        const header = document.getElementById('header');
        if (header) {
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }

        // BACK TO TOP
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            });
        }

        // ANIMATE STATS COUNTER
        function animateStats() {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current);
                }, 30);
            });
        }

        // SMOOTH SCROLLING
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // NEWSLETTER FORM
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = this.querySelector('#newsletterEmail').value;
                if (email) {
                    const button = this.querySelector('.cta-button');
                    const originalText = button.innerHTML;
                    button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
                    button.style.background = 'linear-gradient(45deg, #ffd166, #ff7eb3)';
                    
                    setTimeout(() => {
                        button.innerHTML = originalText;
                        button.style.background = 'linear-gradient(45deg, #00e6c3, #9d7cff)';
                        this.reset();
                    }, 2000);
                }
            });
        }

        // INITIALIZE EVERYTHING
        document.addEventListener('DOMContentLoaded', function() {
            animateStats();
            
            // Typing effect for hero subtitle
            const heroSubtitle = document.querySelector('.hero-subtitle');
            if (heroSubtitle) {
                const text = heroSubtitle.textContent;
                heroSubtitle.textContent = '';
                let i = 0;
                const typeWriter = () => {
                    if (i < text.length) {
                        heroSubtitle.textContent += text.charAt(i);
                        i++;
                        setTimeout(typeWriter, 30);
                    }
                };
                setTimeout(typeWriter, 1000);
            }
        });
    