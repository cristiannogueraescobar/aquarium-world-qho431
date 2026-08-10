const wrap = document.querySelector('.iucn-wrap');

if (wrap) {
  wrap.querySelector('.iucn').addEventListener('click', () => {
    wrap.classList.toggle('is-open');
  });
}