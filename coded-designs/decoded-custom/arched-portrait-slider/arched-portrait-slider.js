/* Arched Portrait Slider (arched-portrait-slider) — Decoded from references/custom/5bf6077c24e841ad916c5d995eb6dbeb49c3beebdaeb9dc09ebbe55c9a7bed20.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  const PEOPLE = [
    ['Romy Soret', 'portrait'], ['Milan Vey', 'portrait'], ['Elina Rowe', 'portrait'],
    ['Ivo Calder', 'architecture'], ['Nadia K.', 'landscape'], ['Tomas V.', 'product']
  ];

  function initArchedPortraitSlider(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-arched-portraits]');
    if (!sec) return null;
    const intro = sec.querySelector('[data-anm-aps-intro]');
    const stage = sec.querySelector('[data-anm-aps-stage]');
    stage.innerHTML = '';

    const cards = PEOPLE.map(([name, style], i) => {
      const el = document.createElement('article');
      el.className = 'aps_card';
      const src = global.DemoAssets ? global.DemoAssets.createArtDataURL(i, 540, 720, style) : '';
      el.innerHTML = `<div class="aps_frame"><img src="${src}" alt="${name}"></div><span class="aps_name">${name}</span>`;
      stage.appendChild(el);
      return el;
    });

    function update(p) {
      const vw = sec.clientWidth || 1280;
      const R = Math.max(1150, vw * 1.15);
      // Intro headline glides smoothly up as the first card arrives from bottom-right (matches MP4 00:00 -> 00:01)
      const introY = -50 - Math.min(1, p * 4.2) * 140;
      intro.style.transform = `translateY(${introY.toFixed(1)}%)`;
      intro.style.opacity = String(Math.max(0, 1 - p * 4.5));

      // Travel from -1.4 (off right) through all cards to cards.length + 0.5 (off left)
      const centerIdx = -1.35 + p * (cards.length + 1.85);

      cards.forEach((c, i) => {
        const diff = i - centerIdx;
        const angDeg = diff * 20;
        const rad = (angDeg * Math.PI) / 180;
        const x = Math.sin(rad) * R;
        const y = (1 - Math.cos(rad)) * R;
        const ad = Math.abs(diff);

        c.classList.toggle('is-center', ad < 0.5);
        c.style.zIndex = String(20 - Math.round(ad * 4));
        c.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) rotate(${angDeg.toFixed(2)}deg)`;
        c.style.opacity = ad > 2.6 ? '0' : '1';
      });
    }

    update(0);
    const st = typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.create({
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 1.15,
      onUpdate: (self) => update(self.progress),
    }) : null;
    window.addEventListener('resize', () => update(st ? st.progress : 0));

    global.__setDemoState = (v) => update(parseFloat(v) || 0.42);
    return { destroy: () => st && st.kill() };
  }
  global.initArchedPortraitSlider = initArchedPortraitSlider;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initArchedPortraitSlider(document));
  else initArchedPortraitSlider(document);
})(window);
