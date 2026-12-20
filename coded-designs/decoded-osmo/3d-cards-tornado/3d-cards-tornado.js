/* 3D Cards Tornado (3d-cards-tornado) — Decoded from references/osmo/osmo-3d-cards-tornado-1440x900.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function init3DCardsTornado(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-tornado]');
    if (!sec) return null;
    const scene = sec.querySelector('[data-anm-tor-scene]');
    scene.innerHTML = '';

    // 36 tightly overlapping cards forming ONE seamless continuous helical tornado
    const TOTAL = 36;
    const cards = Array.from({ length: TOTAL }, (_, i) => {
      const el = document.createElement('div');
      el.className = 'tor_card';
      const src = global.DemoAssets ? global.DemoAssets.createArtDataURL(i, 420, 560, 'all') : '';
      el.innerHTML = `<img src="${src}" alt="Frame ${i + 1}">`;
      scene.appendChild(el);
      return el;
    });

    let prog = 0, target = 0, dragging = false, lx = 0, ly = 0, raf = 0;
    const turns = 3.0;
    const totalH = 980;

    function render() {
      if (!dragging) target += 0.0018;
      prog += (target - prog) * 0.09;

      cards.forEach((c, i) => {
        const u = ((i / TOTAL) + prog % 1 + 1) % 1;
        const ang = u * Math.PI * 2 * turns;
        const y = (u - 0.5) * totalH;
        // Subtle tornado taper: slightly wider in middle-upper, tighter at bottom
        const radius = 215 + Math.sin(u * Math.PI) * 55;
        const x = Math.sin(ang) * radius;
        const z = Math.cos(ang) * radius;
        const rotY = (ang * 180) / Math.PI;
        const depth = (z + radius) / (2 * radius);
        const edgeFade = Math.min(1, Math.min(u, 1 - u) * 6.5);
        const opacity = (0.16 + Math.pow(depth, 1.35) * 0.84) * edgeFade;

        c.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`;
        c.style.opacity = opacity.toFixed(3);
        c.style.filter = depth < 0.45 ? `brightness(${(0.32 + depth * 1.4).toFixed(2)})` : 'none';
      });
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    const onDown = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; };
    const onMove = (e) => { if (!dragging) return; target += (e.clientX - lx) * 0.0007 + (e.clientY - ly) * 0.0005; lx = e.clientX; ly = e.clientY; };
    const onUp = () => { dragging = false; };
    const onWheel = (e) => { target += e.deltaY * 0.0004; };
    sec.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    sec.addEventListener('wheel', onWheel, { passive: true });

    return {
      destroy() {
        cancelAnimationFrame(raf);
        sec.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        sec.removeEventListener('wheel', onWheel);
      }
    };
  }
  global.init3DCardsTornado = init3DCardsTornado;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init3DCardsTornado(document));
  else init3DCardsTornado(document);
})(window);
