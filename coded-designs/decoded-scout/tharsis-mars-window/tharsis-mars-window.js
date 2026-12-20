'use strict';
(function (global) {
  function initTharsis(root) {
    root = root || document.querySelector('[data-anm-tharsis]');
    if (!root) return null;
    var mars = root.querySelector('[data-anm-thm-mars]');
    var altEl = root.querySelector('[data-anm-thm-alt]');
    var velEl = root.querySelector('[data-anm-thm-vel]');
    var approachBtn = root.querySelector('[data-anm-thm-approach]');

    if (mars && global.SCOUT_ASSETS && global.SCOUT_ASSETS.tharsis_mars) {
      mars.src = global.SCOUT_ASSETS.tharsis_mars;
    }

    // Slow orbital planetary drift + subtle mouse parallax
    if (global.gsap && mars) {
      global.gsap.to(mars, { xPercent: -3.5, scale: 1.07, duration: 24, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }
    root.addEventListener('pointermove', function (e) {
      if (!global.gsap || !mars) return;
      var nx = (e.clientX / window.innerWidth - 0.5) * 18;
      var ny = (e.clientY / window.innerHeight - 0.5) * 10;
      global.gsap.to(mars, { x: -nx, y: -ny, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
    });

    if (approachBtn && global.gsap && mars) {
      approachBtn.addEventListener('click', function () {
        global.gsap.fromTo(mars, { scale: 1.02 }, { scale: 1.2, duration: 2.6, yoyo: true, repeat: 1, ease: 'power2.inOut' });
      });
    }

    // Live orbital telemetry ticker
    var alt = 412.6, vel = 3.418;
    var iv = setInterval(function () {
      alt += (Math.random() - 0.48) * 0.08;
      vel += (Math.random() - 0.5) * 0.002;
      if (altEl) altEl.textContent = alt.toFixed(1);
      if (velEl) velEl.textContent = vel.toFixed(3);
    }, 900);

    return { destroy: function () { clearInterval(iv); } };
  }
  global.initTharsis = initTharsis;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initTharsis(); });
  else initTharsis();
})(window);
