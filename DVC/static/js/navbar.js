// static/js/navbar.js
document.addEventListener('DOMContentLoaded', function() {
    let lastScrollY = window.scrollY;
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                navbar.classList.add('hidden');
                navbar.classList.remove('visible');
            } else {
                navbar.classList.remove('hidden');
                navbar.classList.add('visible');
            }
            lastScrollY = window.scrollY;
        });

        navbar.addEventListener('mouseenter', () => {
            navbar.classList.remove('hidden');
            navbar.classList.add('visible');
        });

        navbar.addEventListener('mouseleave', () => {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                setTimeout(() => {
                    navbar.classList.add('hidden');
                    navbar.classList.remove('visible');
                }, 1000);
            }
        });
    }
});