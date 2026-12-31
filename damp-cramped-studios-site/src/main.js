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


/* Section wayfinding: highlight the chamber currently in view. */
const sectionLinks = [...document.querySelectorAll('.main-nav a')];
const watchedSections = sectionLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach(link => {
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  }, { rootMargin: '-28% 0px -58% 0px', threshold: 0 });
  watchedSections.forEach(section => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.studio-principles article, .project-card, .upcoming-card, .workshop-scene, .contact').forEach(el => {
    el.classList.add('reveal-ready');
    revealObserver.observe(el);
  });
}

/* Close the floating directory with Escape or an outside click. */
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && map && !map.hidden) {
    map.hidden = true;
    mapToggle?.setAttribute('aria-expanded', 'false');
    mapToggle?.focus();
  }
});
document.addEventListener('click', event => {
  if (!map || map.hidden || map.contains(event.target) || mapToggle?.contains(event.target)) return;
  map.hidden = true;
  mapToggle?.setAttribute('aria-expanded', 'false');
});

/* Subtle pointer-driven camera drift, disabled on touch and reduced-motion devices. */
if (hero && !reducedMotion.matches && window.matchMedia('(pointer:fine)').matches) {
  let pointerFrame = 0;
  hero.addEventListener('pointermove', event => {
    if (pointerFrame) return;
    pointerFrame = window.requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      hero.style.setProperty('--camera-x', (px * -8).toFixed(2) + 'px');
      hero.style.setProperty('--camera-y', (py * -6).toFixed(2) + 'px');
      pointerFrame = 0;
    });
  });
  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--camera-x', '0px');
    hero.style.setProperty('--camera-y', '0px');
  });
}


/* Chamber atmosphere: sparse mineral motes drift through the deeper rooms. */
if (!reducedMotion.matches) {
  document.querySelectorAll('.cave-chamber').forEach((chamber, chamberIndex) => {
    const count = chamber.classList.contains('gallery-chamber') ? 13 : 8;
    for (let i = 0; i < count; i += 1) {
      const mote = document.createElement('span');
      mote.className = 'chamber-mote';
      mote.setAttribute('aria-hidden', 'true');
      mote.style.left = (7 + ((i * 37 + chamberIndex * 19) % 86)) + '%';
      mote.style.top = (12 + ((i * 53 + chamberIndex * 23) % 76)) + '%';
      mote.style.setProperty('--mote-delay', (-i * 1.9 - chamberIndex * 2.7) + 's');
      mote.style.setProperty('--mote-duration', (15 + (i % 5) * 3) + 's');
      chamber.append(mote);
    }
  });
}
