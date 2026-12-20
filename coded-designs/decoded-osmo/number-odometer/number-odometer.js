/* Number Odometer (number-odometer) — Decoded from references/osmo/osmo-number-odometer-1440x900.mp4 */
'use strict';
(function (global) {
  function initNumberOdometer(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-odometer]');
    if (!sec) return null;
    const valEl = sec.querySelector('[data-anm-no-val]');
    const targetStr = '€' + (sec.dataset.target || '248.750');
    valEl.innerHTML = '';

    const strips = [];
    Array.from(targetStr).forEach((ch) => {
      if (/\d/.test(ch)) {
        const slot = document.createElement('span');
        slot.className = 'no_slot';
        const strip = document.createElement('span');
        strip.className = 'no_strip';
        for (let r = 0; r < 20; r++) {
          const d = document.createElement('span');
          d.textContent = String(r % 10);
          strip.appendChild(d);
        }
        slot.appendChild(strip);
        valEl.appendChild(slot);
        strips.push({ el: strip, digit: parseInt(ch, 10) });
      } else {
        const sep = document.createElement('span');
        sep.className = 'no_sep';
        sep.textContent = ch;
        valEl.appendChild(sep);
      }
    });

    let atTarget = false;
    function roll(toTarget) {
      atTarget = toTarget;
      strips.forEach((s, idx) => {
        const targetRow = toTarget ? (10 + s.digit) : 0;
        const yPct = -(targetRow / 20) * 100;
        if (typeof gsap !== 'undefined') {
          gsap.to(s.el, { yPercent: yPct, duration: 1.35 + idx * 0.12, ease: 'expo.inOut', overwrite: 'auto' });
        } else {
          s.el.style.transform = `translateY(${yPct}%)`;
        }
      });
    }

    sec.querySelector('[data-anm-no-toggle]')?.addEventListener('click', () => roll(!atTarget));
    roll(true);
    global.__setDemoState = (st) => {
      const f = parseFloat(st) || 1;
      strips.forEach((s) => {
        const row = (10 + s.digit) * f;
        s.el.style.transform = `translateY(${-(row / 20) * 100}%)`;
      });
    };
    return { destroy: () => {} };
  }
  global.initNumberOdometer = initNumberOdometer;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initNumberOdometer(document));
  else initNumberOdometer(document);
})(window);
