'use strict';
(function (global) {
  var CARDS = [
    { brand: 'KESSLER', title: 'The Kessler vision: materials that outlast the people who made them.', meta: 'Manifesto · 6 min', tag: '<h1>The Kessler vision</h1>\n<p>Materials that outlast the people who made them.</p>\n<meta tokens="48" saved="91%"/>' },
    { brand: 'KESSLER ALLOY', title: 'The carbon-negative structural alloy.', meta: 'Spec sheet · 4 min', tag: '<h1>Carbon-negative alloy</h1>\n<p>Zero-slag forged titanium lattice for aerospace frames.</p>\n<meta tokens="52" saved="89%"/>' },
    { brand: 'NORTHFOLD', title: 'Quiet acoustic panels milled from recycled wool.', meta: 'Catalog · 3 min', tag: '<h1>Acoustic panels</h1>\n<p>Milled from post-industrial Nordic wool fiber.</p>\n<meta tokens="41" saved="92%"/>' },
    { brand: 'MERID LAB', title: 'Every spoke tensioned by hand in Vienna.', meta: 'Journal · 5 min', tag: '<h1>Hand-built wheels</h1>\n<p>Laced, trued, and stress-relieved across 3 weeks.</p>\n<meta tokens="44" saved="88%"/>' }
  ];

  function initDistill(root) {
    root = root || document.querySelector('[data-anm-distill]');
    if (!root) return null;
    var trackVis = root.querySelector('[data-anm-dst-track-visual]');
    var trackCode = root.querySelector('[data-anm-dst-track-code]');
    var savedEl = root.querySelector('[data-anm-dst-saved]');
    var canvas = root.querySelector('[data-anm-dst-sparks]');
    var ctx = canvas.getContext('2d');
    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];

    var allCards = CARDS.concat(CARDS);
    trackVis.innerHTML = '';
    trackCode.innerHTML = '';
    allCards.forEach(function (c, i) {
      var vc = document.createElement('div');
      vc.className = 'dst_vis_card';
      vc.innerHTML =
        '<img src="' + (photos.length ? photos[i % photos.length] : '') + '" alt="" />' +
        '<div class="dst_vis_inner"><div class="dst_vis_top">' + c.brand + '</div><h3>' + c.title + '</h3><div class="dst_vis_foot">' + c.meta + '</div></div>';
      trackVis.appendChild(vc);

      var cc = document.createElement('div');
      cc.className = 'dst_code_card';
      cc.innerHTML = '<b>&lt;article&gt;</b>\n  ' + c.tag.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '\n<b>&lt;/article&gt;</b>';
      trackCode.appendChild(cc);
    });

    // Live ember sparks flying off the vertical laser line
    var sparks = [];
    for (var s = 0; s < 75; s++) {
      sparks.push({ x: 0, y: Math.random(), vx: 0.6 + Math.random() * 2.8, vy: (Math.random() - 0.5) * 1.4, life: Math.random(), sz: 1.2 + Math.random() * 2.2 });
    }
    function resize() {
      var r = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width));
      canvas.height = Math.max(1, Math.floor(r.height));
    }
    resize();
    window.addEventListener('resize', resize);

    var x = 0;
    var loopW = CARDS.length * (440 + 28);
    function tick() {
      x = (x + 1.4) % loopW;
      var tr = 'translate3d(' + (-x).toFixed(1) + 'px,0,0)';
      trackVis.style.transform = tr;
      trackCode.style.transform = tr;

      if (savedEl) {
        var val = 24200 + Math.round(Math.sin(x * 0.02) * 3800);
        savedEl.textContent = '-' + val.toLocaleString();
      }

      var W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      var bx = W * 0.5;
      for (var i = 0; i < sparks.length; i++) {
        var p = sparks[i];
        p.x += p.vx;
        p.y += p.vy * 0.0025;
        p.life -= 0.022;
        if (p.life <= 0) {
          p.x = 0;
          p.y = 0.14 + Math.random() * 0.82;
          p.vx = (Math.random() > 0.25 ? 1 : -0.6) * (0.8 + Math.random() * 3.0);
          p.vy = (Math.random() - 0.5) * 1.8;
          p.life = 0.5 + Math.random() * 0.5;
        }
        ctx.fillStyle = 'rgba(255, 112, 36, ' + p.life.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(bx + p.x, p.y * H, p.sz, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (global.gsap && global.gsap.ticker) global.gsap.ticker.add(tick);
    else (function loop() { tick(); requestAnimationFrame(loop); })();
    return { destroy: function () { if (global.gsap) global.gsap.ticker.remove(tick); } };
  }
  global.initDistill = initDistill;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initDistill(); });
  else initDistill();
})(window);
