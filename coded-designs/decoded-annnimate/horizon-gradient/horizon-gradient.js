/* Horizon Gradient (horizon-gradient) — Decoded from references/annnimate/annnimate-horizon-gradient.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initHorizonGradient(root) {
    root = root || document.querySelector('[data-anm-horizon-gradient]');
    if (!root) return null;
    var canvas = root.querySelector('[data-anm-hg-canvas]');
    var ctx = canvas.getContext('2d');
    var p0 = root.querySelector('[data-anm-hg-panel="0"]');
    var p1 = root.querySelector('[data-anm-hg-panel="1"]');
    var prog = { v: 0.14 };

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      var W = window.innerWidth, H = window.innerHeight;
      var t = prog.v; // 0..1
      ctx.fillStyle = '#f3f2ed';
      ctx.fillRect(0, 0, W, H);

      // Phase 0..0.48: upper dark planetary cap descending/receding with concave glowing belly
      // Phase 0.48..1.0: lower dark planetary dome rising up from bottom with convex sunrise aura
      var isLower = t >= 0.45;
      var localT = isLower ? (t - 0.45) / 0.55 : t / 0.45;

      var cx = W * 0.5;
      var R = Math.max(W * 0.85, H * 1.15);

      ctx.save();
      if (!isLower) {
        // Upper dark body curving down to yEdge
        var yEdge = H * (0.34 - Math.sin(localT * Math.PI) * 0.18);
        var cy = yEdge - R;
        // Lush layered sunrise aura below the dark rim
        var grad = ctx.createRadialGradient(cx, cy, R * 0.992, cx, cy, R + H * 0.28);
        grad.addColorStop(0.00, '#040914');
        grad.addColorStop(0.03, '#112540');
        grad.addColorStop(0.11, '#f4d28b');
        grad.addColorStop(0.26, '#f28b3c');
        grad.addColorStop(0.50, '#d84a36');
        grad.addColorStop(0.74, 'rgba(218, 92, 74, 0.34)');
        grad.addColorStop(1.00, 'rgba(243, 242, 237, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fillStyle = '#040914';
        ctx.fill();
      } else {
        // Lower dark planetary dome rising up from bottom to fill the viewport
        var yApex = H * (0.72 - localT * 0.68);
        var cy2 = yApex + R;
        var grad2 = ctx.createRadialGradient(cx, cy2, R * 0.992, cx, cy2, R + H * 0.32);
        grad2.addColorStop(0.00, '#040914');
        grad2.addColorStop(0.03, '#102442');
        grad2.addColorStop(0.12, '#f7d58c');
        grad2.addColorStop(0.28, '#f08738');
        grad2.addColorStop(0.54, '#cf4534');
        grad2.addColorStop(0.78, 'rgba(214, 96, 78, 0.28)');
        grad2.addColorStop(1.00, 'rgba(243, 242, 237, 0)');
        ctx.fillStyle = grad2;
        ctx.fillRect(0, 0, W, H);

        ctx.beginPath();
        ctx.arc(cx, cy2, R, 0, Math.PI * 2);
        ctx.fillStyle = '#040914';
        ctx.fill();
      }
      ctx.restore();

      if (p0) p0.style.opacity = String(Math.max(0, 1 - Math.max(0, (t - 0.32) / 0.14)));
      if (p1) p1.style.opacity = String(t < 0.42 ? 0 : Math.max(0, Math.min(1, (t - 0.44) / 0.12) * (1 - Math.max(0, (t - 0.82) / 0.14))));
    }

    resize();
    window.addEventListener('resize', resize);

    if (global.gsap && global.ScrollTrigger) {
      global.gsap.registerPlugin(global.ScrollTrigger);
      global.gsap.to(prog, {
        v: 1,
        ease: 'none',
        onUpdate: draw,
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4
        }
      });
    }

    return { setProgress: function (val) { prog.v = val; draw(); } };
  }

  global.initHorizonGradient = initHorizonGradient;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initHorizonGradient(); });
  } else {
    initHorizonGradient();
  }
})(window);
