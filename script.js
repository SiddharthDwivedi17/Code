const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.navbar a');

// Open and close menu
menuIcon.addEventListener('click', () => {

    menuIcon.classList.toggle('bx-x');

    navbar.classList.toggle('active');

});

// Close menu when clicking any navigation link
navLinks.forEach(link => {

    link.addEventListener('click', () => {

        menuIcon.classList.remove('bx-x');

        navbar.classList.remove('active');

    });

});

// Close menu when pressing Escape
document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {

        menuIcon.classList.remove('bx-x');

        navbar.classList.remove('active');

    }

});