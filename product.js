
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

        mobileMenuBtn.addEventListener('click', openMobileMenu);
        mobileCloseBtn.addEventListener('click', closeMobileMenu);
        mobileOverlay.addEventListener('click', closeMobileMenu);
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // FAQ Toggle Functionality
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const answer = question.nextElementSibling;
                const icon = question.querySelector('i');
                
                // Toggle current answer
                answer.classList.toggle('active');
                icon.classList.toggle('fa-chevron-down');
                icon.classList.toggle('fa-chevron-up');
                
                // Close other answers
                document.querySelectorAll('.faq-answer').forEach(otherAnswer => {
                    if (otherAnswer !== answer) {
                        otherAnswer.classList.remove('active');
                        otherAnswer.previousElementSibling.querySelector('i').classList.remove('fa-chevron-up');
                        otherAnswer.previousElementSibling.querySelector('i').classList.add('fa-chevron-down');
                    }
                });
            });
        });

        // Smooth Scrolling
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

        // Header Scroll Effect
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

        // Contact Form Submission
        const contactForm = document.querySelector('#contact-form form');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const submitButton = this.querySelector('button[type="submit"]');
                const originalText = submitButton.innerHTML;
                
                // Show loading state
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitButton.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    submitButton.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                    submitButton.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
                    
                    setTimeout(() => {
                        submitButton.innerHTML = originalText;
                        submitButton.disabled = false;
                        submitButton.style.background = '';
                        this.reset();
                    }, 2000);
                }, 1500);
            });
        }

        // Mobile Menu
        // const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        // const navLinks = document.querySelector('.nav-links');
        
        // if (mobileMenuBtn) {
        //     mobileMenuBtn.addEventListener('click', () => {
        //         navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        //     });
            
        //     // Close mobile menu on window resize
        //     window.addEventListener('resize', () => {
        //         if (window.innerWidth > 992) {
        //             navLinks.style.display = 'flex';
        //         } else {
        //             navLinks.style.display = 'none';
        //         }
        //     });
        // }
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
