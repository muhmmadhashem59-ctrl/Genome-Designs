/* Spatial Cards Slider (spatial-cards-slider-gsap) — Decoded from references/osmo/osmo-spatial-cards-slider-gsap-1440x900.mp4 */
'use strict';
(function (global) {
  function initSpatialCardsSliderGsap(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-spatial-slider]');
    if (!sec) return null;
    const cards = Array.from(sec.querySelectorAll('.scs_card'));
    const dotsWrap = sec.querySelector('[data-anm-scs-dots]');
    dotsWrap.innerHTML = cards.map(() => '<span class="scs_dot"></span>').join('');
    const dots = Array.from(dotsWrap.querySelectorAll('.scs_dot'));
    const count = cards.length;
    const state = { offset: 2 };

    function render() {
      const active = ((Math.round(state.offset) % count) + count) % count;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === active));
      cards.forEach((card, i) => {
        let rel = ((i - state.offset) % count + count) % count;
        if (rel > count / 2) rel -= count;
        const x = rel * 255;
        const z = -Math.abs(rel) * 55;
        const rotY = -rel * 16;
        card.style.transform = `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`;
        card.style.zIndex = String(20 - Math.round(Math.abs(rel) * 4));
      });
    }

    function step(dir) {
      if (typeof gsap !== 'undefined') gsap.to(state, { offset: state.offset + dir, duration: 0.65, ease: 'expo.out', onUpdate: render });
      else { state.offset += dir; render(); }
    }
    sec.querySelector('[data-anm-scs-prev]')?.addEventListener('click', () => step(-1));
    sec.querySelector('[data-anm-scs-next]')?.addEventListener('click', () => step(1));
    render();
    global.__setDemoState = (v) => { state.offset = parseFloat(v) || 2; render(); };
    return { destroy: () => {} };
  }
  global.initSpatialCardsSliderGsap = initSpatialCardsSliderGsap;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initSpatialCardsSliderGsap(document));
  else initSpatialCardsSliderGsap(document);
})(window);
