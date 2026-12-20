/* 3D Perspective Tiles Infinite Loop (3d-perspective-tiles-infinite-loop) — Decoded from references/osmo/osmo-3d-perspective-tiles-infinite-loop-1440x900.mp4 */
'use strict';
(function (global) {
  function initComp3dPerspectiveTilesInfiniteLoop(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-perspective-tiles]');
    if (!sec) return null;
    const cards = Array.from(sec.querySelectorAll('.ptl_card'));
    const count = cards.length;
    let angle = 0, vel = 0.3, raf = 0;

    function render() {
      const R = 360;
      cards.forEach((card, i) => {
        const deg = angle + (i / count) * 360;
        const rad = (deg * Math.PI) / 180;
        const x = Math.sin(rad) * R;
        const z = Math.cos(rad) * R - R;
        const alpha = Math.max(0.18, (Math.cos(rad) + 1) * 0.5);
        card.style.transform = `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${deg.toFixed(1)}deg)`;
        card.style.opacity = alpha.toFixed(3);
      });
    }
    function loop() { angle += vel; vel = vel * 0.96 + 0.04 * 0.28; render(); raf = requestAnimationFrame(loop); }
    raf = requestAnimationFrame(loop);
    sec.addEventListener('wheel', (e) => { vel += e.deltaY * 0.02; }, { passive: true });
    global.__setDemoState = (v) => { angle = parseFloat(v) * 144; render(); };
    return { destroy: () => cancelAnimationFrame(raf) };
  }
  global.initComp3dPerspectiveTilesInfiniteLoop = initComp3dPerspectiveTilesInfiniteLoop;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initComp3dPerspectiveTilesInfiniteLoop(document));
  else initComp3dPerspectiveTilesInfiniteLoop(document);
})(window);
