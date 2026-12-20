'use strict';
(function (global) {
  function initEmberline(root) {
    root = root || document.querySelector('[data-anm-emberline]');
    if (!root) return null;
    var canvas = root.querySelector('[data-anm-eml-canvas]');
    var ctx = canvas.getContext('2d');
    var heat = root.querySelector('[data-anm-eml-heat]');

    if (heat) {
      heat.innerHTML = '';
      for (var h = 0; h < 40; h++) {
        var cell = document.createElement('i');
        var v = (Math.sin(h * 1.7) + 1) * 0.5;
        cell.style.background = v > 0.72 ? '#ff6a1a' : (v > 0.45 ? 'rgba(255,106,26,0.48)' : 'rgba(255,255,255,0.08)');
        heat.appendChild(cell);
      }
    }

    var sparks = [];
    for (var s = 0; s < 55; s++) {
      sparks.push({ a: Math.random() * Math.PI * 2, rOff: (Math.random() - 0.5) * 44, spd: 0.004 + Math.random() * 0.008, sz: 1 + Math.random() * 2.2 });
    }
    var t = 0;
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function draw() {
      t += 0.018;
      var W = canvas.width, H = canvas.height;
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, W, H);

      var cx = W * 0.5, cy = H * 0.62;
      var R = Math.min(W * 0.44, H * 0.46);

      // Layered molten forge plasma halo
      ctx.save();
      for (var k = 0; k < 3; k++) {
        var pulse = Math.sin(t + k * 1.4) * 14;
        var g = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.32 + pulse);
        g.addColorStop(0.0, 'rgba(0,0,0,0)');
        g.addColorStop(0.45, 'rgba(215, 58, 12, 0.34)');
        g.addColorStop(0.62, 'rgba(255, 134, 34, 0.68)');
        g.addColorStop(0.72, 'rgba(255, 222, 138, 0.55)');
        g.addColorStop(0.84, 'rgba(180, 38, 10, 0.28)');
        g.addColorStop(1.0, 'rgba(5, 5, 5, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.38 + pulse, 0, Math.PI * 2);
        ctx.fill();
      }
      // Orbiting bright sparks
      for (var i = 0; i < sparks.length; i++) {
        var sp = sparks[i];
        sp.a += sp.spd;
        var sx = cx + Math.cos(sp.a) * (R * 1.02 + sp.rOff + Math.sin(t * 2 + i) * 8);
        var sy = cy + Math.sin(sp.a) * (R * 0.86 + sp.rOff * 0.7);
        ctx.fillStyle = 'rgba(255, 198, 110, 0.85)';
        ctx.beginPath();
        ctx.arc(sx, sy, sp.sz, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (global.gsap && global.gsap.ticker) global.gsap.ticker.add(draw);
    else (function loop() { draw(); requestAnimationFrame(loop); })();
    draw();
    return { destroy: function () { if (global.gsap) global.gsap.ticker.remove(draw); } };
  }
  global.initEmberline = initEmberline;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initEmberline(); });
  else initEmberline();
})(window);
