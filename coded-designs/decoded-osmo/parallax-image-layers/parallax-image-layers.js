/* Parallax Image Layers (parallax-image-layers) — Decoded from references/osmo/osmo-parallax-image-layers-1440x900.mp4 */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
  function initParallaxImageLayers(root) {
    const scope = root || document;
    const hero = scope.querySelector('[data-anm-parallax-layers]');
    if (!hero) return null;
    const layers = Array.from(hero.querySelectorAll('.pil_layer'));

    function update(p) {
      layers.forEach((l) => {
        const sp = parseFloat(l.dataset.speed || '0.5');
        l.style.transform = `translate3d(0, ${(p * (1 - sp) * 260).toFixed(1)}px, 0)`;
      });
    }
    update(0);

    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
      onUpdate: (self) => update(self.progress),
    }) : null;
    global.__setDemoState = (v) => update(parseFloat(v) || 0.45);
    return { destroy: () => st && st.kill() };
  }
  global.initParallaxImageLayers = initParallaxImageLayers;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initParallaxImageLayers(document));
  else initParallaxImageLayers(document);
})(window);
