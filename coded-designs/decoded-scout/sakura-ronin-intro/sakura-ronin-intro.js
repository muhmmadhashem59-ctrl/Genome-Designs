'use strict';
(function (global) {
  function initSakuraRonin(root) {
    root = root || document.querySelector('[data-anm-sakura-ronin]');
    if (!root) return null;
    var art = root.querySelector('[data-anm-skr-art]');
    var canvas = root.querySelector('[data-anm-skr-canvas]');
    var ctx = canvas.getContext('2d');
    var barTop = root.querySelector('[data-anm-skr-top]');
    var barBot = root.querySelector('[data-anm-skr-bot]');
    var uiEls = Array.prototype.slice.call(root.querySelectorAll('[data-anm-skr-ui]'));
    var kanjiEl = root.querySelector('[data-anm-skr-kanji]');
    var actEl = root.querySelector('[data-anm-skr-act]');
    var skipBtn = root.querySelector('[data-anm-skr-skip]');
    var replayBtn = root.querySelector('[data-anm-skr-replay]');

    if (art && global.SCOUT_ASSETS && global.SCOUT_ASSETS.sakura_ronin) {
      art.src = global.SCOUT_ASSETS.sakura_ronin;
    }

    // Live interactive sakura petal wind particle system
    var petals = [];
    var windX = 1.4, windY = 0.6;
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (var i = 0; i < 42; i++) {
      petals.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 4 + Math.random() * 6,
        vx: 0.8 + Math.random() * 1.4,
        vy: 0.4 + Math.random() * 0.9,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.05,
        alpha: 0.45 + Math.random() * 0.45
      });
    }

    function drawPetals() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < petals.length; i++) {
        var p = petals[i];
        p.x += p.vx * windX;
        p.y += p.vy + windY * 0.25 + Math.sin(p.rot) * 0.4;
        p.rot += p.vrot;
        if (p.x > canvas.width + 20) p.x = -20;
        if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = 'rgba(232, 138, 160, ' + p.alpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      windX += (1.3 - windX) * 0.03;
      windY += (0.5 - windY) * 0.03;
    }

    root.addEventListener('pointermove', function (e) {
      windX = 1.2 + (e.clientX / window.innerWidth) * 2.2;
      windY = (e.clientY / window.innerHeight - 0.5) * 2.5;
    });
    root.addEventListener('click', function () { windX = 6.5; });

    if (global.gsap && global.gsap.ticker) global.gsap.ticker.add(drawPetals);
    else (function loop() { drawPetals(); requestAnimationFrame(loop); })();

    // 3-Act Ink-to-Full-Color Reveal Timeline
    var tl = null;
    function playIntro(immediate) {
      if (tl) tl.kill();
      if (!global.gsap) return;
      if (immediate) {
        global.gsap.set([barTop, barBot], { yPercent: function (i) { return i === 0 ? -105 : 105; } });
        global.gsap.set(art, { opacity: 1, filter: 'grayscale(0%) contrast(1.03) brightness(1)', scale: 1 });
        global.gsap.set(uiEls, { opacity: 1, y: 0 });
        return;
      }
      global.gsap.set([barTop, barBot], { yPercent: 0 });
      global.gsap.set(art, { opacity: 0.14, filter: 'grayscale(100%) contrast(1.1) brightness(1.18)', scale: 1.06 });
      global.gsap.set(uiEls, { opacity: 0, y: 16 });
      kanjiEl.textContent = '落';
      actEl.textContent = 'I  THE FALL — One petal. One breath.';

      tl = global.gsap.timeline();
      tl.to(art, { opacity: 0.55, duration: 1.0, ease: 'power2.out' }, 0.3);
      tl.add(function () {
        kanjiEl.textContent = '風';
        actEl.textContent = 'II  THE GUIDING WIND — Where the wind passes, the land remembers.';
      }, 1.3);
      tl.to(art, { opacity: 1, filter: 'grayscale(0%) contrast(1.03) brightness(1)', scale: 1, duration: 1.5, ease: 'power3.out' }, 1.35);
      tl.to(barTop, { yPercent: -105, duration: 0.85, ease: 'expo.inOut' }, 2.65);
      tl.to(barBot, { yPercent: 105, duration: 0.85, ease: 'expo.inOut' }, 2.65);
      tl.to(uiEls, { opacity: 1, y: 0, stagger: 0.1, duration: 0.75, ease: 'power3.out' }, 3.05);
    }

    skipBtn.addEventListener('click', function () { playIntro(true); });
    replayBtn.addEventListener('click', function () { playIntro(false); });
    playIntro(false);

    return { skip: function () { playIntro(true); }, replay: function () { playIntro(false); } };
  }
  global.initSakuraRonin = initSakuraRonin;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initSakuraRonin(); });
  else initSakuraRonin();
})(window);
