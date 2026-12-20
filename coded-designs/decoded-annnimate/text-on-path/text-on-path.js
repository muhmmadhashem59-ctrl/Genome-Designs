/* Text on Path (text-on-path) — Decoded from references/annnimate/annnimate-text-on-path.mp4 */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
  function initTextOnPath(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-text-on-path]');
    if (!sec) return null;
    const tp = sec.querySelector('[data-anm-tp-el]');
    const fullText = tp.textContent.trim();

    function update(p) {
      const len = Math.max(18, Math.round((0.28 + p * 0.72) * fullText.length));
      tp.textContent = fullText.slice(0, len);
      tp.setAttribute('startOffset', `${((1 - p) * 4).toFixed(2)}%`);
    }
    update(0.65);

    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => update(self.progress),
    }) : null;
    global.__setDemoState = (v) => update(parseFloat(v) || 0.65);
    return { destroy: () => st && st.kill() };
  }
  global.initTextOnPath = initTextOnPath;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initTextOnPath(document));
  else initTextOnPath(document);
})(window);
