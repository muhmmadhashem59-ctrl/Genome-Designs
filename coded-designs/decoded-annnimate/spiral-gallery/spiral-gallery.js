/* Spiral Gallery (spiral-gallery) — Decoded from references/annnimate/annnimate-spiral-gallery.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initSpiralGallery(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-spiral-gallery]');
    if (!sec) return null;
    const scene = sec.querySelector('[data-anm-sg-scene]');
    scene.innerHTML = '';

    // 44 tightly packed cards forming ONE continuous, unbroken 3D helical ribbon
    const TOTAL = 44;
    const cards = Array.from({ length: TOTAL }, (_, i) => {
      const el = document.createElement('div');
      el.className = 'sg_card';
      const src = global.DemoAssets ? global.DemoAssets.createArtDataURL(i, 420, 300, 'all') : '';
      el.innerHTML = `<img src="${src}" alt="Helix ${i + 1}">`;
      scene.appendChild(el);
      return el;
    });

    let prog = 0, target = 0, dragging = false, ly = 0, lx = 0, raf = 0;
    const radius = 215;
    const turns = 4.2;
    const totalH = 1120;

    function render() {
      if (!dragging) target += 0.0016;
      prog += (target - prog) * 0.1;

      cards.forEach((c, i) => {
        // Continuous wrapped normalized position u in [0, 1)
        const u = ((i / TOTAL) + prog % 1 + 1) % 1;
        const ang = u * Math.PI * 2 * turns;
        const y = (u - 0.5) * totalH;
        const x = Math.sin(ang) * radius;
        const z = Math.cos(ang) * radius;
        const rotY = (ang * 180) / Math.PI;
        const depth = (z + radius) / (2 * radius); // 0 back .. 1 front
        const edgeFade = Math.min(1, Math.min(u, 1 - u) * 7.5);
        const opacity = (0.28 + depth * 0.72) * edgeFade;

        c.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`;
        c.style.opacity = opacity.toFixed(3);
        c.style.filter = depth < 0.35 ? `brightness(${(0.45 + depth).toFixed(2)}) blur(${((0.35 - depth) * 4).toFixed(1)}px)` : 'none';
      });
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    const onDown = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; };
    const onMove = (e) => { if (!dragging) return; target += ((e.clientY - ly) * 0.0005 + (e.clientX - lx) * 0.0004); lx = e.clientX; ly = e.clientY; };
    const onUp = () => { dragging = false; };
    const onWheel = (e) => { target += e.deltaY * 0.00035; };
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
  global.initSpiralGallery = initSpiralGallery;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initSpiralGallery(document));
  else initSpiralGallery(document);
})(window);
