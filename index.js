/* ============================================
   TUTOR BAZAAR - ENHANCED JAVASCRIPT
   All Interactive Features & Functionality
   ============================================ */

// Helper Functions
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

// ============================================
// MOBILE MENU FUNCTIONALITY
// ============================================
function setupHamburgers() {
    $$('.mobile-menu').forEach(btn => {
        btn.addEventListener('click', () => {
            const nav = $('nav ul');
            if (!nav) return;

            nav.classList.toggle('open');
            btn.classList.toggle('active');

            const expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', String(!expanded));
        });
    });
}

// Close menu when clicking on a link
document.addEventListener('click', (e) => {
    if (e.target.matches('.nav-links a') && !e.target.closest('.dropdown-menu')) {
        $$('nav ul').forEach(nav => nav.classList.remove('open'));
        $$('.mobile-menu').forEach(h => {
            h.classList.remove('active');
            h.setAttribute('aria-expanded', 'false');
        });
    }
});

// ============================================
// DROPDOWN MENU FUNCTIONALITY
// ============================================
function setupDropdownMenu() {
    const dropdownToggles = $$('.dropdown-toggle');
    
    dropdownToggles.forEach(toggle => {
        const dropdown = toggle.closest('.nav-dropdown');
        const menu = dropdown?.querySelector('.dropdown-menu');
        
        if (!dropdown || !menu) return;

        // Toggle dropdown on click (for mobile)
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const isActive = dropdown.classList.contains('active');
            
            // Close all other dropdowns
            $$('.nav-dropdown').forEach(d => {
                if (d !== dropdown) {
                    d.classList.remove('active');
                }
            });
            
            // Toggle current dropdown
            dropdown.classList.toggle('active');
            
            const expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!expanded));
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Prevent dropdown from closing when clicking inside it
        menu.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });

    // Close dropdowns on window resize (if switching to desktop)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const isMobile = window.innerWidth <= 768;
            if (!isMobile) {
                $$('.nav-dropdown').forEach(d => {
                    d.classList.remove('active');
                });
            }
        }, 250);
    });
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function setupNavbarScroll() {
    const navbar = $('#navbar');
    if (!navbar) return;

    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offset = 90; // Navbar height
        const sectionTop = section.offsetTop - offset;
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

// Handle all anchor links
$$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;
        
        const targetId = href.substring(1);
        const target = document.getElementById(targetId);
        
        if (target) {
            e.preventDefault();
            scrollToSection(targetId);
        }
    });
});

