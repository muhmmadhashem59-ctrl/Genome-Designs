/* Logo Stack Loader (logo-stack-loader) — Decoded from references/osmo/osmo-logo-stack-loader-1440x900.mp4 */
'use strict';
(function (global) {
  function initLogoStackLoader(root) {
    const scope = root || document;
    const page = scope.querySelector('[data-anm-logo-loader]');
    if (!page) return null;
    const overlay = page.querySelector('[data-anm-lsl-overlay]');
    const layers = Array.from(page.querySelectorAll('.lsl_layer'));
    const bar = page.querySelector('[data-anm-lsl-bar]');
    let tl = null;

    function play() {
      if (tl) tl.kill();
      if (typeof gsap === 'undefined') return;
      gsap.set(overlay, { yPercent: 0 });
      gsap.set(bar, { scaleX: 0 });
      gsap.set(layers, { x: 0, y: 0, opacity: (i) => i === layers.length - 1 ? 1 : 0.18 + i * 0.12 });
      tl = gsap.timeline();
      tl.to(bar, { scaleX: 1, duration: 1.55, ease: 'power2.inOut' }, 0)
        .to(layers.slice(0, -1), {
          x: (i) => (layers.length - 1 - i) * 10,
          y: (i) => (layers.length - 1 - i) * 5,
          duration: 0.55, stagger: 0.04, ease: 'power3.out'
        }, 0.15)
        .to(layers.slice(0, -1), { x: 0, y: 0, opacity: 0, duration: 0.45, stagger: 0.03, ease: 'expo.in' }, 1.05)
        .to(overlay, { yPercent: -100, duration: 0.72, ease: 'expo.inOut' }, 1.68);
    }

    page.querySelector('[data-anm-lsl-replay]')?.addEventListener('click', play);
    play();
    global.__setDemoState = (st) => {
      if (tl) tl.pause(parseFloat(st) || 0.7);
    };
    return { destroy: () => tl && tl.kill() };
  }
  global.initLogoStackLoader = initLogoStackLoader;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initLogoStackLoader(document));
  else initLogoStackLoader(document);
})(window);
