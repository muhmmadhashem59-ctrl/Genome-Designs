/* Parallax Image Slider (parallax-image-slider-smooothy) — Decoded from references/osmo/osmo-parallax-image-slider-smooothy-1440x900.mp4 */
'use strict';
(function (global) {
  function initParallaxImageSliderSmooothy(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-parallax-slider]');
    if (!sec) return null;
    const slides = Array.from(sec.querySelectorAll('.pis_slide'));
    const spacing = 420;
    const totalW = slides.length * spacing;
    let offset = 0, vel = 1.4, dragging = false, lx = 0, raf = 0;

    function render() {
      const vw = window.innerWidth || 1280;
      slides.forEach((s, i) => {
        let x = ((i * spacing - offset) % totalW + totalW) % totalW - spacing;
        const norm = (x + 195 - vw * 0.5) / (vw * 0.5);
        s.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
        const img = s.querySelector('img');
        if (img) img.style.transform = `translate3d(${(-norm * 38).toFixed(1)}px, 0, 0)`;
      });
    }
    function loop() { if (!dragging) { offset += vel; vel = vel * 0.95 + 0.05 * 1.1; } render(); raf = requestAnimationFrame(loop); }
    raf = requestAnimationFrame(loop);

    sec.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; });
    window.addEventListener('pointermove', (e) => { if (!dragging) return; const dx = e.clientX - lx; lx = e.clientX; offset -= dx; vel = -dx * 0.6; });
    window.addEventListener('pointerup', () => { dragging = false; });
    global.__setDemoState = (v) => { offset = parseFloat(v) * 900; render(); };
    return { destroy: () => cancelAnimationFrame(raf) };
  }
  global.initParallaxImageSliderSmooothy = initParallaxImageSliderSmooothy;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initParallaxImageSliderSmooothy(document));
  else initParallaxImageSliderSmooothy(document);
})(window);
