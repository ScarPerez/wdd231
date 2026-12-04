
// ========================================
// COCOA BLISS BAKERY
// Main JavaScript
// ========================================

// 1. MOBILE NAVIGATION

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {

        // Toggle the navigation menu
        const isOpen = navigation.classList.toggle('open');

        // Update accessibility state
        menuToggle.setAttribute('aria-expanded', isOpen);

        // Update button label
        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
    });
}

// 2. AUTOMATIC FOOTER YEAR

const currentYear = document.querySelector('#current-year');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}