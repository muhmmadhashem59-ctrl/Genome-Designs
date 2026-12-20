/* Testimonial Globe (testimonial-globe) — Decoded from references/annnimate/annnimate-testimonial-globe.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initTestimonialGlobe(root) {
    root = root || document.querySelector('[data-anm-testimonial-globe]');
    if (!root) return null;

    var sphere = root.querySelector('[data-anm-tg-sphere]');
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-anm-tg-card]'));
    var assets = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];
    var avatars = root.querySelectorAll('[data-anm-tg-avatar]');
    for (var a = 0; a < avatars.length; a++) {
      var pIdx = (8 + a) % Math.max(1, assets.length);
      if (assets[pIdx]) avatars[a].src = assets[pIdx];
    }

    // 46 airy tangent tiles on a Fibonacci sphere
    var COUNT = 46;
    var golden = Math.PI * (3 - Math.sqrt(5));
    var tiles = [];
    sphere.innerHTML = '';

    for (var i = 0; i < COUNT; i++) {
      var y = 1 - (i / (COUNT - 1)) * 2; // +1 to -1
      var rLat = Math.sqrt(Math.max(0, 1 - y * y));
      var theta = golden * i;
      var x = Math.cos(theta) * rLat;
      var z = Math.sin(theta) * rLat;

      var el = document.createElement('div');
      el.className = 'tg_tile';
      var img = document.createElement('img');
      if (assets.length) img.src = assets[i % assets.length];
      img.alt = 'Community member ' + (i + 1);
      el.appendChild(img);
      sphere.appendChild(el);

      tiles.push({ el: el, x: x, y: y, z: z });
    }

    var state = {
      rotY: 0.35,
      rotX: -0.14,
      velY: 0.0022,
      targetRotX: -0.14,
      dragging: false,
      lastX: 0,
      lastY: 0
    };

    // Subtle floating motion on the 3 translucent quote cards
    if (global.gsap) {
      cards.forEach(function (card, idx) {
        global.gsap.to(card, {
          y: idx % 2 === 0 ? -9 : 9,
          duration: 3.4 + idx * 0.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      });
    }

    function render() {
      var R = Math.min(window.innerWidth * 0.44, window.innerHeight * 0.46);
      var cosY = Math.cos(state.rotY), sinY = Math.sin(state.rotY);
      var cosX = Math.cos(state.rotX), sinX = Math.sin(state.rotX);

      for (var i = 0; i < tiles.length; i++) {
        var t = tiles[i];
        // Rotate around Y then X
        var x1 = t.x * cosY + t.z * sinY;
        var z1 = -t.x * sinY + t.z * cosY;
        var y2 = t.y * cosX - z1 * sinX;
        var z2 = t.y * sinX + z1 * cosX;

        var px = x1 * R;
        var py = y2 * R;
        var pz = z2 * R;

        // Tangent facing angles
        var yaw = Math.atan2(x1, z2) * (180 / Math.PI);
        var pitch = -Math.asin(Math.max(-1, Math.min(1, y2))) * (180 / Math.PI);

        // Front hemisphere crisp, back hemisphere smoothly dissolves into #f2f0eb mist
        var front = (z2 + 1) * 0.5; // 0 (far back) .. 1 (front)
        var opacity = z2 < -0.18
          ? Math.max(0.05, (z2 + 1) * 0.16)
          : Math.min(1, 0.22 + Math.pow(Math.max(0, (z2 + 0.18) / 1.18), 0.72) * 0.78);
        var scale = 0.76 + front * 0.28;

        t.el.style.transform =
          'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,' + pz.toFixed(1) + 'px) ' +
          'rotateY(' + yaw.toFixed(1) + 'deg) rotateX(' + pitch.toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
        t.el.style.opacity = opacity.toFixed(3);
        t.el.style.zIndex = String(Math.round((z2 + 1) * 100));
      }
    }

    function tick() {
      if (!state.dragging) {
        state.rotY += state.velY;
        state.velY += (0.0022 - state.velY) * 0.04;
      }
      state.rotX += (state.targetRotX - state.rotX) * 0.06;
      render();
    }

    if (global.gsap && global.gsap.ticker) {
      global.gsap.ticker.add(tick);
    } else {
      (function loop() { tick(); requestAnimationFrame(loop); })();
    }

    root.addEventListener('pointerdown', function (e) {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    });
    window.addEventListener('pointermove', function (e) {
      if (!state.dragging) {
        var ny = (e.clientY / window.innerHeight - 0.5) * 0.24;
        state.targetRotX = -0.14 - ny;
        return;
      }
      var dx = e.clientX - state.lastX;
      var dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.rotY += dx * 0.005;
      state.velY = dx * 0.0028;
      state.targetRotX = Math.max(-0.52, Math.min(0.32, state.targetRotX - dy * 0.004));
    });
    window.addEventListener('pointerup', function () { state.dragging = false; });
    root.addEventListener('wheel', function (e) {
      state.velY += (e.deltaY + e.deltaX) * 0.00018;
    }, { passive: true });

    render();
    return { destroy: function () { if (global.gsap) global.gsap.ticker.remove(tick); } };
  }

  global.initTestimonialGlobe = initTestimonialGlobe;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initTestimonialGlobe(); });
  } else {
    initTestimonialGlobe();
  }
})(window);
