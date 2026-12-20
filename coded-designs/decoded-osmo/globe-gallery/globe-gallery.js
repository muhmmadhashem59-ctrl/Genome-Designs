/* Globe Gallery (globe-gallery) — Decoded from references/osmo/osmo-globe-gallery-1440x900.mp4 */
'use strict';
(function (global) {
  function initGlobeGallery(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-globe-gallery]');
    if (!sec) return null;
    const sphere = sec.querySelector('[data-anm-gg-sphere]');
    sphere.innerHTML = '';

    const rings = [
      { lat: -62, count: 8 },
      { lat: -36, count: 14 },
      { lat: -12, count: 18 },
      { lat: 12,  count: 18 },
      { lat: 36,  count: 14 },
      { lat: 62,  count: 8 },
    ];
    const tiles = [];
    let idx = 0;
    rings.forEach(({ lat, count }) => {
      for (let i = 0; i < count; i++) {
        const lon = (i / count) * 360;
        const el = document.createElement('div');
        el.className = 'gg_tile';
        const url = global.DemoAssets ? global.DemoAssets.createArtDataURL(idx++, 200, 160, idx % 2 ? 'landscape' : 'architecture') : '';
        el.innerHTML = `<img src="${url}" alt="">`;
        sphere.appendChild(el);
        tiles.push({ el, lat, lon });
      }
    });

    let rotY = 0, rotX = -8, raf = 0;
    const R = Math.min(window.innerWidth, window.innerHeight) * 0.42;
    function render() {
      sphere.style.transform = `translateZ(-${R * 0.25}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      tiles.forEach(({ el, lat, lon }) => {
        el.style.transform = `rotateY(${lon}deg) rotateX(${lat}deg) translateZ(${R}px)`;
      });
    }
    function loop() { rotY += 0.28; render(); raf = requestAnimationFrame(loop); }
    raf = requestAnimationFrame(loop);
    global.__setDemoState = (v) => { rotY = parseFloat(v) * 180; render(); };
    return { destroy: () => cancelAnimationFrame(raf) };
  }
  global.initGlobeGallery = initGlobeGallery;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initGlobeGallery(document));
  else initGlobeGallery(document);
})(window);
