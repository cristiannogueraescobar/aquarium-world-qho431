// Mobile navigation. The menu only collapses when JavaScript is available,
// so a visitor without it still gets the full list of links.

document.documentElement.classList.add('js-enabled');

const menuToggle = document.querySelector('#menu-toggle');
const mainNav = document.querySelector('#main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

    // aria-expanded tells a screen reader whether the menu is open
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    mainNav.classList.toggle('is-open');
  });

  // Close the menu again once a link has been chosen
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('is-open');
    });
  });
}
