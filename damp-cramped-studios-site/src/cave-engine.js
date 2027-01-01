/**
 * Cave Environment Engine
 * Owns scene motion and interaction state so individual cave features can be
 * layered on without each implementing its own scroll, pointer, or a11y logic.
 */
export function createCaveEnvironment(root = document) {
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(pointer: fine)');
  const scenes = [...root.querySelectorAll('.hero, .cave-chamber')].map((element, index) => ({
    element,
    index,
    layers: [...element.querySelectorAll('.parallax')],
    active: false,
    bounds: null
  }));
  const interactiveSelector = '[data-cave-interactive]';
  let frame = 0;
  let pointer = { x: 0, y: 0 };
  let scrollY = window.scrollY;
  let destroyed = false;

  const reducedMotion = () => motionQuery.matches;
  const schedule = () => {
    if (frame || destroyed) return;
    frame = window.requestAnimationFrame(render);
  };

  function render() {
    frame = 0;
    if (destroyed || reducedMotion() || document.hidden) return;
    scenes.forEach(scene => {
      if (!scene.active) return;
      const rect = scene.element.getBoundingClientRect();
      const sceneOffset = scrollY + rect.top;
      scene.layers.forEach(layer => {
        const speed = Number(layer.dataset.speed || 0);
        const depth = Math.max(-1, Math.min(1, (rect.top + rect.height / 2) / Math.max(window.innerHeight, rect.height)));
        layer.style.setProperty('--parallax-y', `${(scrollY - sceneOffset) * speed}px`);
        layer.style.setProperty('--camera-x', `${pointer.x * speed * 18}px`);
        layer.style.setProperty('--camera-y', `${pointer.y * speed * 14 + depth * speed * -5}px`);
      });
    });
  }

  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const scene = scenes.find(item => item.element === entry.target);
          if (scene) scene.active = entry.isIntersecting;
        });
        schedule();
      }, { rootMargin: '20% 0px 20% 0px', threshold: 0 })
    : null;
  scenes.forEach(scene => {
    if (observer) observer.observe(scene.element);
    else scene.active = true;
    scene.element.dataset.caveEngine = 'ready';
  });

  function onScroll() {
    scrollY = window.scrollY;
    schedule();
  }
  function onPointer(event) {
    if (!finePointerQuery.matches || reducedMotion()) return;
    const scene = scenes.find(item => item.element.contains(event.target));
    if (!scene) return;
    const rect = scene.element.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * -1;
    pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * -1;
    schedule();
  }
  function resetPointer(event) {
    if (event.relatedTarget && event.currentTarget.contains(event.relatedTarget)) return;
    pointer = { x: 0, y: 0 };
    schedule();
  }
  function onMotionChange() {
    if (reducedMotion()) {
      scenes.forEach(scene => scene.layers.forEach(layer => {
        layer.style.removeProperty('--parallax-y');
        layer.style.removeProperty('--camera-x');
        layer.style.removeProperty('--camera-y');
      }));
    } else schedule();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  scenes.forEach(scene => {
    scene.element.addEventListener('pointermove', onPointer, { passive: true });
    scene.element.addEventListener('pointerleave', resetPointer);
  });
  motionQuery.addEventListener?.('change', onMotionChange);
  document.addEventListener('visibilitychange', schedule);

  // Shared, keyboard-compatible event contract for future cave objects.
  root.addEventListener('click', event => {
    const target = event.target.closest?.(interactiveSelector);
    if (!target || target.disabled) return;
    const awake = target.getAttribute('aria-pressed') !== 'true';
    target.setAttribute('aria-pressed', String(awake));
    target.classList.toggle('is-awake', awake);
    target.dispatchEvent(new CustomEvent('cave:activate', {
      bubbles: true,
      detail: { kind: target.dataset.caveInteractive, active: awake, element: target }
    }));
  });

  if (!reducedMotion()) schedule();
  return {
    scenes,
    refresh() { schedule(); },
    destroy() {
      destroyed = true;
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      scenes.forEach(scene => {
        scene.element.removeEventListener('pointermove', onPointer);
        scene.element.removeEventListener('pointerleave', resetPointer);
      });
      motionQuery.removeEventListener?.('change', onMotionChange);
      document.removeEventListener('visibilitychange', schedule);
    }
  };
}
