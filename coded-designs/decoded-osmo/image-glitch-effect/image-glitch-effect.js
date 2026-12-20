/* Image Glitch Effect (image-glitch-effect) — Decoded from references/osmo/osmo-image-glitch-effect-1440x900.mp4 */
'use strict';
(function (global) {
  function initImageGlitchEffect(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-image-glitch]');
    if (!sec) return null;
    const canvas = sec.querySelector('[data-anm-ige-canvas]');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    if (global.DemoAssets) img.src = global.DemoAssets.createArtDataURL(8, 1280, 800, 'portrait');

    let energy = 0.75, mx = 0.5, my = 0.5, raf = 0;
    function resize() {
      canvas.width = window.innerWidth || 1280;
      canvas.height = window.innerHeight || 800;
    }
    resize();

    function render() {
      const w = canvas.width, h = canvas.height;
      if (img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, 0, 0, w, h);
        if (energy > 0.04) {
          const bands = Math.ceil(energy * 18);
          for (let i = 0; i < bands; i++) {
            const sy = Math.max(0, Math.min(h - 20, my * h + (Math.random() - 0.5) * h * 0.48));
            const sh = 6 + Math.random() * 28;
            const dx = (Math.random() - 0.5) * 90 * energy;
            ctx.drawImage(canvas, 0, sy, w, sh, dx, sy, w, sh);
            // RGB chroma fringe
            ctx.fillStyle = i % 2 ? 'rgba(0,255,180,0.14)' : 'rgba(255,40,60,0.16)';
            ctx.fillRect(mx * w - 120 + dx, sy, 220, sh * 0.45);
          }
          energy *= 0.95;
        }
      }
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    sec.addEventListener('pointermove', (e) => {
      mx = e.clientX / window.innerWidth;
      my = e.clientY / window.innerHeight;
      energy = 1;
    });
    window.addEventListener('resize', resize);
    global.__setDemoState = () => { energy = 1; mx = 0.52; my = 0.55; };
    return { destroy: () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); } };
  }
  global.initImageGlitchEffect = initImageGlitchEffect;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initImageGlitchEffect(document));
  else initImageGlitchEffect(document);
})(window);
