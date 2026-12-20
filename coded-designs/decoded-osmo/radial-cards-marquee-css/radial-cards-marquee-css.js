/* Radial Cards Marquee (radial-cards-marquee-css) — Decoded from references/osmo/osmo-radial-cards-marquee-css-1440x900.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  var CARDS = [
    'Pixelate Image Render Effect',
    'Directional List Hover',
    'Flick Cards Slider',
    'Face Follow Cursor (Mascot)',
    'Liquid Glass Carousel',
    'Infinite Dome Grid',
    'Spatial Cards Slider',
    'Curved Wipe Transition',
    'Wavy Accordion',
    'Parallax Image Layers',
    'Folder Tabs Showcase',
    'Number Odometer Counter'
  ];

  function initRadialCardsMarquee(root) {
    root = root || document.querySelector('[data-anm-radial-marquee]');
    if (!root) return null;
    var wheel = root.querySelector('[data-anm-rcm-wheel]');
    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];

    wheel.innerHTML = '';
    var items = [];
    CARDS.forEach(function (title, i) {
      var card = document.createElement('article');
      card.className = 'rcm_card';
      var src = photos.length ? photos[i % photos.length] : '';
      card.innerHTML =
        '<div class="rcm_card_media"><img src="' + src + '" alt="' + title + '" /></div>' +
        '<div class="rcm_card_label">' + title + '</div>';
      wheel.appendChild(card);
      items.push(card);
    });

    function layoutCards() {
      var R = window.innerHeight * 0.98;
      var n = items.length;
      for (var i = 0; i < n; i++) {
        var deg = (i / n) * 360;
        var rad = (deg - 90) * (Math.PI / 180);
        var x = Math.cos(rad) * R;
        var y = Math.sin(rad) * R;
        items[i].style.left = x.toFixed(1) + 'px';
        items[i].style.top = y.toFixed(1) + 'px';
        items[i].style.transform = 'translate(-50%, -50%) rotate(' + deg.toFixed(2) + 'deg)';
      }
    }
    layoutCards();
    window.addEventListener('resize', layoutCards);

    var state = { rot: 0, speed: 0.085, paused: false };
    wheel.addEventListener('pointerenter', function () { state.paused = true; });
    wheel.addEventListener('pointerleave', function () { state.paused = false; });

    function tick() {
      if (!state.paused) state.rot -= state.speed;
      wheel.style.transform = 'rotate(' + state.rot.toFixed(3) + 'deg)';
    }

    if (global.gsap && global.gsap.ticker) {
      global.gsap.ticker.add(tick);
    } else {
      (function loop() { tick(); requestAnimationFrame(loop); })();
    }

    return { destroy: function () { if (global.gsap) global.gsap.ticker.remove(tick); } };
  }

  global.initRadialCardsMarquee = initRadialCardsMarquee;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initRadialCardsMarquee(); });
  } else {
    initRadialCardsMarquee();
  }
})(window);
