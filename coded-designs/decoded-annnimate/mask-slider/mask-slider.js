/* Mask Slider (mask-slider) — Decoded from references/annnimate/annnimate-mask-slider.mp4 */
'use strict';
(function (global) {
  function initMaskSlider(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-mask-slider]');
    if (!sec) return null;
    const track = sec.querySelector('[data-anm-ms-track]');
    const slides = Array.from(sec.querySelectorAll('.ms_slide'));
    const labelEl = sec.querySelector('[data-anm-ms-label]');
    const countEl = sec.querySelector('[data-anm-ms-count]');
    const clipPath = document.getElementById('ms-clip-path');
    const state = { idx: 1, warp: 0 };

    function setWarp(w) {
      if (!clipPath) return;
      const bw = Math.max(-0.08, Math.min(0.08, w));
      const d = `M 0.04,0.03 Q 0.5,${(0.03 - Math.abs(bw) * 0.45).toFixed(4)} 0.96,0.03 Q ${(0.98 + bw).toFixed(4)},0.5 0.96,0.97 Q 0.5,${(0.97 + Math.abs(bw) * 0.45).toFixed(4)} 0.04,0.97 Q ${(0.02 + bw).toFixed(4)},0.5 0.04,0.03 Z`;
      clipPath.setAttribute('d', d);
    }

    function go(nextIdx) {
      const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx));
      const dir = Math.sign(clamped - state.idx) || 1;
      state.idx = clamped;
      const stepPx = (slides[0].offsetWidth + window.innerWidth * 0.032);
      const targetX = -(state.idx - 1) * stepPx;
      labelEl.textContent = slides[state.idx].dataset.title || '';
      countEl.textContent = `${String(state.idx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;

      if (typeof gsap !== 'undefined') {
        gsap.to(track, { x: targetX, duration: 0.78, ease: 'expo.inOut' });
        gsap.timeline()
          .to(state, { warp: dir * 0.075, duration: 0.32, ease: 'power2.out', onUpdate: () => setWarp(state.warp) })
          .to(state, { warp: 0, duration: 0.46, ease: 'expo.out', onUpdate: () => setWarp(state.warp) });
      } else {
        track.style.transform = `translate3d(${targetX}px,0,0)`;
      }
    }

    sec.querySelector('[data-anm-ms-prev]')?.addEventListener('click', () => go(state.idx - 1));
    sec.querySelector('[data-anm-ms-next]')?.addEventListener('click', () => go(state.idx + 1));
    go(1);

    global.__setDemoState = (st) => { go(parseInt(st, 10) || 2); setWarp(0.065); };
    return { destroy: () => {} };
  }
  global.initMaskSlider = initMaskSlider;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initMaskSlider(document));
  else initMaskSlider(document);
})(window);
