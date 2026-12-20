/* Scroll Mesh Bend (scroll-mesh-bend) — Decoded from references/annnimate/annnimate-scroll-mesh-bend.mp4 */
'use strict';
(function (global) {
  function initScrollMeshBend(root) {
    const scope = root || document;
    const page = scope.querySelector('[data-anm-mesh-bend]');
    if (!page) return null;
    const canvas = page.querySelector('[data-anm-smb-canvas]');
    const ctx = canvas.getContext('2d');

    const ITEMS = [
      { x: 0.14, y: 120, w: 190, h: 240, art: 10 },
      { x: 0.44, y: 260, w: 110, h: 140, art: 4 },
      { x: 0.34, y: 450, w: 92,  h: 110, art: 2 },
      { x: 0.72, y: 310, w: 190, h: 145, art: 6 },
      { x: 0.80, y: 610, w: 175, h: 225, art: 7 },
      { x: 0.12, y: 740, w: 165, h: 125, art: 9 },
      { x: 0.48, y: 920, w: 185, h: 235, art: 3 },
      { x: 0.78, y: 1120, w: 150, h: 185, art: 0 },
      { x: 0.22, y: 1280, w: 220, h: 175, art: 8 },
      { x: 0.62, y: 1440, w: 115, h: 145, art: 1 },
      { x: 0.80, y: 1620, w: 165, h: 205, art: 5 },
    ];
    const imgs = ITEMS.map((it) => {
      const im = new Image();
      if (global.DemoAssets) im.src = global.DemoAssets.createArtDataURL(it.art, 400, 480, 'product');
      return im;
    });

    let scrollY = 0, smoothY = 0, vel = 0, raf = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = (window.innerWidth || 1280) * dpr;
      canvas.height = (window.innerHeight || 800) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    function drawBentImage(im, x, y, w, h, bend) {
      if (!im || !im.complete || im.naturalWidth === 0) return;
      const slices = 22;
      const sw = im.naturalWidth / slices;
      const dw = w / slices;
      for (let s = 0; s < slices; s++) {
        const u = (s + 0.5) / slices;
        const curve = Math.sin(u * Math.PI) * bend;
        ctx.drawImage(im, s * sw, 0, sw, im.naturalHeight, x + s * dw, y + curve, dw + 0.6, h);
      }
    }

    function render() {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      ctx.clearRect(0, 0, vw, vh);
      const bend = Math.max(-36, Math.min(36, vel * 0.48));
      ITEMS.forEach((it, i) => {
        const px = it.x * vw - it.w * 0.5;
        const py = it.y - smoothY;
        if (py + it.h < -80 || py > vh + 80) return;
        drawBentImage(imgs[i], px, py, it.w, it.h, bend);
      });
    }

    function loop() {
      scrollY = window.scrollY;
      const prev = smoothY;
      smoothY += (scrollY - smoothY) * 0.14;
      vel = (smoothY - prev) * 1.4;
      render();
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    global.__setDemoState = (v) => { smoothY = parseFloat(v) * 1100; vel = 42; render(); };
    return { destroy: () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); } };
  }
  global.initScrollMeshBend = initScrollMeshBend;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initScrollMeshBend(document));
  else initScrollMeshBend(document);
})(window);
