const mapToggle = document.querySelector('#map-toggle');
const map = document.querySelector('#cave-map');
mapToggle?.addEventListener('click', () => {
  const open = mapToggle.getAttribute('aria-expanded') === 'true';
  mapToggle.setAttribute('aria-expanded', String(!open));
  map.hidden = open;
});
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  menuToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuToggle?.setAttribute('aria-expanded', 'false');
}));
const parallax = document.querySelectorAll('.parallax');
let ticking = false;
function moveScene() {
  const y = window.scrollY;
  parallax.forEach(el => {
    const speed = Number(el.dataset.speed || 0);
    el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
  });
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.requestAnimationFrame(moveScene); ticking = true;
  }
}, { passive: true });
