/* Sticky Steps Basic (sticky-steps-basic) — Decoded from references/osmo/osmo-sticky-steps-basic-1440x900.mp4 */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
  function initStickyStepsBasic(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-sticky-steps]');
    if (!sec) return null;
    const steps = Array.from(sec.querySelectorAll('.ssb_step'));
    const imgs = Array.from(sec.querySelectorAll('.ssb_oval img'));

    function setActive(idx) {
      steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
      imgs.forEach((im, i) => im.classList.toggle('is-active', i === idx));
    }

    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
    }) : null;
    global.__setDemoState = (stIdx) => setActive(parseInt(stIdx, 10) || 1);
    return { destroy: () => st && st.kill() };
  }
  global.initStickyStepsBasic = initStickyStepsBasic;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initStickyStepsBasic(document));
  else initStickyStepsBasic(document);
})(window);
