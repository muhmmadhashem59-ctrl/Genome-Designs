'use strict';
(function (global) {
  var BOOKS = [
    { t: 'Winter Light', a: 'H. Lind', c: '#213a32' },
    { t: 'A Brighter Tomorrow', a: 'M. Sato', c: '#eceae4', dark: true },
    { t: 'The Weight of Air', a: 'E. Vance', c: '#f2eee8', dark: true },
    { t: 'Ember & Ash', a: 'R. Alvarez', c: '#b83214' },
    { t: 'Blue Sky', a: 'C. Moreau', c: '#1246e8' },
    { t: 'Quiet Geometry', a: 'S. Park', c: '#e0241a' },
    { t: 'OPEN WATER', a: 'C. Nelson', c: '#14867e' },
    { t: 'The Glass Garden', a: 'L. Novak', c: '#283226' },
    { t: 'Lessons in Form', a: 'A. Weber', c: '#f4f2ec', dark: true },
    { t: 'THE BRIGHTER WAY', a: 'D. Okafor', c: '#ece186', dark: true },
    { t: 'WILD SALT', a: 'N. Solberg', c: '#1a5a6e' },
    { t: 'Night Coast', a: 'J. Kova', c: '#1d222c' }
  ];

  function initFolioBooks(root) {
    root = root || document.querySelector('[data-anm-folio-books]');
    if (!root) return null;
    var shelf = root.querySelector('[data-anm-fbh-shelf]');
    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];

    shelf.innerHTML = '';
    var els = [];
    BOOKS.forEach(function (b, i) {
      var el = document.createElement('article');
      el.className = 'fbh_book';
      el.style.background = b.c;
      el.style.color = b.dark ? '#141414' : '#ffffff';
      el.innerHTML =
        (b.dark ? '' : '<img src="' + (photos.length ? photos[i % photos.length] : '') + '" alt="" />') +
        '<div class="fbh_book_cover"><strong>' + b.t + '</strong><span>' + b.a + '</span></div>';
      shelf.appendChild(el);
      els.push(el);
    });

    function layout(active) {
      var W = root.clientWidth || window.innerWidth;
      var H = root.clientHeight || window.innerHeight;
      var n = els.length;
      els.forEach(function (el, i) {
        var t = i / (n - 1);
        var x = -10 + t * (W * 0.84);
        var y = H * 0.36 + t * (H * 0.44);
        var isAct = (i === active);
        var lift = isAct ? -95 : 0;
        var sc = 0.84 + t * 0.28 + (isAct ? 0.08 : 0);
        el.style.zIndex = String(isAct ? 40 : (10 + i));
        if (global.gsap) {
          global.gsap.to(el, {
            x: x, y: y + lift, scale: sc, rotateY: isAct ? -4 : -14,
            duration: 0.45, ease: 'power3.out', overwrite: 'auto'
          });
        } else {
          el.style.transform = 'translate3d(' + x + 'px,' + (y + lift) + 'px,0) scale(' + sc + ')';
        }
      });
    }

    els.forEach(function (el, idx) {
      el.addEventListener('pointerenter', function () { layout(idx); });
      el.addEventListener('click', function () { layout(idx); });
    });
    shelf.addEventListener('pointerleave', function () { layout(-1); });
    window.addEventListener('resize', function () { layout(-1); });
    layout(-1);
    return { focus: layout };
  }
  global.initFolioBooks = initFolioBooks;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initFolioBooks(); });
  else initFolioBooks();
})(window);
