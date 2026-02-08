document.addEventListener('DOMContentLoaded', () => {
    // Initialize scroll reveal animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-reveal class
    document.querySelectorAll('.scroll-reveal').forEach(element => {
        observer.observe(element);
    });

    // Add page transition class to main content
    document.querySelector('main').classList.add('page-transition');

    // Initialize fade-in animations
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
});