// ============================================
// TESTIMONIALS CAROUSEL
// ============================================
function setupTestimonialsCarousel() {
    const carousel = $('#testimonialsCarousel');
    const prevBtn = $('#testimonialPrev');
    const nextBtn = $('#testimonialNext');
    const dotsContainer = $('#testimonialDots');
    
    if (!carousel) return;

    const testimonials = $$('.testimonial');
    let currentIndex = 0;
    const totalTestimonials = testimonials.length;

    // Create dots
    if (dotsContainer && totalTestimonials > 1) {
        for (let i = 0; i < totalTestimonials; i++) {
            const dot = document.createElement('div');
            dot.className = 'carousel-dot';
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateCarousel() {
        if (carousel) {
            // Calculate how many testimonials to show per view (3 on desktop, 2 on tablet, 1 on mobile)
            const testimonialsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
            const testimonialWidth = 100 / testimonialsPerView;
            const translateX = (currentIndex * testimonialWidth);
            carousel.style.transform = `translateX(-${translateX}%)`;
            carousel.style.transition = 'transform 0.5s ease';
        }
        
        // Update dots
        $$('.carousel-dot').forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // Function to update testimonial widths based on screen size
    function updateTestimonialWidths() {
        const testimonialsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
        const gap = 24;
        const gapTotal = gap * (testimonialsPerView - 1);
        const widthPercent = (100 - (gapTotal / carousel.offsetWidth * 100)) / testimonialsPerView;
        
        testimonials.forEach((testimonial) => {
            if (window.innerWidth >= 1024) {
                testimonial.style.minWidth = `calc(33.333% - ${gap * 2 / 3}px)`;
                testimonial.style.width = `calc(33.333% - ${gap * 2 / 3}px)`;
            } else if (window.innerWidth >= 768) {
                testimonial.style.minWidth = `calc(50% - ${gap / 2}px)`;
                testimonial.style.width = `calc(50% - ${gap / 2}px)`;
            } else {
                testimonial.style.minWidth = `calc(100% - ${gap}px)`;
                testimonial.style.width = `calc(100% - ${gap}px)`;
            }
        });
    }

    // Initialize carousel position
    let resizeTimer;
    if (totalTestimonials > 0) {
        updateTestimonialWidths();
        updateCarousel();
        
        // Ensure first testimonial is visible
        setTimeout(() => {
            carousel.style.opacity = '1';
        }, 100);
    } else {
        console.warn('No testimonials found');
    }

    // Update widths on resize
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            updateTestimonialWidths();
            const testimonialsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
            const maxIndex = Math.max(0, totalTestimonials - testimonialsPerView);
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            updateCarousel();
        }, 250);
    });

    function goToSlide(index) {
        const testimonialsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
        const maxIndex = Math.max(0, totalTestimonials - testimonialsPerView);
        currentIndex = Math.min(index, maxIndex);
        if (currentIndex < 0) currentIndex = 0;
        updateCarousel();
    }

    function nextSlide() {
        const testimonialsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
        const maxIndex = Math.max(0, totalTestimonials - testimonialsPerView);
        currentIndex++;
        if (currentIndex > maxIndex) currentIndex = 0;
        updateCarousel();
    }

    function prevSlide() {
        const testimonialsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
        const maxIndex = Math.max(0, totalTestimonials - testimonialsPerView);
        currentIndex--;
        if (currentIndex < 0) currentIndex = maxIndex;
        updateCarousel();
    }


    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Auto-play carousel (optional)
    let autoPlayInterval;
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }

    // Start auto-play
    if (totalTestimonials > 1) {
        startAutoPlay();
        
        // Pause on hover
        const carouselWrapper = carousel.closest('.testimonials-carousel-wrapper');
        if (carouselWrapper) {
            carouselWrapper.addEventListener('mouseenter', stopAutoPlay);
            carouselWrapper.addEventListener('mouseleave', startAutoPlay);
        }
    }

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            prevSlide();
        }
    }
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
function setupScrollToTop() {
    const scrollBtn = $('#scrollToTop');
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// ANIMATE STATS ON SCROLL
// ============================================
function animateStats() {
    const stats = $$('.stat h3');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetValue = parseInt(target.getAttribute('data-target'));
                const duration = 2000;
                const increment = targetValue / (duration / 16);
                let current = 0;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= targetValue) {
                        target.textContent = targetValue + '+';
                        clearInterval(timer);
                    } else {
                        target.textContent = Math.floor(current) + '+';
                    }
                }, 16);

                observer.unobserve(target);
            }
        });
    }, observerOptions);

    stats.forEach(stat => {
        if (stat.getAttribute('data-target')) {
            stat.textContent = '0+';
            observer.observe(stat);
        }
    });
}

// ============================================
// SEARCH FORM HANDLER
// ============================================
function handleSearch(event) {
    event.preventDefault();
    
    const subject = $('#searchSubject')?.value || '';
    const location = $('#searchLocation')?.value || '';
    const mode = $('#searchMode')?.value || 'any';

    if (!subject && !location) {
        alert('Please enter at least a subject or location to search.');
        return;
    }

    // Scroll to contact section
    scrollToSection('contact');
    
    // You can add actual search functionality here
    console.log('Search:', { subject, location, mode });
    
    // Show message to user
    setTimeout(() => {
        alert(`Thank you for your search! We'll help you find tutors for "${subject}" in "${location}" (${mode} mode). Please contact us for more details.`);
    }, 500);
}

// ============================================
// FADE IN ANIMATIONS ON SCROLL
// ============================================
function setupFadeInAnimations() {
    const elements = $$('.feature-card, .subject-card, .testimonial');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// UPDATE COPYRIGHT YEAR
// ============================================
function updateYear() {
    const year = new Date().getFullYear();
    $$('#year, #year2, #year3, #year4').forEach(el => {
        if (el) el.textContent = year;
    });
}

// ============================================
// INITIALIZE EVERYTHING
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    setupHamburgers();
    setupNavbarScroll();
    setupDropdownMenu();
    setupTestimonialsCarousel();
    setupScrollToTop();
    animateStats();
    setupFadeInAnimations();
    updateYear();

    // Make scrollToSection available globally
    window.scrollToSection = scrollToSection;
    window.handleSearch = handleSearch;

    console.log('✅ Tutor Bazaar website initialized successfully!');
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
const optimizedScrollHandler = debounce(() => {
    // Any scroll-based operations can go here
}, 10);

window.addEventListener('scroll', optimizedScrollHandler, { passive: true });
