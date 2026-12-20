/* Timeline Steps (timeline-steps) — Decoded from references/annnimate/annnimate-timeline-steps.mp4 */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
  function initTimelineSteps(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-timeline-steps]');
    if (!sec) return null;
    const layers = Array.from(sec.querySelectorAll('[data-anm-tls-layer]'));
    const finalCap = sec.querySelector('[data-anm-tls-final]');

    function update(p) {
      const segs = layers.length - 1;
      layers.forEach((layer, i) => {
        if (i === 0) { layer.style.clipPath = 'none'; return; }
        const local = Math.max(0, Math.min(1, (p * segs) - (i - 1)));
        // Diagonal 45-degree wipe from bottom-right to top-left
        const cut = (1 - local) * 200;
        layer.style.clipPath = `polygon(${cut}% 100%, 100% ${Math.max(0, cut - 100)}%, 100% 100%, ${Math.max(0, cut - 100)}% 100%, 0% ${cut}%)`;
        if (local >= 0.99) layer.style.clipPath = 'none';
        else if (local <= 0.01) layer.style.clipPath = 'polygon(100% 100%, 100% 100%, 100% 100%)';
      });
      finalCap.style.opacity = String(Math.max(0, (p - 0.82) * 5.5).toFixed(2));
    }
    update(0.45);

    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => update(self.progress),
    }) : null;
    global.__setDemoState = (v) => update(parseFloat(v) || 0.45);
    return { destroy: () => st && st.kill() };
  }
  global.initTimelineSteps = initTimelineSteps;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initTimelineSteps(document));
  else initTimelineSteps(document);
})(window);
