document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile nav when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Intersection Observer for Scroll Animations
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 4. Parallax Effect for Hero Image
    const heroImageWrap = document.querySelector('.parallax-wrap');
    const heroTarget = document.querySelector('.parallax-target');

    if (heroImageWrap && heroTarget) {
        heroImageWrap.addEventListener('mousemove', (e) => {
            // Only apply parallax on desktop
            if (window.innerWidth > 992) {
                const rect = heroImageWrap.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Calculate movement amount
                const xMove = (x / rect.width - 0.5) * 30;
                const yMove = (y / rect.height - 0.5) * 30;

                heroTarget.style.transform = `scale(1.05) translate(${xMove}px, ${yMove}px)`;
            }
        });

        heroImageWrap.addEventListener('mouseleave', () => {
            heroTarget.style.transform = `scale(1) translate(0px, 0px)`;
        });
    }

    // 5. Contact Form Handler mock (Ready for n8n webhook)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.querySelector('.submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Visual feedback: button state
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            // TODO: Add n8n webhook URL here later
            const WEBHOOK_URL = '';

            try {
                // Mock delay
                await new Promise(resolve => setTimeout(resolve, 1500));

                /* Real integration snippet:
                const response = await fetch(WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                if (!response.ok) throw new Error('Network error');
                */

                // Success State
                formStatus.classList.remove('error');
                formStatus.classList.add('success');
                formStatus.style.color = ''; // Use CSS instead
                formStatus.innerText = 'Thank you! Your request has been sent successfully.';
                contactForm.reset();
            } catch (error) {
                // Error State
                formStatus.classList.remove('success');
                formStatus.classList.add('error');
                formStatus.style.color = '#f87171'; // Error red
                formStatus.innerText = 'Oops! Something went wrong. Please try again.';
            } finally {
                // Reset button
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;

                // Clear message after 5 seconds
                setTimeout(() => {
                    formStatus.innerText = '';
                    formStatus.classList.remove('success', 'error');
                }, 5000);
            }
        });
    }
});
document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(this);

    fetch("https://rayendev.app.n8n.cloud/webhook/customer-ai", {
        method: "POST",
        body: formData
    })
        .then(response => response.json())
        .then(data => {
            alert("Message sent successfully!");
        })
        .catch(error => {
            alert("Error sending message.");
        });
});