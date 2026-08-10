const panels = document.querySelectorAll('.accordion .panel');

panels.forEach(panel => {
  const toggle = panel.querySelector('.panel-toggle');

  toggle.addEventListener('click', () => {
    // Close every panel, then open the one that was clicked
    panels.forEach(other => {
      other.classList.remove('is-open');
      other.querySelector('.panel-toggle').setAttribute('aria-expanded', 'false');
    });

    panel.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
  });
});