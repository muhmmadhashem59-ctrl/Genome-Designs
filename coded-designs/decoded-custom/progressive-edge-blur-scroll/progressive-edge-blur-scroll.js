/* Progressive Edge Blur Scroll (progressive-edge-blur-scroll) — Decoded from references/custom/preview.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  function initProgressiveEdgeBlurScroll(root) {
    const scope = root || document;
    const wrap = scope.querySelector('[data-anm-edge-blur]');
    if (!wrap) return null;
    const blurs = wrap.querySelectorAll('.peb_blur');
    let st = null;
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      st = ScrollTrigger.create({
        trigger: wrap, start: 'top top', end: 'bottom bottom',
        onUpdate: (self) => {
          const boost = Math.min(45, Math.abs(self.getVelocity()) * 0.012);
          gsap.to(blurs, { height: 170 + boost, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
        },
      });
    }
    return { destroy: () => st && st.kill() };
  }

  global.initProgressiveEdgeBlurScroll = initProgressiveEdgeBlurScroll;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initProgressiveEdgeBlurScroll(document));
  else initProgressiveEdgeBlurScroll(document);
})(window);
