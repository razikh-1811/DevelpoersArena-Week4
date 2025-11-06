document.addEventListener('DOMContentLoaded', () => {

    // Get elements for mobile menu
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.mobile-nav-link');

    // Toggle menu function
    function toggleMenu() {
        // Toggle the 'active' class on the menu and the button
        mobileMenu.classList.toggle('active');
        menuBtn.classList.toggle('active');
    }

    // Add click listener to menu button
    if (menuBtn) {
        menuBtn.addEventListener('click', toggleMenu);
    }

    // Add click listener to each nav link to close the menu on click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Check if menu is open before closing it
            if (mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Handle form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission
            
            // In a real application, you would send this data to a server.
            // For this demo, we'll just log it and show a message.
            
            const name = document.getElementById('name').value;
            alert(`Thanks, ${name}! Your message has been received (demo).`);
            
            // Clear the form
            contactForm.reset();
        });
    }

});