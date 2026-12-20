/* Curtain Reveal Footer (curtain-reveal-footer) — Decoded from references/custom/c5f184ccd855ea24dbdd848c707ce98e25552322aea4cb077c2771e757d7cf42.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initCurtainRevealFooter(root) {
    root = root || document.querySelector('[data-anm-curtain-footer]');
    if (!root) return null;

    var bg = root.querySelector('[data-anm-crf-bg]');
    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];
    if (bg && photos[4]) bg.src = photos[4];

    var hero = root.querySelector('[data-anm-crf-hero]');
    var footer = root.querySelector('[data-anm-crf-footer]');
    var topBtn = root.querySelector('[data-anm-crf-top]');
    var zone = root.querySelector('.crf_reveal_zone');

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (global.gsap && global.ScrollTrigger) {
      global.gsap.registerPlugin(global.ScrollTrigger);
      var tl = global.gsap.timeline({
        scrollTrigger: {
          trigger: zone,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45
        }
      });
      tl.to(hero, { y: -140, opacity: 0, duration: 0.45, ease: 'none' }, 0);
      tl.fromTo(footer, { yPercent: 105 }, { yPercent: 0, duration: 0.75, ease: 'none' }, 0.12);
      global.ScrollTrigger.refresh();
    } else if (footer) {
      footer.style.transform = 'translateY(0%)';
    }

    return { destroy: function () {} };
  }

  global.initCurtainRevealFooter = initCurtainRevealFooter;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initCurtainRevealFooter(); });
  } else {
    initCurtainRevealFooter();
  }
})(window);
