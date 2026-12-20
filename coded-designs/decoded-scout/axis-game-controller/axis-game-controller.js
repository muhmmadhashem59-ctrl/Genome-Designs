'use strict';
(function (global) {
  function initAxisController(root) {
    root = root || document.querySelector('[data-anm-axis-controller]');
    if (!root) return null;
    var canvas = root.querySelector('[data-anm-ax-canvas]');
    var ctx = canvas.getContext('2d');
    var stage = root.querySelector('[data-anm-ax-stage]');
    var toggleBtn = root.querySelector('[data-anm-ax-toggle]');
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
      if (toggleBtn) {
        var assembled = t > 0.75;
        toggleBtn.textContent = assembled ? 'Take it apart' : 'Put it together';
        toggleBtn.classList.toggle('is-assembled', assembled);
      }
    }

    urls.forEach(function (u, i) {
      var im = new Image();
      im.onload = function () { if (i === 0) draw(); };
      im.src = u;
      imgs.push(im);
    });
    resize();
    window.addEventListener('resize', resize);

    function scrollToP(p) {
      var maxS = Math.max(1, stage.offsetHeight - window.innerHeight);
      window.scrollTo({ top: p * maxS, behavior: 'smooth' });
    }
    root.querySelectorAll('[data-anm-ax-jump]').forEach(function (b) {
      b.addEventListener('click', function () { scrollToP(parseFloat(b.getAttribute('data-anm-ax-jump') || '0')); });
    });
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () { scrollToP(prog.v > 0.75 ? 0 : 1); });
    }

    if (global.gsap && global.ScrollTrigger) {
      global.gsap.registerPlugin(global.ScrollTrigger);
      global.gsap.to(prog, {
        v: 1, ease: 'none', onUpdate: draw,
        scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom bottom', scrub: 0.35 }
      });
    }
    return { setProgress: function (v) { prog.v = v; draw(); } };
  }
  global.initAxisController = initAxisController;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initAxisController(); });
  else initAxisController();
})(window);
