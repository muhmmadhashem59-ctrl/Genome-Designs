/* Photo Stack Gallery (photo-stack-gallery) — Decoded from references/annnimate/annnimate-photo-stack-gallery.mp4 */
'use strict';
(function (global) {
  const NAMES = ['Vela Pro', 'Carbon Fin', 'Gravel Saddle', 'Alloy Flask', 'Studio Lamp', 'Hub Shell'];
  function initPhotoStackGallery(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-photo-stack]');
    if (!sec) return null;
    const wrap = sec.querySelector('[data-anm-psg-cards]');
    const countEl = sec.querySelector('[data-anm-psg-count]');
    const nameEl = sec.querySelector('[data-anm-psg-name]');
    wrap.innerHTML = '';

    const cards = NAMES.map((name, i) => {
      const el = document.createElement('div');
      el.className = 'psg_card';
      const url = global.DemoAssets ? global.DemoAssets.createArtDataURL(i + 4, 520, 640, 'product') : '';
      el.innerHTML = `<img src="${url}" alt="${name}">`;
      wrap.appendChild(el);
      return el;
    });

    let open = false, active = 0;
    function layout(instant) {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      sec.classList.toggle('is-open', open);
      countEl.textContent = `${String(active + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
      nameEl.textContent = NAMES[active];

      let railIdx = 0;
      cards.forEach((card, i) => {
        let props;
        if (!open) {
          const w = 190, h = 235;
          props = {
            x: vw * 0.5 - w * 0.5,
            y: vh * 0.5 - h * 0.5 - (cards.length - 1 - i) * 7,
            width: w, height: h, borderRadius: 22, zIndex: i + 1
          };
        } else if (i === active) {
          const w = Math.min(390, vw * 0.31), h = Math.min(480, vh * 0.62);
          props = { x: vw * 0.62, y: vh * 0.5 - h * 0.5, width: w, height: h, borderRadius: 28, zIndex: 20 };
        } else {
          const w = 68, h = 84, gap = 12;
          const totalH = (cards.length - 1) * (h + gap) - gap;
          props = { x: 42, y: vh * 0.5 - totalH * 0.5 + railIdx * (h + gap), width: w, height: h, borderRadius: 12, zIndex: 10 };
          railIdx++;
        }
        if (typeof gsap !== 'undefined' && !instant) {
          gsap.to(card, { ...props, duration: 0.72, ease: 'expo.inOut', overwrite: 'auto' });
        } else {
          Object.assign(card.style, {
            transform: `translate3d(${props.x}px, ${props.y}px, 0)`,
            width: `${props.width}px`, height: `${props.height}px`,
            borderRadius: `${props.borderRadius}px`, zIndex: String(props.zIndex)
          });
        }
      });
    }

    cards.forEach((card, i) => {
      card.addEventListener('click', () => {
        if (!open) { open = true; active = i; }
        else { active = i; }
        layout(false);
      });
    });
    sec.querySelector('[data-anm-psg-close]')?.addEventListener('click', () => { open = false; layout(false); });
    window.addEventListener('resize', () => layout(true));
    layout(true);

    global.__setDemoState = (st) => { open = st === 'open'; layout(true); };
    return { destroy: () => {} };
  }
  global.initPhotoStackGallery = initPhotoStackGallery;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initPhotoStackGallery(document));
  else initPhotoStackGallery(document);
})(window);
