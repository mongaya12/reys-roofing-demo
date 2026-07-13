/**
 * Rey's Roofing & Contractors LLC
 * Main JavaScript - Scroll effects and interactions
 */

(function () {
    'use strict';

    const navbar = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('#mainNav .nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Navbar scroll effect: transparent -> solid
    function handleNavScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // Active nav link highlight based on scroll position
    function highlightNavLink() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(function (section) {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Scroll-triggered fade-in animations
    function handleScrollAnimations() {
        const elements = document.querySelectorAll('.service-card, .stat-item, .gallery-item, .about-content, .about-image-wrapper');

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(function (el) {
            observer.observe(el);
        });
    }

    // Close mobile nav on link click
    function setupMobileNavClose() {
        const navbarCollapse = document.getElementById('navbarNav');
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false });

        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.innerWidth < 992) {
                    bsCollapse.hide();
                }
            });
        });
    }

    // Form submission handler (placeholder)
    function setupForms() {
        var forms = document.querySelectorAll('#contactForm, #heroForm');

        forms.forEach(function (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();

                var btn = form.querySelector('button[type="submit"]');
                var originalText = btn.innerHTML;

                btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
                btn.disabled = true;

                setTimeout(function () {
                    btn.innerHTML = '<i class="fas fa-check me-2"></i>Sent Successfully!';
                    btn.classList.remove('btn-gradient');
                    btn.classList.add('btn-success');

                    setTimeout(function () {
                        form.reset();
                        btn.innerHTML = originalText;
                        btn.disabled = false;
                        btn.classList.remove('btn-success');
                        btn.classList.add('btn-gradient');
                    }, 3000);
                }, 1500);
            });
        });
    }

    // Scroll to top button
    function setupScrollTop() {
        var btn = document.getElementById('scrollTopBtn');
        if (!btn) return;

        window.addEventListener('scroll', function () {
            if (window.scrollY > 500) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });

        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    // Initialize
    window.addEventListener('scroll', function () {
        handleNavScroll();
        highlightNavLink();
    });


    document.addEventListener('DOMContentLoaded', function () {
        handleNavScroll();
        handleScrollAnimations();
        setupMobileNavClose();
        setupForms();
        setupScrollTop();

        // Initialize Fancybox
        if (typeof Fancybox !== 'undefined') {
            Fancybox.bind('[data-fancybox="portfolio"]', {
                animated: true,
                showClass: 'fancybox-zoomIn',
                hideClass: 'fancybox-zoomOut',
                Toolbar: {
                    display: {
                        left: ['infobar'],
                        middle: [],
                        right: ['close']
                    }
                },
                Images: {
                    zoom: true
                }
            });
        }
    });
})();
