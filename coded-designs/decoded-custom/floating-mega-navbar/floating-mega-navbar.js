/* Floating Mega Navbar (floating-mega-navbar) — Decoded from references/custom/522184d8579fc4a04179d6dee011d39fe9956e3f9929202cfe33afb615122190.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initFloatingMegaNavbar(root) {
    root = root || document.querySelector('[data-anm-floating-mega-navbar]');
    if (!root) return null;

    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];
    var heroBg = root.querySelector('[data-anm-fmn-hero]');
    var previewImg = root.querySelector('[data-anm-fmn-preview]');
    var expImgs = root.querySelectorAll('[data-anm-fmn-exp]');

    var swapPhotos = [photos[4] || '', photos[5] || '', photos[6] || '', photos[7] || ''];
    if (heroBg && photos[4]) heroBg.src = photos[4];
    if (previewImg && swapPhotos[0]) previewImg.src = swapPhotos[0];
    if (expImgs[0] && photos[6]) expImgs[0].src = photos[6];
    if (expImgs[1] && photos[1]) expImgs[1].src = photos[1];

    var header = root.querySelector('[data-anm-fmn-header]');
    var bridge = root.querySelector('[data-anm-fmn-bridge]');
    var triggers = Array.prototype.slice.call(root.querySelectorAll('[data-anm-fmn-trigger]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[data-anm-fmn-panel]'));
    var swapBtns = Array.prototype.slice.call(root.querySelectorAll('[data-anm-fmn-swap]'));

    var activeKey = null;
    var closeTimer = null;

    function cancelClose() {
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    }
    function scheduleClose() {
      cancelClose();
      closeTimer = setTimeout(function () { openPanel(null); }, 260);
    }

    function openPanel(key) {
      cancelClose();
      activeKey = key;
      triggers.forEach(function (t) {
        t.classList.toggle('is-open', t.getAttribute('data-anm-fmn-trigger') === key);
      });
      panels.forEach(function (p) {
        var match = p.getAttribute('data-anm-fmn-panel') === key;
        p.classList.toggle('is-visible', match);
        if (match && global.gsap) {
          global.gsap.fromTo(p,
            { opacity: 0, y: -8, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out', overwrite: 'auto' }
          );
        }
      });
    }

    triggers.forEach(function (btn) {
      var key = btn.getAttribute('data-anm-fmn-trigger');
      btn.addEventListener('pointerenter', function () { openPanel(key); });
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        openPanel(activeKey === key ? null : key);
      });
      btn.addEventListener('pointerleave', scheduleClose);
    });

    bridge.addEventListener('pointerenter', cancelClose);
    bridge.addEventListener('pointerleave', scheduleClose);
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target)) openPanel(null);
    });

    swapBtns.forEach(function (btn) {
      var idx = parseInt(btn.getAttribute('data-anm-fmn-swap') || '0', 10);
      function activate() {
        swapBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        if (previewImg && swapPhotos[idx]) previewImg.src = swapPhotos[idx];
      }
      btn.addEventListener('pointerenter', activate);
      btn.addEventListener('click', activate);
    });

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return { openPanel: openPanel };
  }

  global.initFloatingMegaNavbar = initFloatingMegaNavbar;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initFloatingMegaNavbar(); });
  } else {
    initFloatingMegaNavbar();
  }
})(window);
