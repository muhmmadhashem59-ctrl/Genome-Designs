/* Curved Wipe Page Transition (curved-wipe-page-transition) — Decoded from references/osmo/osmo-curved-wipe-page-transition-1440x900.mp4 */
'use strict';
(function (global) {
  function initCurvedWipePageTransition(root) {
    const scope = root || document;
    const app = scope.querySelector('[data-anm-curved-wipe]');
    if (!app) return null;
    const curtain = app.querySelector('[data-anm-cwt-curtain]');
    const tabs = Array.from(app.querySelectorAll('.cwt_tab'));
    const pages = Array.from(app.querySelectorAll('.cwt_page'));
    let busy = false;

    function switchTo(target) {
      if (busy) return;
      busy = true;
      tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.target === target));
      if (typeof gsap !== 'undefined') {
        gsap.timeline({ onComplete: () => { busy = false; } })
          .fromTo(curtain, { y: '115%' }, { y: '0%', duration: 0.65, ease: 'expo.inOut' })
          .add(() => pages.forEach((p) => p.classList.toggle('is-active', p.dataset.page === target)))
          .to(curtain, { y: '-115%', duration: 0.68, delay: 0.25, ease: 'expo.inOut' });
      } else {
        pages.forEach((p) => p.classList.toggle('is-active', p.dataset.page === target));
        busy = false;
      }
    }

    tabs.forEach((t) => t.addEventListener('click', () => switchTo(t.dataset.target)));
    global.__setDemoState = (st) => {
      if (st === 'mid') curtain.style.transform = 'translateY(0%)';
      else if (st === 'b') { curtain.style.transform = 'translateY(-115%)'; pages.forEach((p) => p.classList.toggle('is-active', p.dataset.page === 'b')); }
    };
    return { destroy: () => {} };
  }
  global.initCurvedWipePageTransition = initCurvedWipePageTransition;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initCurvedWipePageTransition(document));
  else initCurvedWipePageTransition(document);
})(window);
