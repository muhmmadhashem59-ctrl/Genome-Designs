'use strict';
(function (global) {
  function initDeepfrost(root) {
    root = root || document.querySelector('[data-anm-deepfrost]');
    if (!root) return null;

    var canvas = root.querySelector('[data-anm-dfh-canvas]');
    var ctx = canvas.getContext('2d');
    var stage = root.querySelector('[data-anm-dfh-stage]');
    var ov0 = root.querySelector('[data-anm-dfh-overlay="0"]');
    var ov1 = root.querySelector('[data-anm-dfh-overlay="1"]');
    var ov2 = root.querySelector('[data-anm-dfh-overlay="2"]');
    var navBtns = Array.prototype.slice.call(root.querySelectorAll('.dfh_nav_left .dfh_pill'));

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

    function drawCover(im) {
      var W = window.innerWidth, H = window.innerHeight;
      var sc = Math.max(W / im.naturalWidth, H / im.naturalHeight);
      var dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
      ctx.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh);
    }

    function draw() {
      var t = Math.max(0, Math.min(1, prog.v));
      if (imgs.length) {
        var idx = Math.min(imgs.length - 1, Math.floor(t * (imgs.length - 1)));
        var im = imgs[idx];
        if (im && im.complete && im.naturalWidth > 0) drawCover(im);
      }
      if (ov0) {
        var heroOp = Math.max(0, 1 - t * 4.8);
        ov0.style.opacity = heroOp.toFixed(3);
        ov0.style.transform = 'translateX(' + (-t * 220).toFixed(1) + 'px)';
      }
      if (ov1) ov1.classList.toggle('is-visible', t >= 0.38 && t < 0.68);
      if (ov2) ov2.classList.toggle('is-visible', t >= 0.72);
      if (navBtns.length >= 2) {
        navBtns[0].classList.toggle('is-active', t < 0.32);
        navBtns[1].classList.toggle('is-active', t >= 0.32);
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

    root.querySelectorAll('[data-anm-dfh-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetP = parseFloat(btn.getAttribute('data-anm-dfh-jump') || '0');
        var maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
        window.scrollTo({ top: targetP * maxScroll, behavior: 'smooth' });
      });
    });

    if (global.gsap && global.ScrollTrigger) {
      global.gsap.registerPlugin(global.ScrollTrigger);
      global.gsap.to(prog, {
        v: 1,
        ease: 'none',
        onUpdate: draw,
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35
        }
      });
    }
    return { setProgress: function (v) { prog.v = v; draw(); } };
  }

  global.initDeepfrost = initDeepfrost;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initDeepfrost(); });
  else initDeepfrost();
})(window);
