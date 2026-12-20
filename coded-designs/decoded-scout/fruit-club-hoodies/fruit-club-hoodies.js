'use strict';
(function (global) {
  var PRODUCTS = [
    { num: '01', short: 'Olive', name: 'Olive Grove Hoodie', bg: '#62743b', key: 'hoodie_olive', desc: 'Earthy Mediterranean olive on heavyweight 480gsm loopback cotton.' },
    { num: '02', short: 'Berry', name: 'Berry Wash Hoodie', bg: '#a44866', key: 'hoodie_berry', desc: 'Sun-faded berry dye with dropped shoulders and deep kangaroo pocket.' },
    { num: '03', short: 'Tangerine', name: 'Tangerine Hoodie', bg: '#e87d28', key: 'hoodie_tangerine', desc: 'A bright citrus shade on heavyweight cotton. Relaxed boxy fit.' },
    { num: '04', short: 'Plum', name: 'Plum Bloom Hoodie', bg: '#724c78', key: 'hoodie_plum', desc: 'Deep twilight plum garment-washed for an ultra-soft vintage handfeel.' }
  ];

  function initFruitClub(root) {
    root = root || document.querySelector('[data-anm-fruit-club]');
    if (!root) return null;
    var colsWrap = root.querySelector('[data-anm-fch-cols]');
    var detail = root.querySelector('[data-anm-fch-detail]');
    var bagEl = root.querySelector('[data-anm-fch-bag]');
    var assets = global.SCOUT_ASSETS || {};
    var bagCount = 0;

    colsWrap.innerHTML = '';
    PRODUCTS.forEach(function (p, i) {
      var col = document.createElement('article');
      col.className = 'fch_col' + (i === 2 ? ' is-active' : '');
      col.innerHTML =
        '<div class="fch_col_img_wrap"><img class="fch_col_img" src="' + (assets[p.key] || '') + '" alt="' + p.name + '" /></div>' +
        '<div class="fch_col_meta"><span>' + p.num + '</span><strong>' + p.name + '</strong><small>Heavyweight cotton</small><div class="fch_view_pill">View more &rsaquo;</div></div>';

      function setFlood(on) {
        col.style.background = on ? p.bg : '#ffffff';
        col.style.color = on ? '#ffffff' : '#1a1a1a';
      }
      if (i === 2) setFlood(true);
      col.addEventListener('pointerenter', function () {
        Array.prototype.forEach.call(colsWrap.children, function (c) {
          c.classList.remove('is-active');
          c.style.background = '#ffffff';
          c.style.color = '#1a1a1a';
        });
        col.classList.add('is-active');
        setFlood(true);
      });
      col.addEventListener('click', function () { openProduct(p); });
      colsWrap.appendChild(col);
    });

    function openProduct(p) {
      detail.style.background = p.bg;
      root.querySelector('[data-anm-fch-giant]').textContent = p.short;
      root.querySelector('[data-anm-fch-img]').src = assets[p.key] || '';
      root.querySelector('[data-anm-fch-num]').textContent = p.num;
      root.querySelector('[data-anm-fch-name]').textContent = p.name;
      root.querySelector('[data-anm-fch-desc]').textContent = p.desc;
      detail.classList.add('is-open');
      detail.setAttribute('aria-hidden', 'false');
      if (global.gsap) {
        global.gsap.fromTo(detail, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.42, ease: 'expo.out' });
      }
    }

    root.querySelector('[data-anm-fch-back]').addEventListener('click', function () {
      detail.classList.remove('is-open');
      detail.setAttribute('aria-hidden', 'true');
    });
    root.querySelectorAll('[data-anm-fch-sizes] button').forEach(function (b) {
      b.addEventListener('click', function () {
        root.querySelectorAll('[data-anm-fch-sizes] button').forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
      });
    });
    root.querySelector('[data-anm-fch-add]').addEventListener('click', function (e) {
      bagCount++;
      bagEl.textContent = String(bagCount);
      e.target.textContent = 'Added ✓';
      setTimeout(function () { e.target.textContent = 'Add to bag'; }, 1200);
    });

    return { openTangerine: function () { openProduct(PRODUCTS[2]); } };
  }
  global.initFruitClub = initFruitClub;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initFruitClub(); });
  else initFruitClub();
})(window);
