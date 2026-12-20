/* Film Grain Effect (film-grain-effect) — Decoded from references/osmo/osmo-film-grain-effect-1440x900.mp4 */
'use strict';
(function (global) {
  function initFilmGrainEffect(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-film-grain]');
    if (!sec) return null;
    const canvas = sec.querySelector('[data-anm-fge-canvas]');
    const ctx = canvas.getContext('2d');
    canvas.width = 256; canvas.height = 256;
    const imgData = ctx.createImageData(256, 256);

    let last = 0, raf = 0;
    function renderGrain(now) {
      if (now - last > 42) { // ~24fps authentic film grain cadence
        last = now;
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = (Math.random() * 255) | 0;
          d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
        }
        ctx.putImageData(imgData, 0, 0);
      }
      raf = requestAnimationFrame(renderGrain);
    }
    raf = requestAnimationFrame(renderGrain);
    return { destroy: () => cancelAnimationFrame(raf) };
  }
  global.initFilmGrainEffect = initFilmGrainEffect;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initFilmGrainEffect(document));
  else initFilmGrainEffect(document);
})(window);
