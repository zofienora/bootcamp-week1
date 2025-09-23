// Add smooth scroll behavior for navigation
document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            navbar.style.backgroundColor = 'rgba(9, 9, 11, 0.8)';
            return;
        }
        
        if (currentScroll > lastScroll) {
            // Scrolling down
            navbar.style.backgroundColor = 'rgba(9, 9, 11, 0.95)';
        } else {
            // Scrolling up
            navbar.style.backgroundColor = 'rgba(9, 9, 11, 0.8)';
        }
        
        lastScroll = currentScroll;
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add click handler for CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            // Smooth scroll to registration section or open registration modal
            const registerBtn = document.querySelector('.register-btn');
            if (registerBtn) {
                registerBtn.click();
            }
        });
    }
});
