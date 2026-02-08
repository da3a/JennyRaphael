document.addEventListener('DOMContentLoaded', () => {
    const roomGallery = document.querySelector('.room-gallery');

    // Function to load treatment room images
    const loadRoomImages = async () => {
        // This will be populated with actual image paths
        const roomImages = [
            { src: 'images/rooms/room1.jpg', alt: 'Treatment Room' },
            // Add more room images here
        ];

        roomImages.forEach(image => {
            const imgElement = document.createElement('img');
            imgElement.src = image.src;
            imgElement.alt = image.alt;
            imgElement.loading = 'lazy';
            imgElement.classList.add('scroll-reveal');
            roomGallery.appendChild(imgElement);
        });
    };

    // Initialize room gallery if it exists on the page
    if (roomGallery) {
        loadRoomImages();
    }
});