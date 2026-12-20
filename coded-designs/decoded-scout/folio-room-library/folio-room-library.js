'use strict';
(function (global) {
  var BOOKS = [
    { t: 'Small Ideas, Big Change', cat: 'STRATEGY', bg: '#e85826', fg: '#171614', a: 'M. Lind', y: 2024, p: 248, r: '4.8' },
    { t: 'Type Weather', cat: 'TYPOGRAPHY', bg: '#3e78ff', fg: '#ffffff', a: 'K. Osei', y: 2023, p: 212, r: '4.9' },
    { t: 'Make it Matter', cat: 'TYPOGRAPHY', bg: '#c9b8f2', fg: '#171614', a: 'Theo Brandt', y: 2025, p: 176, r: '4.6' },
    { t: 'Shaping Identity', cat: 'BRANDING', bg: '#2f5b46', fg: '#ffffff', a: 'Elena Marsh', y: 2022, p: 304, r: '4.9' },
    { t: 'Rules of Marks', cat: 'BRANDING', bg: '#f4f0e8', fg: '#171614', a: 'H. Vogt', y: 2024, p: 280, r: '4.7' },
    { t: 'LOUD', cat: 'POSTERS', bg: '#ef5b1c', fg: '#171614', a: 'N. Sato', y: 2025, p: 192, r: '4.8' },
    { t: 'GRID', cat: 'LAYOUT', bg: '#ecebe6', fg: '#171614', a: 'J. Muller', y: 2021, p: 320, r: '5.0' },
    { t: 'Signal & Noise', cat: 'SYSTEMS', bg: '#d9df38', fg: '#171614', a: 'R. Alvarez', y: 2024, p: 264, r: '4.7' },
    { t: 'The Honest Page', cat: 'EDITORIAL', bg: '#f8f5ef', fg: '#171614', a: 'C. Laurent', y: 2023, p: 236, r: '4.8' },
    { t: 'Letters in Motion', cat: 'MOTION', bg: '#73b342', fg: '#171614', a: 'S. Park', y: 2025, p: 208, r: '4.9' },
    { t: 'Form & Ink', cat: 'PRINT', bg: '#f08db4', fg: '#ffffff', a: 'A. Weber', y: 2022, p: 254, r: '4.7' },
    { t: 'Silver Plate', cat: 'ARCHIVE', bg: '#c9c8c4', fg: '#171614', a: 'D. Novak', y: 2023, p: 290, r: '4.6' }
  ];

  function initFolioRoom(root) {
    root = root || document.querySelector('[data-anm-folio-room]');
    if (!root) return null;
    var ring = root.querySelector('[data-anm-frl-ring]');
    var mini = root.querySelector('[data-anm-frl-mini]');
    var detail = root.querySelector('[data-anm-frl-detail]');
    var book3d = root.querySelector('[data-anm-frl-book3d]');
    var flap = root.querySelector('[data-anm-frl-flap]');
    var countEl = root.querySelector('[data-anm-frl-count]');
    var shelfCount = 0;

    ring.innerHTML = '';
    var els = [];
    BOOKS.forEach(function (b, i) {
      var el = document.createElement('article');
      el.className = 'frl_book';
      el.style.background = b.bg;
      el.style.color = b.fg;
      el.innerHTML = '<strong>' + b.t + '</strong><span>' + b.a + '</span>';
      el.addEventListener('click', function () { openBook(b); });
      ring.appendChild(el);
      els.push(el);
    });

    function openBook(b) {
      book3d.classList.remove('is-opened');
      flap.style.background = b.bg;
      flap.style.color = b.fg;
      root.querySelector('[data-anm-frl-dtitle-cov]').textContent = b.t;
      root.querySelector('[data-anm-frl-dtitle-in]').textContent = b.t;
      root.querySelector('[data-anm-frl-dtitle]').textContent = b.t;
      root.querySelector('[data-anm-frl-dauthor]').textContent = 'by ' + b.a;
      root.querySelector('[data-anm-frl-deyebrow]').textContent = b.cat + ' · ' + b.y;
      root.querySelector('[data-anm-frl-dpages]').textContent = String(b.p);
      root.querySelector('[data-anm-frl-dyear]').textContent = String(b.y);
      root.querySelector('[data-anm-frl-drating]').textContent = b.r;
      detail.classList.add('is-open');
      detail.setAttribute('aria-hidden', 'false');
    }

    root.querySelector('[data-anm-frl-close]').addEventListener('click', function () {
      detail.classList.remove('is-open');
      detail.setAttribute('aria-hidden', 'true');
    });
    root.querySelector('[data-anm-frl-open-cover]').addEventListener('click', function () {
      book3d.classList.toggle('is-opened');
    });
    root.querySelector('[data-anm-frl-add]').addEventListener('click', function (e) {
      shelfCount++;
      countEl.textContent = String(shelfCount);
      e.target.textContent = 'On your shelf ✓';
      setTimeout(function () { e.target.textContent = 'Add to shelf'; }, 1400);
    });

    var mode = 'disk';
    var state = { angle: 0, vel: 0.0024 };
    var modeBtns = Array.prototype.slice.call(root.querySelectorAll('[data-anm-frl-mode]'));
    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.getAttribute('data-anm-frl-mode');
        modeBtns.forEach(function (x) { x.classList.toggle('is-active', x === btn); });
      });
    });

    var colorIdx = 0;
    setInterval(function () {
      colorIdx = (colorIdx + 1) % BOOKS.length;
      if (mini) mini.style.background = BOOKS[colorIdx].bg;
    }, 1100);

    function render() {
      var W = root.clientWidth || window.innerWidth;
      var H = root.clientHeight || window.innerHeight;
      var rx = Math.max(360, W * 0.41);
      var ry = Math.max(250, H * 0.40);
      for (var i = 0; i < els.length; i++) {
        if (mode === 'disk') {
          var a = (i / els.length) * Math.PI * 2 + state.angle;
          var x = Math.cos(a) * rx;
          var y = Math.sin(a) * ry;
          var deg = (Math.sin(a * 2) * 14);
          els[i].style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + deg.toFixed(1) + 'deg)';
        } else {
          var col = i % 4, row = Math.floor(i / 4);
          var gx = (col - 1.5) * 165;
          var gy = (row - 1) * 205;
          els[i].style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0) rotate(0deg)';
        }
      }
    }

    function tick() {
      if (mode === 'disk') {
        state.angle += state.vel;
        state.vel += (0.0024 - state.vel) * 0.04;
      }
      render();
    }
    if (global.gsap && global.gsap.ticker) global.gsap.ticker.add(tick);
    else (function loop() { tick(); requestAnimationFrame(loop); })();
    root.addEventListener('wheel', function (e) { state.vel += e.deltaY * 0.00025; }, { passive: true });
    render();
    return { openFirst: function () { openBook(BOOKS[3]); } };
  }
  global.initFolioRoom = initFolioRoom;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initFolioRoom(); });
  else initFolioRoom();
})(window);
