/* Orbit Gallery (orbit-gallery) — Decoded from references/annnimate/annnimate-orbit-gallery.mp4 */
'use strict';
(function (global) {
  function initOrbitGallery(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-orbit-gallery]');
    if (!sec) return null;
    const ring = sec.querySelector('[data-anm-og-ring]');
    ring.innerHTML = '';
    const count = 10;
    const tiles = [];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'og_tile';
      const url = global.DemoAssets ? global.DemoAssets.createArtDataURL(i, 240, 240, 'product') : '';
      el.innerHTML = `<img src="${url}" alt="Object ${i + 1}">`;
      ring.appendChild(el);
      tiles.push(el);
    }

    let angle = 0, vel = 0.22, raf = 0;
    function render() {
      const R = Math.min(window.innerWidth, window.innerHeight) * 0.34;
      tiles.forEach((el, i) => {
        const deg = angle + (i / count) * 360;
        const rad = (deg * Math.PI) / 180;
        const x = Math.cos(rad) * R;
        const y = Math.sin(rad) * R;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(deg + 90).toFixed(1)}deg)`;
      });
    }
    function loop() {
      angle += vel;
      vel = vel * 0.96 + 0.04 * 0.18;
      render();
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    sec.addEventListener('wheel', (e) => { vel += e.deltaY * 0.015; }, { passive: true });
    global.__setDemoState = (v) => { angle = parseFloat(v) * 180; render(); };
    return { destroy: () => cancelAnimationFrame(raf) };
  }
  global.initOrbitGallery = initOrbitGallery;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initOrbitGallery(document));
  else initOrbitGallery(document);
})(window);
