/* Stacking Sticky Cards Bounce (stacking-sticky-cards-bounce) — Decoded from references/osmo/osmo-stacking-sticky-cards-bounce-1440x900.mp4 */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
  function initStackingStickyCardsBounce(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-bounce-stack]');
    if (!sec) return null;
    const cards = Array.from(sec.querySelectorAll('.ssc_card'));

    function update(p) {
      const vh = window.innerHeight || 800;
      cards.forEach((card, i) => {
        const enterStart = i * 0.28;
        const enterP = Math.max(0, Math.min(1, (p - enterStart) / 0.32));
        // Springy ease-out overshoot
        const back = 1 + 1.15 * Math.pow(enterP - 1, 3) + 0.35 * Math.pow(enterP - 1, 2);
        const y = (1 - Math.min(1.06, back)) * (vh * 0.85) + i * 24;
        const behind = Math.max(0, (p - (enterStart + 0.32)) * 2.2);
        const scale = Math.max(0.88, 1 - behind * 0.06);
        const rot = (i % 2 === 0 ? -1 : 1) * (behind * 4.5 + (1 - enterP) * 6);
        card.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.zIndex = String(i + 1);
      });
    }
    update(0.55);

    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => update(self.progress),
    }) : null;
    global.__setDemoState = (v) => update(parseFloat(v) || 0.55);
    return { destroy: () => st && st.kill() };
  }
  global.initStackingStickyCardsBounce = initStackingStickyCardsBounce;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initStackingStickyCardsBounce(document));
  else initStackingStickyCardsBounce(document);
})(window);
