let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

// // Remove menu quando clicar em algum link
// navbar.querySelectorAll('a').forEach(link => {
//     link.addEventListener('click', () => {
//         menuIcon.classList.remove('bx-x');
//         navbar.classList.remove('active');
//     });
// });