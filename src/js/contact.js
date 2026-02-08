document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };

            // Here you would typically send the form data to your server
            console.log('Form submitted:', formData);

            // For now, just show an alert
            alert('Thank you for your message. We will contact you soon!');

            // Reset the form
            contactForm.reset();
        });
    }
});