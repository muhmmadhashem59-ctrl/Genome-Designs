'use strict';
(function (global) {
  function initHadal(root) {
    root = root || document.querySelector('[data-anm-hadal]');
    if (!root) return null;
    var canvas = root.querySelector('[data-anm-hdl-canvas]');
    var ctx = canvas.getContext('2d');
    var stage = root.querySelector('[data-anm-hdl-stage]');
    var rbWrap = root.querySelector('[data-anm-hdl-rebalance]');
    var qtyEl = root.querySelector('[data-anm-hdl-qty]');
    var fromEl = root.querySelector('[data-anm-hdl-from]');
    var outEl = root.querySelector('[data-anm-hdl-out]');
    var costEl = root.querySelector('[data-anm-hdl-cost]');
    var outCostEl = root.querySelector('[data-anm-hdl-out-cost]');
    var ctaEl = root.querySelector('[data-anm-hdl-cta]');

    var urls = global.ANM_SEQ_FRAMES || [];
    var imgs = [];
    var prog = { v: 0 };

    function updateCalc() {
      var q = Math.max(8, parseInt(qtyEl.value || '64', 10));
      var rate = fromEl.value === 'H100' ? 2.18 : (fromEl.value === 'A100' ? 1.29 : 0.94);
      var cost = (q * rate).toFixed(2);
      var b200 = Math.max(1, Math.round((q * rate) / 4.36));
      outEl.textContent = String(b200);
      costEl.textContent = '$' + cost + ' / hour';
      outCostEl.textContent = '$' + cost + ' / hour';
    }
    qtyEl.addEventListener('input', updateCalc);
    fromEl.addEventListener('change', updateCalc);
    ctaEl.addEventListener('click', function () {
      ctaEl.textContent = 'Capacity Reserved ✓';
      setTimeout(function () { ctaEl.textContent = 'Reserve Capacity'; }, 1800);
    });
    updateCalc();

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }
    function draw() {
      var W = window.innerWidth, H = window.innerHeight;
      var t = Math.max(0, Math.min(1, prog.v));
      if (imgs.length) {
        var idx = Math.min(imgs.length - 1, Math.floor(t * (imgs.length - 1)));
        var im = imgs[idx];
        if (im && im.complete && im.naturalWidth > 0) {
          var sc = Math.max(W / im.naturalWidth, H / im.naturalHeight);
          var dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
          ctx.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh);
        }
      }
      if (rbWrap) rbWrap.classList.toggle('is-visible', t >= 0.86);
    }

    urls.forEach(function (u, i) {
      var im = new Image();
      im.onload = function () { if (i === 0) draw(); };
      im.src = u;
      imgs.push(im);
    });
    resize();
    window.addEventListener('resize', resize);

    if (global.gsap && global.ScrollTrigger) {
      global.gsap.registerPlugin(global.ScrollTrigger);
      global.gsap.to(prog, {
        v: 1, ease: 'none', onUpdate: draw,
        scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom bottom', scrub: 0.35 }
      });
    }
    return { setProgress: function (v) { prog.v = v; draw(); } };
  }
  global.initHadal = initHadal;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initHadal(); });
  else initHadal();
})(window);
