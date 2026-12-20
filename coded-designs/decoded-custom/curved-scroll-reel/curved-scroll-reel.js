/* Curved Scroll Reel (curved-scroll-reel) — Decoded from references/custom/2939e6ca806d459674b5ee0fb5f58131822c6b0ddc46fd8bde987eaf5ca5262b.mp4 */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }
  function initCurvedScrollReel(root) {
    const scope = root || document;
    const section = scope.querySelector('[data-anm-curved-reel]');
    if (!section) return null;
    const cards = Array.from(section.querySelectorAll('[data-anm-reel-card]'));
    const items = Array.from(section.querySelectorAll('.csr_item'));
    const count = cards.length;
    const stepAngle = 32;
    const radius = 560;
    let activeIdx = 0;

    function render(progress) {
      const floatIdx = progress * (count - 1);
      const nearest = Math.round(floatIdx);
      if (nearest !== activeIdx) {
        activeIdx = nearest;
        items.forEach((it, i) => it.classList.toggle('is-active', i === activeIdx));
      }
      cards.forEach((card, i) => {
        const delta = i - floatIdx;
        const angleDeg = -delta * stepAngle;
        const rad = (angleDeg * Math.PI) / 180;
        const y = Math.sin(rad) * radius * -1;
        const z = (Math.cos(rad) - 1) * radius;
        const absD = Math.abs(delta);
        const opacity = Math.max(0, 1 - absD * 0.42);
        const scale = Math.max(0.76, 1 - absD * 0.08);
        card.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${angleDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(100 - Math.round(absD * 10));
      });
    }

    render(0);

    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => render(self.progress),
    }) : null;

    items.forEach((item, idx) => {
      item.addEventListener('click', () => {
        const frac = idx / Math.max(1, count - 1);
        if (st) {
          const targetY = st.start + (st.end - st.start) * frac;
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        } else {
          render(frac);
        }
      });
    });

    global.__setDemoState = (val) => render(parseFloat(val) || 0);
    return { destroy: () => st && st.kill(), refresh: () => ScrollTrigger && ScrollTrigger.refresh() };
  }
  global.initCurvedScrollReel = initCurvedScrollReel;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initCurvedScrollReel(document));
  else initCurvedScrollReel(document);
})(window);
