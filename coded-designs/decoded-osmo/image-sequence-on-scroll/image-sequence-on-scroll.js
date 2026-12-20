/* Image Sequence on Scroll (image-sequence-on-scroll) — Decoded from references/osmo/osmo-image-sequence-on-scroll-1440x900.mp4 */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
  function initImageSequenceOnScroll(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-image-seq]');
    if (!sec) return null;
    const canvas = sec.querySelector('[data-anm-iss-canvas]');
    const ctx = canvas.getContext('2d');
    const caps = Array.from(sec.querySelectorAll('.iss_captions h2'));

    function resize() {
      canvas.width = window.innerWidth || 1280;
      canvas.height = window.innerHeight || 800;
    }
    resize();

    function drawFrame(p) {
      const w = canvas.width, h = canvas.height;
      // Procedural 120-frame alpine ridge flyover with drifting cloud bank
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#c8d6e2');
      sky.addColorStop(0.55, '#dfe6ec');
      sky.addColorStop(1, '#314223');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Zooming green alpine ridge
      const zoom = 1 + p * 0.45;
      ctx.save();
      ctx.translate(w * 0.42, h * 0.6);
      ctx.scale(zoom, zoom);
      ctx.beginPath();
      ctx.moveTo(-w * 0.7, h * 0.6);
      ctx.lineTo(-w * 0.08 - p * 40, -h * 0.42);
      ctx.lineTo(w * 0.22 - p * 60, -h * 0.14);
      ctx.lineTo(w * 0.65, h * 0.6);
      ctx.closePath();
      const ridgeGrad = ctx.createLinearGradient(-w * 0.2, -h * 0.4, w * 0.3, h * 0.4);
      ridgeGrad.addColorStop(0, '#2c421c');
      ridgeGrad.addColorStop(0.55, '#4c6d2c');
      ridgeGrad.addColorStop(1, '#1c2a12');
      ctx.fillStyle = ridgeGrad;
      ctx.fill();
      ctx.restore();

      // Drifting mist clouds across right slope
      for (let i = 0; i < 6; i++) {
        const cx = w * (0.62 + i * 0.07) - p * 220 * (0.6 + i * 0.12);
        const cy = h * (0.28 + (i % 3) * 0.22);
        const cg = ctx.createRadialGradient(cx, cy, 20, cx, cy, w * 0.32);
        cg.addColorStop(0, 'rgba(245,248,252,0.72)');
        cg.addColorStop(1, 'rgba(245,248,252,0)');
        ctx.fillStyle = cg;
        ctx.fillRect(0, 0, w, h);
      }

      caps.forEach((el, i) => {
        const seg = 1 / caps.length;
        const center = (i + 0.5) * seg;
        const dist = (p - center) / (seg * 0.55);
        const op = Math.max(0, 1 - Math.abs(dist));
        el.style.opacity = op.toFixed(2);
        el.style.transform = `translate(-50%, calc(-50% + ${(dist * -90).toFixed(1)}px))`;
      });
    }
    drawFrame(0.15);

    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => drawFrame(self.progress),
    }) : null;
    window.addEventListener('resize', () => { resize(); drawFrame(st ? st.progress : 0.15); });
    global.__setDemoState = (v) => drawFrame(parseFloat(v) || 0.4);
    return { destroy: () => st && st.kill() };
  }
  global.initImageSequenceOnScroll = initImageSequenceOnScroll;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initImageSequenceOnScroll(document));
  else initImageSequenceOnScroll(document);
})(window);
