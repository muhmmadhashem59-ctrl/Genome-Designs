/* Edge Carousel (edge-carousel) — Decoded from references/annnimate/annnimate-edge-carousel.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initEdgeCarousel(root) {
    root = root || document.querySelector('[data-anm-edge-carousel]');
    if (!root) return null;
    var canvas = root.querySelector('[data-anm-ec-canvas]');
    var ctx = canvas.getContext('2d');
    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];

    var imgs = [];
    for (var i = 0; i < 9; i++) {
      var im = new Image();
      if (photos.length) im.src = photos[(i + 11) % photos.length];
      imgs.push(im);
    }

    var state = { offset: 0.35, vel: 0.0028, dragging: false, lastX: 0 };

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function drawCoverCircle(im, cx, cy, rx, ry) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.clip();
      if (im.complete && im.naturalWidth > 0) {
        var iw = im.naturalWidth, ih = im.naturalHeight;
        var scale = Math.max((rx * 2) / iw, (ry * 2) / ih);
        var dw = iw * scale, dh = ih * scale;
        ctx.drawImage(im, cx - dw / 2, cy - dh / 2, dw, dh);
      } else {
        ctx.fillStyle = '#d4d2ca';
        ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
      }
      ctx.restore();
    }

    function render() {
      var W = canvas.parentElement.clientWidth;
      var H = canvas.parentElement.clientHeight;
      ctx.clearRect(0, 0, W, H);

      var spacing = Math.min(265, W * 0.21);
      var baseR = Math.min(92, H * 0.34, spacing * 0.38);
      var totalW = imgs.length * spacing;
      var cy = H * 0.5;

      for (var i = 0; i < imgs.length; i++) {
        var rawX = ((i * spacing - state.offset * spacing) % totalW + totalW) % totalW - spacing * 1.2;
        var norm = (rawX - W * 0.5) / (W * 0.5); // -1 left edge, +1 right edge
        var edgeAmt = Math.min(1.15, Math.max(0, Math.abs(norm) - 0.62) / 0.38);
        var stretch = 1 + Math.pow(edgeAmt, 1.9) * 0.92;
        var squashY = Math.max(0.84, 1 - Math.pow(edgeAmt, 1.8) * 0.14);
        var rx = baseR * stretch;
        var ry = baseR * squashY;
        // Shift stretched center slightly outward toward viewport edge so it never overlaps neighbors
        var drawX = rawX + (norm > 0 ? 1 : -1) * Math.pow(edgeAmt, 1.8) * baseR * 0.55;

        // Electric cobalt-blue & fiery crimson chromatic dispersion on viewport edge tiles
        if (edgeAmt > 0.05) {
          var shift = Math.min(22, edgeAmt * 18) * (norm > 0 ? 1 : -1);
          ctx.save();
          ctx.globalAlpha = Math.min(0.7, edgeAmt * 0.65);
          ctx.fillStyle = 'rgba(20, 68, 255, 0.88)';
          ctx.beginPath();
          ctx.ellipse(drawX + shift, cy, rx * 1.04, ry * 1.01, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(188, 24, 34, 0.76)';
          ctx.beginPath();
          ctx.ellipse(drawX - shift * 0.5, cy, rx * 1.02, ry * 0.99, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        drawCoverCircle(imgs[i], drawX, cy, rx, ry);
      }
    }

    function tick() {
      if (!state.dragging) {
        state.offset += state.vel;
        state.vel += (0.0028 - state.vel) * 0.04;
      }
      render();
    }

    if (global.gsap && global.gsap.ticker) {
      global.gsap.ticker.add(tick);
    } else {
      (function loop() { tick(); requestAnimationFrame(loop); })();
    }

    root.addEventListener('pointerdown', function (e) { state.dragging = true; state.lastX = e.clientX; });
    window.addEventListener('pointermove', function (e) {
      if (!state.dragging) return;
      var dx = e.clientX - state.lastX;
      state.lastX = e.clientX;
      state.offset -= dx * 0.0055;
      state.vel = -dx * 0.002;
    });
    window.addEventListener('pointerup', function () { state.dragging = false; });
    root.addEventListener('wheel', function (e) {
      state.vel += (e.deltaY + e.deltaX) * 0.00018;
    }, { passive: true });

    render();
    return { destroy: function () { if (global.gsap) global.gsap.ticker.remove(tick); } };
  }

  global.initEdgeCarousel = initEdgeCarousel;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initEdgeCarousel(); });
  } else {
    initEdgeCarousel();
  }
})(window);
