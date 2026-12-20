/* Glass Lens Zoom (glass-lens-zoom) — Decoded from references/osmo/osmo-glass-lens-zoom-1440x900.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initGlassLensZoom(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-glass-lens]');
    if (!sec) return null;
    const frame = sec.querySelector('[data-anm-glz-frame]');
    const canvas = sec.querySelector('[data-anm-glz-canvas]');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    if (global.DemoAssets) img.src = global.DemoAssets.createArtDataURL(0, 1200, 750, 'landscape');

    const lens = { x: 0.60, y: 0.54, r: 108 };
    const qx = typeof gsap !== 'undefined' ? gsap.quickTo(lens, 'x', { duration: 0.42, ease: 'power3.out' }) : (v) => { lens.x = v; };
    const qy = typeof gsap !== 'undefined' ? gsap.quickTo(lens, 'y', { duration: 0.42, ease: 'power3.out' }) : (v) => { lens.y = v; };

    let raf = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = (canvas.clientWidth || 980) * dpr;
      canvas.height = (canvas.clientHeight || 612) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    function render() {
      const w = canvas.clientWidth || 980;
      const h = canvas.clientHeight || 612;
      ctx.clearRect(0, 0, w, h);

      if (img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, 0, 0, w, h);
        const lx = lens.x * w;
        const ly = lens.y * h;
        const R = Math.min(lens.r, Math.min(w, h) * 0.24);

        // Soft cast shadow underneath floating glass sphere
        ctx.save();
        ctx.beginPath();
        ctx.arc(lx + 6, ly + 12, R * 1.02, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.filter = 'blur(14px)';
        ctx.fill();
        ctx.restore();

        // Concentric spherical barrel refraction rings (outer ring bends harder than center)
        const rings = 7;
        for (let k = rings; k >= 1; k--) {
          const frac = k / rings;
          const rCur = R * frac;
          // Non-linear Snell-like magnification profile
          const zoom = 1.52 + Math.pow(frac, 2.2) * 0.55;
          ctx.save();
          ctx.beginPath();
          ctx.arc(lx, ly, rCur, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(img, lx - lx * zoom, ly - ly * zoom, w * zoom, h * zoom);
          ctx.restore();
        }

        // Subtle chromatic dispersion halo on the perimeter
        ctx.save();
        ctx.beginPath();
        ctx.arc(lx, ly, R - 1, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(130, 215, 255, 0.35)';
        ctx.lineWidth = 3.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(lx, ly, R - 3.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 190, 140, 0.28)';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Fresnel inner rim + top-left specular crescent
        const fresnel = ctx.createRadialGradient(lx - R * 0.28, ly - R * 0.28, R * 0.12, lx, ly, R);
        fresnel.addColorStop(0, 'rgba(255,255,255,0.26)');
        fresnel.addColorStop(0.55, 'rgba(255,255,255,0.02)');
        fresnel.addColorStop(0.84, 'rgba(0,0,0,0.14)');
        fresnel.addColorStop(1, 'rgba(255,255,255,0.58)');
        ctx.beginPath();
        ctx.arc(lx, ly, R, 0, Math.PI * 2);
        ctx.fillStyle = fresnel;
        ctx.fill();

        // Crisp specular glint arc
        ctx.beginPath();
        ctx.arc(lx, ly, R * 0.86, -Math.PI * 0.82, -Math.PI * 0.36);
        ctx.strokeStyle = 'rgba(255,255,255,0.68)';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    const onMove = (e) => {
      const r = frame.getBoundingClientRect();
      qx(Math.max(0.08, Math.min(0.92, (e.clientX - r.left) / r.width)));
      qy(Math.max(0.1, Math.min(0.9, (e.clientY - r.top) / r.height)));
    };
    frame.addEventListener('pointermove', onMove);
    window.addEventListener('resize', resize);

    return {
      destroy() {
        cancelAnimationFrame(raf);
        frame.removeEventListener('pointermove', onMove);
        window.removeEventListener('resize', resize);
      },
    };
  }

  global.initGlassLensZoom = initGlassLensZoom;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initGlassLensZoom(document));
  else initGlassLensZoom(document);
})(window);
