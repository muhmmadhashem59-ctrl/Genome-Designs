'use strict';
(function (global) {
  function initEmberleaf(root) {
    root = root || document.querySelector('[data-anm-emberleaf]');
    if (!root) return null;
    var canvas = root.querySelector('[data-anm-emb-canvas]');
    var ctx = canvas.getContext('2d');
    var stage = root.querySelector('[data-anm-emb-stage]');
    var bar = root.querySelector('[data-anm-emb-bar]');
    var cue = root.querySelector('[data-anm-emb-cue]');
    var urls = global.ANM_SEQ_FRAMES || [];
    var imgs = [];
    var prog = { v: 0 };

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
      if (bar) bar.style.width = (t * 100).toFixed(1) + '%';
      if (cue) cue.style.opacity = String(Math.max(0, 1 - t * 6));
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
        scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom bottom', scrub: 0.4 }
      });
    }
    return { setProgress: function (v) { prog.v = v; draw(); } };
  }
  global.initEmberleaf = initEmberleaf;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initEmberleaf(); });
  else initEmberleaf();
})(window);
