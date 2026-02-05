document.addEventListener('DOMContentLoaded', () => {
    console.log('Sample Site Loaded');

    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            // Simple animation for hamburger icon could be added here
        });
    }
});
