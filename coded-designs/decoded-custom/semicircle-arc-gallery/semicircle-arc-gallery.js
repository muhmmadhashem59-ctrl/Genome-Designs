/* Semicircle Arc Gallery (semicircle-arc-gallery) — Decoded from references/custom/d1e44547f6f2cc235bc4de7539ac6622f370c5e204c87cdeb038b929146b0f7d.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  function initSemicircleArcGallery(root) {
    const scope = root || document;
    const page = scope.querySelector('[data-anm-semicircle-arc]');
    if (!page) return null;
    const trig = page.querySelector('[data-anm-sag-trigger]');
    const arc = page.querySelector('[data-anm-sag-arc]');
    arc.innerHTML = '';

    const COUNT = 12;
    const cards = Array.from({ length: COUNT }, (_, i) => {
      const el = document.createElement('div');
      el.className = 'sag_card';
      const src = global.DemoAssets ? global.DemoAssets.createArtDataURL(i, 420, 420, 'all') : '';
      el.innerHTML = `<img src="${src}" alt="View ${i + 1}">`;
      arc.appendChild(el);
      return el;
    });

    function update(p) {
      const vw = page.clientWidth || 1280;
      const vh = window.innerHeight || 720;
      const R = Math.min(vw * 0.35, vh * 0.56);
      const stepDeg = 22;
      const startAngle = -66;
      const totalSweep = (COUNT - 7) * stepDeg;

      cards.forEach((c, i) => {
        const deg = startAngle + i * stepDeg - p * totalSweep;
        const rad = ((deg - 90) * Math.PI) / 180;
        const x = Math.cos(rad) * R;
        const y = Math.sin(rad) * R;
        const norm = Math.abs(deg) / 96;
        const opacity = Math.max(0, Math.min(1, 1.25 - Math.pow(norm, 2.2)));
        c.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) rotate(${deg.toFixed(1)}deg)`;
        c.style.opacity = opacity.toFixed(3);
      });
    }

    update(0);
    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: trig, start: 'top top', end: 'bottom bottom', scrub: 1.0,
      onUpdate: (self) => update(self.progress),
    }) : null;
    window.addEventListener('resize', () => update(st ? st.progress : 0));

    global.__setDemoState = (v) => update(parseFloat(v) || 0.5);
    return { destroy: () => st && st.kill() };
  }
  global.initSemicircleArcGallery = initSemicircleArcGallery;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initSemicircleArcGallery(document));
  else initSemicircleArcGallery(document);
})(window);
