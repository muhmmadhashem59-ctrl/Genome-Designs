/* Circle Marquee Directional (circle-marquee-directional) — Decoded from references/osmo/osmo-circle-marquee-directional-1440x900.mp4 */
'use strict';
(function (global) {
  function initCircleMarqueeDirectional(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-circle-marquee]');
    if (!sec) return null;
    const ring = sec.querySelector('[data-anm-cmd-ring]');
    ring.innerHTML = '';

    const count = 12;
    const tiles = [];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'cmd_tile';
      const url = global.DemoAssets ? global.DemoAssets.createArtDataURL(i, 240, 240, i % 2 ? 'portrait' : 'landscape') : '';
      el.innerHTML = `<img src="${url}" alt="Tile ${i + 1}">`;
      ring.appendChild(el);
      tiles.push(el);
    }

    let angle = 0, dir = 1, raf = 0;
    const R = Math.min(window.innerWidth, window.innerHeight) * 0.25;
    function render() {
      tiles.forEach((el, i) => {
        const deg = angle + (i / count) * 360 - 90;
        const rad = (deg * Math.PI) / 180;
        const x = Math.cos(rad) * R;
        const y = Math.sin(rad) * R;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
    }
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(tiles, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.05, duration: 0.55, ease: 'expo.out' });
    }
    function loop() { angle += 0.35 * dir; render(); raf = requestAnimationFrame(loop); }
    raf = requestAnimationFrame(loop);
    sec.addEventListener('wheel', (e) => { dir = e.deltaY >= 0 ? 1 : -1; }, { passive: true });
    global.__setDemoState = (v) => { angle = parseFloat(v) * 180; render(); };
    return { destroy: () => cancelAnimationFrame(raf) };
  }
  global.initCircleMarqueeDirectional = initCircleMarqueeDirectional;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initCircleMarqueeDirectional(document));
  else initCircleMarqueeDirectional(document);
})(window);
