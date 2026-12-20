/* Scaling Media on Scroll Sticky (scaling-media-on-scroll-sticky) — Decoded from references/osmo/osmo-scaling-media-on-scroll-sticky-1440x900.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  // Carefully choreographed orbital entry/exit vectors matching the reference MP4
  const ITEMS = [
    { sx: -16, sy: -10, ex: -42, ey: -28 },
    { sx:  14, sy:  18, ex:  36, ey:  42 },
    { sx: -18, sy:  12, ex: -44, ey:  34 },
    { sx:  18, sy: -14, ex:  46, ey: -36 },
    { sx:   2, sy:  18, ex:   6, ey:  46 },
    { sx: -12, sy: -18, ex: -34, ey: -46 },
    { sx:  20, sy:   4, ex:  48, ey:  12 },
    { sx: -22, sy:  -2, ex: -48, ey:  -8 },
    { sx:  10, sy: -18, ex:  30, ey: -44 },
    { sx: -10, sy:  18, ex: -28, ey:  44 },
  ];

  function initScalingMediaOnScroll(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-scaling-media]');
    if (!sec) return null;
    const field = sec.querySelector('[data-anm-sms-field]');
    field.innerHTML = '';

    const tiles = ITEMS.map((cfg, i) => {
      const el = document.createElement('div');
      el.className = 'sms_tile';
      const src = global.DemoAssets ? global.DemoAssets.createArtDataURL(i, 420, 420, 'all') : '';
      el.innerHTML = `<img src="${src}" alt="Media ${i + 1}">`;
      field.appendChild(el);
      return { el, cfg, i };
    });

    function update(p) {
      const n = tiles.length;
      const win = 0.28; // Each tile travels gracefully across 28% of the 620vh scroll runway
      tiles.forEach(({ el, cfg, i }) => {
        const start = (i / (n + 1)) * (1 - win);
        const local = (p - start) / win; // 0..1
        if (local <= 0 || local >= 1) {
          el.style.opacity = '0';
          return;
        }
        // Smooth S-curve motion from distant small+blur -> crisp mid-plane -> large foreground fly-past
        const x = cfg.sx + (cfg.ex - cfg.sx) * Math.pow(local, 1.35);
        const y = cfg.sy + (cfg.ey - cfg.sy) * Math.pow(local, 1.35);
        const scale = 0.28 + Math.pow(local, 1.55) * 1.65;
        const focusDist = Math.abs(local - 0.52) * 2; // 0 at sharp focus, 1 at entry/exit
        const blur = Math.pow(Math.max(0, focusDist - 0.18), 1.8) * 18;
        const opacity = local < 0.2 ? local / 0.2 : (local > 0.78 ? (1 - local) / 0.22 : 1);

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}vw), calc(-50% + ${y.toFixed(2)}vh), 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = Math.max(0, Math.min(1, opacity)).toFixed(3);
        el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';
      });
    }

    update(0.32);
    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 1.4,
      onUpdate: (self) => update(self.progress),
    }) : null;

    global.__setDemoState = (v) => update(parseFloat(v) || 0.35);
    return { destroy: () => st && st.kill() };
  }
  global.initScalingMediaOnScroll = initScalingMediaOnScroll;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initScalingMediaOnScroll(document));
  else initScalingMediaOnScroll(document);
})(window);
