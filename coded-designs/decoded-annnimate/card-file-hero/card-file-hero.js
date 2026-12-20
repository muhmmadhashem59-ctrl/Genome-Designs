/* Card File Hero (card-file-hero) — Decoded from references/annnimate/annnimate-card-file-hero.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  var CLUBS = [
    { name: 'Ridge riders', price: '€180' },
    { name: 'Century club', price: '€130' },
    { name: 'Snow line', price: '€160' },
    { name: 'Foreshore', price: '€90' },
    { name: 'Night criterium', price: '€120' },
    { name: 'Dawn riders', price: '€110' },
    { name: 'Downhill school', price: '€190' },
    { name: 'Hut to hut', price: '€420' },
    { name: 'Rally league', price: '€230' },
    { name: 'Longboard club', price: '€200' },
    { name: 'Fog line trail', price: '€170' },
    { name: 'Coast salt swim', price: '€110' },
    { name: 'Road club', price: '€140' },
    { name: 'Court nights', price: '€160' },
    { name: 'Meadow run', price: '€120' },
    { name: 'Gravel camp', price: '€280' }
  ];

  function initCardFileHero(root) {
    root = root || document.querySelector('[data-anm-card-file-hero]');
    if (!root) return null;
    var deck = root.querySelector('[data-anm-cfh-deck]');
    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];

    deck.innerHTML = '';
    var cards = [];

    CLUBS.forEach(function (club, i) {
      var card = document.createElement('article');
      card.className = 'cfh_card';
      card.dataset.index = String(i);
      var src = photos.length ? photos[i % photos.length] : '';
      card.innerHTML =
        '<div class="cfh_card_tab"><strong>' + club.name + '</strong><span>' + club.price + '</span></div>' +
        '<img class="cfh_card_img" src="' + src + '" alt="' + club.name + '" />';
      deck.appendChild(card);
      cards.push(card);
    });

    function layout(activeIdx) {
      var W = root.clientWidth || window.innerWidth;
      var H = root.clientHeight || window.innerHeight;
      var n = cards.length;
      cards.forEach(function (card, i) {
        var t = i / (n - 1);
        var baseX = -18 + t * (W * 0.84);
        var baseY = H * 0.34 + t * (H * 0.50);
        var isActive = (i === activeIdx);
        var liftY = isActive ? -H * 0.28 : 0;
        var shiftX = (activeIdx >= 0 && i > activeIdx) ? 26 : 0;
        var rot = -5.5 + t * 2.5 + (isActive ? 4.2 : 0);

        card.style.zIndex = String(isActive ? 35 : (10 + i));
        if (global.gsap) {
          global.gsap.to(card, {
            x: baseX + shiftX,
            y: baseY + liftY,
            rotation: rot,
            scale: isActive ? 1.05 : 1,
            duration: 0.48,
            ease: 'power3.out',
            overwrite: 'auto'
          });
        } else {
          card.style.transform = 'translate3d(' + (baseX + shiftX) + 'px,' + (baseY + liftY) + 'px,0) rotate(' + rot + 'deg)';
        }
      });
    }

    cards.forEach(function (card, idx) {
      card.addEventListener('pointerenter', function () { layout(idx); });
      card.addEventListener('click', function () { layout(idx); });
    });
    deck.addEventListener('pointerleave', function () { layout(-1); });
    window.addEventListener('resize', function () { layout(-1); });

    // Initial diagonal cascade
    layout(-1);
    return { focus: layout };
  }

  global.initCardFileHero = initCardFileHero;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initCardFileHero(); });
  } else {
    initCardFileHero();
  }
})(window);
