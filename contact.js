
        // Custom Cursor
        const cursor = document.querySelector('.cursor');
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.pageX + 'px';
            cursor.style.top = e.pageY + 'px';
        });

        // Interactive elements hover effect
        const interactiveElements = document.querySelectorAll('a, button, .intro-card, .info-item, .support-card, .why-card, .faq-question, .social-link');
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

        const openMobileMenu = () => {
            mobileNav.classList.add('active');
            mobileOverlay.classList.add('active');
            document.body.classList.add('mobile-menu-open');
        };

        const closeMobileMenu = () => {
            mobileNav.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.classList.remove('mobile-menu-open');
        };

        mobileMenuBtn.addEventListener('click', openMobileMenu);
        mobileCloseBtn.addEventListener('click', closeMobileMenu);
        mobileOverlay.addEventListener('click', closeMobileMenu);
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // Smooth scrolling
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
        document.querySelectorAll('.intro-card, .info-item, .support-card, .why-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

        // Animate hero elements
        const titleWords = document.querySelectorAll('.title-word');
        titleWords.forEach((word, index) => {
            word.style.animationDelay = `${0.1 + index * 0.1}s`;
        });

        // Hero subtitle animation
        const heroSubtitle = document.querySelector('.hero-subtitle');
        setTimeout(() => {
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 800);

        // FAQ Toggle Function
        function toggleFAQ(element) {
            const answer = element.nextElementSibling;
            const icon = element.querySelector('i');
            
            // Close all other FAQs
            document.querySelectorAll('.faq-answer').forEach(item => {
                if (item !== answer && item.classList.contains('active')) {
                    item.classList.remove('active');
                    const otherIcon = item.previousElementSibling.querySelector('i');
                    otherIcon.style.transform = 'rotate(0deg)';
                }
            });
            
            // Toggle current FAQ
            answer.classList.toggle('active');
            icon.style.transform = answer.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
        }

        // Form Handling
        const inquiryForm = document.getElementById('inquiryForm');
        const visitForm = document.getElementById('visitForm');
        const newsletterForm = document.getElementById('newsletterForm');
        const successMessage = document.getElementById('successMessage');
        const errorMessage = document.getElementById('errorMessage');

        function showMessage(type, messageElement) {
            // Hide both messages first
            successMessage.style.display = 'none';
            errorMessage.style.display = 'none';
            
            // Show the appropriate message
            if (type === 'success') {
                successMessage.textContent = 'Thank you for your message! We\'ll respond within 24 hours.';
                successMessage.style.display = 'block';
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            } else {
                errorMessage.style.display = 'block';
            }
        }

        inquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (this.checkValidity()) {
                showMessage('success', successMessage);
                this.reset();
            } else {
                showMessage('error', errorMessage);
            }
        });

        visitForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (this.checkValidity()) {
                showMessage('success', successMessage);
                successMessage.textContent = 'Your site visit has been scheduled! We\'ll send confirmation details shortly.';
                this.reset();
            } else {
                showMessage('error', errorMessage);
            }
        });

        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (this.checkValidity()) {
                showMessage('success', successMessage);
                successMessage.textContent = 'Thank you for subscribing! Check your email for confirmation.';
                this.reset();
            } else {
                showMessage('error', errorMessage);
            }
        });

        // Set minimum date for site visit to today
        const today = new Date().toISOString().split('T')[0];
        const dateInput = visitForm.querySelector('input[type="date"]');
        if (dateInput) {
            dateInput.min = today;
        }

        // Parallax effect
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxLayer = document.querySelector('.parallax-layer');
            if (parallaxLayer) {
                parallaxLayer.style.transform = `translateY(${scrolled * 0.05}px)`;
            }
        });

        // WhatsApp chat simulation
        document.querySelector('.chat-button').addEventListener('click', function(e) {
            if (!this.getAttribute('href').includes('wa.me')) {
                e.preventDefault();
                alert("Welcome to Link's WhatsApp support! In a real implementation, this would open WhatsApp chat with our support team. We're here to answer your questions about solar-powered living.");
            }
        });

        // Keyboard accessibility for mobile menu
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    