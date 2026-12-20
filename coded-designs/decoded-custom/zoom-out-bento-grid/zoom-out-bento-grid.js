/* Zoom-Out Bento Grid (zoom-out-bento-grid) — Decoded from references/custom/cb9b482b9fce25137ecdf8e9348a049c158ea2725c31c6da09fa7eb5b4c609fa.mp4 */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
  function initZoomOutBentoGrid(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-zoom-bento]');
    if (!sec) return null;
    const grid = sec.querySelector('[data-anm-zbg-grid]');
    const title = sec.querySelector('[data-anm-zbg-title]');

    // Split text into spans for progressive reveal
    const lines = title.innerHTML.split('<br>');
    title.innerHTML = lines.map((line) =>
      Array.from(line.trim()).map((ch) => `<span class="zbg_char">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('')
    ).join('<br>');
    const chars = Array.from(title.querySelectorAll('.zbg_char'));

    function update(p) {
      // Scale from 2.45 (center tile fills full viewport) down to 1.0
      const scaleP = Math.max(0, Math.min(1, p / 0.72));
      const scale = 2.45 - 1.45 * (1 - Math.pow(1 - scaleP, 2.2));
      grid.style.transform = `scale(${scale.toFixed(4)})`;

      const textP = Math.max(0, Math.min(1, (p - 0.08) / 0.45));
      chars.forEach((ch, idx) => {
        const threshold = idx / Math.max(1, chars.length);
        const vis = textP > threshold;
        ch.style.opacity = vis ? '1' : '0';
        ch.style.color = textP > threshold + 0.08 ? '#ffffff' : '#e08b6f';
      });
    }
    update(0);

    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => update(self.progress),
    }) : null;

    global.__setDemoState = (v) => update(parseFloat(v) || 0);
    return { destroy: () => st && st.kill() };
  }
  global.initZoomOutBentoGrid = initZoomOutBentoGrid;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initZoomOutBentoGrid(document));
  else initZoomOutBentoGrid(document);
})(window);
