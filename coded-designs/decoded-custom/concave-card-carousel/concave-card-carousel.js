/* Concave Card Carousel (concave-card-carousel) — Decoded from references/custom/979352e6ff9eaab040bd697739f2b7ebb750bfd609e417ba8db231153a47e96a.mp4 */
'use strict';
(function (global) {
  function initConcaveCardCarousel(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-concave-carousel]');
    if (!sec) return null;
    const cards = Array.from(sec.querySelectorAll('.ccc_card'));
    const count = cards.length;
    const state = { offset: 0 };

    function render() {
      const cardW = cards[0] ? cards[0].offsetWidth : 250;
      const gap = cardW * 1.12;
      cards.forEach((card, i) => {
        let rel = ((i - state.offset) % count + count) % count;
        if (rel > count / 2) rel -= count;
        const x = rel * gap;
        // Concave bowl: outer cards swing forward (+z) and rotate inward
        const rotY = -rel * 15;
        const z = Math.abs(rel) * Math.abs(rel) * 34;
        const y = -Math.abs(rel) * 6;
        const opacity = Math.abs(rel) > 2.6 ? 0 : 1;
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`;
        card.style.opacity = opacity;
        card.style.zIndex = String(20 - Math.round(Math.abs(rel) * 3));
      });
    }

    function step(dir) {
      if (typeof gsap !== 'undefined') {
        gsap.to(state, { offset: state.offset + dir, duration: 0.72, ease: 'expo.out', onUpdate: render });
      } else {
        state.offset += dir; render();
      }
    }

    sec.querySelector('[data-anm-ccc-prev]')?.addEventListener('click', () => step(-1));
    sec.querySelector('[data-anm-ccc-next]')?.addEventListener('click', () => step(1));
    window.addEventListener('resize', render);
    render();

    global.__setDemoState = (v) => { state.offset = parseFloat(v) || 0; render(); };
    return { destroy: () => window.removeEventListener('resize', render) };
  }
  global.initConcaveCardCarousel = initConcaveCardCarousel;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initConcaveCardCarousel(document));
  else initConcaveCardCarousel(document);
})(window);
