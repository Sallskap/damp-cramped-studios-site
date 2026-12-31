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
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));
map?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  map.hidden = true;
  mapToggle?.setAttribute('aria-expanded', 'false');
}));

// Keep parallax transforms separate from each element's authored rotation.
const parallax = document.querySelectorAll('.parallax');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let ticking = false;
function moveScene() {
  const y = window.scrollY;
  parallax.forEach(el => {
    const speed = Number(el.dataset.speed || 0);
    el.style.setProperty('--parallax-y', `${y * speed}px`);
  });
  ticking = false;
}
if (!reducedMotion.matches) {
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(moveScene);
      ticking = true;
    }
  }, { passive: true });
}

// A few quiet bioluminescent motes give the entrance a sense of scale.
const hero = document.querySelector('.hero');
if (hero && !reducedMotion.matches) {
  const points = [[17,24],[31,63],[48,18],[62,42],[78,25],[86,62],[24,78],[70,76],[55,82],[92,38]];
  points.forEach(([x,y],i) => {
    const mote = document.createElement('span');
    mote.className = 'cave-mote';
    mote.setAttribute('aria-hidden','true');
    mote.style.left = `${x}%`;
    mote.style.top = `${y}%`;
    mote.style.setProperty('--duration', `${10 + (i % 5) * 2}s`);
    mote.style.animationDelay = `${-i * 1.7}s`;
    hero.append(mote);
  });
}
