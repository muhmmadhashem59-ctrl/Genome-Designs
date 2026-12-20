/* Pixelated Scroll Transition (pixelated-scroll-transition) — Decoded from references/osmo/osmo-pixelated-scroll-transition-1440x900.mp4 */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
  function initPixelatedScrollTransition(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-pixel-scroll]');
    if (!sec) return null;
    const grid = sec.querySelector('[data-anm-pst-grid]');
    const over = sec.querySelector('[data-anm-pst-over]');
    grid.innerHTML = '';

    const cells = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 12; c++) {
        const el = document.createElement('div');
        el.className = 'pst_cell';
        grid.appendChild(el);
        // Deterministic pseudo-random bottom-up sweep threshold
        const jitter = Math.sin(r * 19.3 + c * 7.1) * 0.5 + 0.5;
        const threshold = ((7 - r) / 8) * 0.65 + jitter * 0.35;
        cells.push({ el, threshold });
      }
    }

    function update(p) {
      cells.forEach(({ el, threshold }) => {
        el.style.opacity = p >= threshold ? '1' : '0';
      });
      over.style.opacity = String(Math.max(0, (p - 0.72) * 3.8).toFixed(2));
    }
    update(0.42);

    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => update(self.progress),
    }) : null;
    global.__setDemoState = (v) => update(parseFloat(v) || 0.42);
    return { destroy: () => st && st.kill() };
  }
  global.initPixelatedScrollTransition = initPixelatedScrollTransition;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initPixelatedScrollTransition(document));
  else initPixelatedScrollTransition(document);
})(window);
