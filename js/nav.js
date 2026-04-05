/* nav.js — highlight active nav link on scroll */

const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 220) {
      current = sec.id;
    }
  });
  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === '#' + current;
    link.classList.toggle('active', isActive);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();
