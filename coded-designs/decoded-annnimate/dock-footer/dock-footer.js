/* Dock Footer (dock-footer) — Decoded from references/annnimate/annnimate-dock-footer.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initDockFooter(root) {
    root = root || document.querySelector('[data-anm-dock-footer]');
    if (!root) return null;
    var bg = root.querySelector('[data-anm-df-bg]');
    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];
    if (bg && photos[5]) bg.src = photos[5];

    var dock = root.querySelector('[data-anm-df-dock]');
    var pillView = root.querySelector('[data-anm-df-pill]');
    var cardView = root.querySelector('[data-anm-df-card]');
    var cols = root.querySelector('[data-anm-df-cols]');
    var links = Array.prototype.slice.call(root.querySelectorAll('[data-anm-df-link]'));
    var openBtn = root.querySelector('[data-anm-df-open]');
    var closeBtn = root.querySelector('[data-anm-df-close]');
    var topBtn = root.querySelector('[data-anm-df-top]');
    var isOpen = false;

    function toggle(open) {
      if (isOpen === open) return;
      isOpen = open;
      cardView.setAttribute('aria-hidden', open ? 'false' : 'true');

      if (!global.gsap) return;
      var tl = global.gsap.timeline();
      if (open) {
        pillView.style.pointerEvents = 'none';
        cardView.style.pointerEvents = 'auto';
        tl.to(pillView, { opacity: 0, duration: 0.16 }, 0);
        tl.to(cols, { opacity: 0.18, filter: 'blur(4px)', duration: 0.35 }, 0);
        tl.to(dock, { width: 320, height: 210, borderRadius: 20, duration: 0.52, ease: 'expo.out' }, 0.04);
        tl.to(cardView, { opacity: 1, duration: 0.25 }, 0.18);
        tl.fromTo(links, { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.045, duration: 0.32, ease: 'power3.out' }, 0.2);
      } else {
        cardView.style.pointerEvents = 'none';
        pillView.style.pointerEvents = 'auto';
        tl.to(cardView, { opacity: 0, duration: 0.18 }, 0);
        tl.to(dock, { width: 146, height: 46, borderRadius: 999, duration: 0.46, ease: 'expo.inOut' }, 0.06);
        tl.to(cols, { opacity: 1, filter: 'blur(0px)', duration: 0.35 }, 0.12);
        tl.to(pillView, { opacity: 1, duration: 0.22 }, 0.28);
      }
    }

    openBtn.addEventListener('click', function () { toggle(true); });
    closeBtn.addEventListener('click', function () { toggle(false); });
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    return { open: function () { toggle(true); }, close: function () { toggle(false); } };
  }

  global.initDockFooter = initDockFooter;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initDockFooter(); });
  } else {
    initDockFooter();
  }
})(window);
