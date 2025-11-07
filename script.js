const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navIcons = document.querySelector('.nav-icons');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  navIcons.classList.toggle('active');
});







