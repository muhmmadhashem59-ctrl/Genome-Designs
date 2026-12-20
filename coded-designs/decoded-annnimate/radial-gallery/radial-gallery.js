/* Radial Gallery (radial-gallery) — Decoded from references/annnimate/annnimate-radial-gallery.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initRadialGallery(root) {
    root = root || document.querySelector('[data-anm-radial-gallery]');
    if (!root) return null;
    var wheel = root.querySelector('[data-anm-rg-wheel]');
    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];

    var COUNT = 14;
    wheel.innerHTML = '';
    var cards = [];
    for (var i = 0; i < COUNT; i++) {
      var el = document.createElement('div');
      el.className = 'rg_card';
      var img = document.createElement('img');
      if (photos.length) img.src = photos[i % photos.length];
      img.alt = 'Route ' + (i + 1);
      el.appendChild(img);
      wheel.appendChild(el);
      cards.push(el);
    }

    var state = { angle: 0, vel: 0.0022, dragging: false, lastX: 0 };

    function render() {
      var W = root.clientWidth || window.innerWidth;
      var H = root.clientHeight || window.innerHeight;
      var rxInner = Math.max(300, W * 0.31);
      var rxOuter = Math.max(430, W * 0.47);
      var ryInner = Math.max(230, H * 0.34);
      var ryOuter = Math.max(330, H * 0.48);

      for (var i = 0; i < cards.length; i++) {
        var ring = i % 2; // two-wing staggered inner & outer starburst
        var a = (i / COUNT) * Math.PI * 2 + state.angle * (ring === 0 ? 1 : -0.65);
        var clearCenter = 1 + Math.pow(Math.abs(Math.sin(a)), 3) * 0.24;
        var rx = (ring === 0 ? rxInner : rxOuter) * clearCenter;
        var ry = (ring === 0 ? ryInner : ryOuter) * clearCenter;
        var x = Math.cos(a) * rx;
        var y = Math.sin(a) * ry;
        var deg = Math.atan2(y, x) * (180 / Math.PI);
        cards[i].style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + deg.toFixed(1) + 'deg)';
      }
    }

    function tick() {
      if (!state.dragging) {
        state.angle += state.vel;
        state.vel += (0.0022 - state.vel) * 0.04;
      }
      render();
    }

    if (global.gsap && global.gsap.ticker) {
      global.gsap.ticker.add(tick);
    } else {
      (function loop() { tick(); requestAnimationFrame(loop); })();
    }

    root.addEventListener('wheel', function (e) { state.vel += e.deltaY * 0.00028; }, { passive: true });
    root.addEventListener('pointerdown', function (e) { state.dragging = true; state.lastX = e.clientX; });
    window.addEventListener('pointermove', function (e) {
      if (!state.dragging) return;
      var dx = e.clientX - state.lastX;
      state.lastX = e.clientX;
      state.angle += dx * 0.0045;
      state.vel = dx * 0.002;
    });
    window.addEventListener('pointerup', function () { state.dragging = false; });

    render();
    return { destroy: function () { if (global.gsap) global.gsap.ticker.remove(tick); } };
  }

  global.initRadialGallery = initRadialGallery;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initRadialGallery(); });
  } else {
    initRadialGallery();
  }
})(window);
