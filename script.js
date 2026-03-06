document.addEventListener('DOMContentLoaded', () => {

    // ─── Consolidated Scroll Handler ────────────────────────────────────────
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById("progress-bar");

    window.addEventListener('scroll', () => {
        // Navbar scrolled class
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        // Scroll progress bar
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        if (progressBar) progressBar.style.width = scrolled + "%";
    });

    // ─── Mobile Menu Toggle ─────────────────────────────────────────────────
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close mobile menu when a nav link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // ─── Reveal Animations (IntersectionObserver) ───────────────────────────
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    const revealElements = document.querySelectorAll(
        '.expertise-card, .about-card, .process-step, .stat-card, .section-header, .premium-cert-wrapper, .hero-content'
    );

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)';
        revealObserver.observe(el);
    });

    // ─── Active Nav Link Highlighting ───────────────────────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navLinkItems = document.querySelectorAll('.nav-links a:not(.nav-btn)');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinkItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + entry.target.id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.4, rootMargin: '-80px 0px -40% 0px' });

    sections.forEach(section => sectionObserver.observe(section));

    // ─── Certificate Lightbox ───────────────────────────────────────────────
    const certFrame = document.getElementById('cert-click');
    const certImg = document.getElementById('cert-img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.close-lightbox');

    if (certFrame && lightbox && lightboxImg && certImg) {
        certFrame.addEventListener('click', () => {
            lightbox.classList.add('active');
            lightboxImg.src = certImg.src;
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeLightbox) {
        closeLightbox.addEventListener('click', () => {
            if (lightbox) lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // ─── Contact Form Submission (Premium UX) ──────────────────────────────
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;

            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Securing Connection...';

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check-circle"></i> Strategy Request Sent!';
                btn.style.background = '#2ecc71';
                btn.style.boxShadow = '0 10px 20px rgba(46, 204, 113, 0.3)';
                contactForm.reset();

                setTimeout(() => {
                    btn.disabled = false;
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.boxShadow = '';
                }, 4000);
            }, 2000);
        });
    }

    // ─── Smooth Scroll for Anchor Links ────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');

            if (href === '#') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            try {
                const target = document.querySelector(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            } catch (err) {
                console.warn("Invalid selector in smooth scroll:", href);
            }
        });
    });

});
