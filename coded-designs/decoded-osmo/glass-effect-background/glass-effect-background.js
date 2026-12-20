/* Glass Effect Background (glass-effect-background) — Decoded from references/osmo/osmo-glass-effect-background-1440x900.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  function initGlassEffectBackground(root) {
    const scope = root || document;
    const page = scope.querySelector('[data-anm-glass-bg]');
    if (!page) return null;
    const nav = page.querySelector('[data-anm-geb-nav]');
    const heroImg = page.querySelector('.geb_hero_img');
    const lightSec = page.querySelector('[data-anm-geb-light]');
    const card = page.querySelector('[data-anm-geb-card]');
    const triggers = [];

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      if (heroImg) {
        const t1 = gsap.to(heroImg, {
          yPercent: 12, ease: 'none',
          scrollTrigger: { trigger: page.querySelector('[data-anm-geb-hero]'), start: 'top top', end: 'bottom top', scrub: true },
        });
        triggers.push(t1.scrollTrigger);
      }
      if (lightSec && nav) {
        const t2 = ScrollTrigger.create({
          trigger: lightSec, start: 'top 64px', end: 'bottom 64px',
          onEnter: () => nav.classList.add('is-light-bg'),
          onLeave: () => nav.classList.remove('is-light-bg'),
          onEnterBack: () => nav.classList.add('is-light-bg'),
          onLeaveBack: () => nav.classList.remove('is-light-bg'),
        });
        triggers.push(t2);
      }
      if (card) {
        const t3 = gsap.fromTo(card, { y: 40, scale: 0.94 }, {
          y: -20, scale: 1.02, ease: 'none',
          scrollTrigger: { trigger: page.querySelector('[data-anm-geb-feature]'), start: 'top bottom', end: 'bottom top', scrub: true },
        });
        triggers.push(t3.scrollTrigger);
      }
    }

    return { destroy: () => triggers.forEach((st) => st && st.kill()) };
  }

  global.initGlassEffectBackground = initGlassEffectBackground;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initGlassEffectBackground(document));
  else initGlassEffectBackground(document);
})(window);
