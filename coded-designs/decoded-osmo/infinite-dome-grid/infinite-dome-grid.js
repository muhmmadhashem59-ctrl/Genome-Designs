/* Infinite Dome Grid (infinite-dome-grid) — Decoded from references/osmo/osmo-infinite-dome-grid-1440x900.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  const PROJECTS = [
    ['Tropic', 'Editorial, 2026'], ['Padel', 'Product, 2026'], ['Blur', 'Motion, 2026'], ['Riviera', 'Identity, 2025'],
    ['Azure', 'Campaign, 2026'], ['Stallion', 'Direction, 2025'], ['Prism', 'Packaging, 2026'], ['Oak', 'Architecture, 2026'],
    ['Solstice', 'Editorial, 2026'], ['Vesper', 'Space, 2025'], ['Canyon', 'Film, 2026'], ['Dune', 'Lookbook, 2026'],
    ['Nordic', 'Architecture, 2026'], ['Granite', 'Craft, 2025'], ['Velvet', 'Portrait, 2026'], ['Merid', 'Gear, 2026'],
  ];

  function initInfiniteDomeGrid(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-dome-grid]');
    if (!sec) return null;
    const stage = sec.querySelector('[data-anm-idg-stage]');
    const dot = sec.querySelector('[data-anm-idg-dot]');
    const modal = sec.querySelector('[data-anm-idg-modal]');
    const mCard = modal.querySelector('.idg_modal_card');
    stage.innerHTML = '';

    const COLS = 6, ROWS = 5, GAP_X = 274, GAP_Y = 274;
    const TOTAL_W = COLS * GAP_X, TOTAL_H = ROWS * GAP_Y;
    const tiles = [];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = (r * COLS + c) % PROJECTS.length;
        const [title, meta] = PROJECTS[idx];
        const src = global.DemoAssets ? global.DemoAssets.createArtDataURL(idx, 520, 520, 'all') : '';
        const el = document.createElement('div');
        el.className = 'idg_tile';
        el.innerHTML = `<img src="${src}" alt="${title}"><div class="idg_tile_label"><span>${title}</span><span>${meta}</span></div>`;
        el.addEventListener('click', () => { if (!dragMoved) openModal(title, meta, src); });
        stage.appendChild(el);
        tiles.push({ el, col: c, row: r });
      }
    }

    function openModal(title, meta, src) {
      modal.querySelector('[data-anm-idg-mimg]').src = src;
      modal.querySelector('[data-anm-idg-mtitle]').textContent = title;
      modal.querySelector('[data-anm-idg-mmeta]').textContent = meta;
      modal.classList.add('is-open');
      if (typeof gsap !== 'undefined') {
        gsap.to(modal, { opacity: 1, duration: 0.32, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(mCard, { scale: 1, duration: 0.45, ease: 'expo.out', overwrite: 'auto' });
      }
    }
    function closeModal() {
      modal.classList.remove('is-open');
      if (typeof gsap !== 'undefined') {
        gsap.to(modal, { opacity: 0, duration: 0.24, ease: 'power2.in', overwrite: 'auto' });
        gsap.to(mCard, { scale: 0.92, duration: 0.24, overwrite: 'auto' });
      }
    }
    modal.querySelector('[data-anm-idg-close]')?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    let ox = 0, oy = 0, tx = 0, ty = 0;
    let cursorX = (sec.clientWidth || 1280) * 0.5, cursorY = (sec.clientHeight || 720) * 0.5;
    let dragging = false, dragMoved = false, lx = 0, ly = 0, raf = 0;

    function render() {
      if (!dragging) { tx += 0.28; ty += 0.12; }
      ox += (tx - ox) * 0.085;
      oy += (ty - oy) * 0.085;
      const vw = sec.clientWidth || 1280, vh = sec.clientHeight || 720;
      const cxRel = cursorX - vw * 0.5, cyRel = cursorY - vh * 0.5;

      tiles.forEach((t) => {
        let x = ((t.col * GAP_X - ox) % TOTAL_W + TOTAL_W) % TOTAL_W - TOTAL_W * 0.5;
        let y = ((t.row * GAP_Y - oy) % TOTAL_H + TOTAL_H) % TOTAL_H - TOTAL_H * 0.5;
        const nx = x / (vw * 0.65), ny = y / (vh * 0.65);
        const dist2 = nx * nx + ny * ny;
        const z = -dist2 * 190;
        const rotY = -nx * 22, rotX = ny * 18;
        const sc = Math.max(0.76, 1.04 - dist2 * 0.12);

        // Per-tile cursor spotlight distance check (matches Osmo MP4!)
        const dCursor = Math.hypot(x - cxRel, y - cyRel);
        t.el.classList.toggle('is-lit', dCursor < 155);
        t.el.classList.toggle('is-near', dCursor >= 155 && dCursor < 320);
        t.el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
      });

      dot.style.left = `${cursorX}px`;
      dot.style.top = `${cursorY}px`;
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    const onMove = (e) => {
      cursorX = e.clientX; cursorY = e.clientY;
      if (dragging) {
        const dx = e.clientX - lx, dy = e.clientY - ly;
        if (Math.hypot(dx, dy) > 4) dragMoved = true;
        tx -= dx * 1.4; ty -= dy * 1.4;
        lx = e.clientX; ly = e.clientY;
      }
    };
    const onDown = (e) => { dragging = true; dragMoved = false; lx = e.clientX; ly = e.clientY; };
    const onUp = () => { dragging = false; };
    const onWheel = (e) => { tx += e.deltaX * 0.8 + e.deltaY * 0.5; ty += e.deltaY * 0.6; };

    sec.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    sec.addEventListener('wheel', onWheel, { passive: true });
    return { destroy: () => { cancelAnimationFrame(raf); sec.removeEventListener('pointerdown', onDown); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); sec.removeEventListener('wheel', onWheel); } };
  }
  global.initInfiniteDomeGrid = initInfiniteDomeGrid;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initInfiniteDomeGrid(document));
  else initInfiniteDomeGrid(document);
})(window);
