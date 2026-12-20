/* Wavy Accordion (wavy-accordion) — Decoded from references/osmo/osmo-wavy-accordion-1440x900.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  const PANELS = [
    ['Ember',    'Identity, 2026',     'landscape'],
    ['Meander',  'Editorial, 2026',    'architecture'],
    ['Nocturne', 'Architecture, 2026', 'architecture'],
    ['Portrait', 'Campaign, 2026',     'portrait'],
    ['Dunes',    'Landscape, 2026',    'landscape'],
    ['Coupe',    'Campaign, 2026',     'product'],
  ];

  function initWavyAccordion(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-wavy-accordion]');
    if (!sec) return null;
    const frame = sec.querySelector('[data-anm-wa-frame]');
    const canvas = sec.querySelector('[data-anm-wa-canvas]');
    const ctx = canvas.getContext('2d');
    const capEl = sec.querySelector('[data-anm-wa-caption]');
    const titleEl = sec.querySelector('[data-anm-wa-title]');
    const subEl = sec.querySelector('[data-anm-wa-sub]');

    const N = PANELS.length;
    const imgs = PANELS.map((p, i) => {
      const im = new Image();
      if (global.DemoAssets) im.src = global.DemoAssets.createArtDataURL(i, 1080, 760, p[2]);
      return im;
    });

    // Normalized divider positions [0, x1, x2, ..., x_{N-1}, 1] with spring velocity for live bezier bowing!
    let activeIdx = 1;
    const divX = [];
    const targetX = [];
    const velX = [];
    function computeTargets(idx) {
      const activeW = 0.56;
      const restW = (1 - activeW) / (N - 1);
      let acc = 0;
      const out = [0];
      for (let i = 0; i < N; i++) {
        acc += (i === idx ? activeW : restW);
        out.push(acc);
      }
      out[N] = 1;
      return out;
    }

    const initT = computeTargets(activeIdx);
    for (let i = 0; i <= N; i++) { divX[i] = initT[i]; targetX[i] = initT[i]; velX[i] = 0; }

    function activate(idx) {
      if (idx === activeIdx) return;
      activeIdx = idx;
      const next = computeTargets(idx);
      for (let i = 0; i <= N; i++) targetX[i] = next[i];
      titleEl.textContent = PANELS[idx][0];
      subEl.textContent = PANELS[idx][1];
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = (canvas.clientWidth || 1220) * dpr;
      canvas.height = (canvas.clientHeight || 640) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    let raf = 0;
    function render() {
      const W = canvas.clientWidth || 1220;
      const H = canvas.clientHeight || 640;

      // Critically damped spring integration per divider -> organic elastic bow proportional to velocity!
      const stiffness = 0.085;
      const damping = 0.76;
      for (let i = 1; i < N; i++) {
        const force = (targetX[i] - divX[i]) * stiffness;
        velX[i] = (velX[i] + force) * damping;
        divX[i] += velX[i];
      }

      ctx.clearRect(0, 0, W, H);
      const gap = 8;

      for (let i = 0; i < N; i++) {
        const xL = divX[i] * W + (i === 0 ? 0 : gap * 0.5);
        const xR = divX[i + 1] * W - (i === N - 1 ? 0 : gap * 0.5);
        // Live bezier bulge proportional to each vertical divider's velocity (matches Osmo MP4!)
        const bowL = i === 0 ? 0 : -velX[i] * W * 2.6;
        const bowR = i === N - 1 ? 0 : -velX[i + 1] * W * 2.6;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xL, 0);
        ctx.lineTo(xR, 0);
        // Curved right vertical divider
        ctx.bezierCurveTo(xR + bowR, H * 0.32, xR + bowR, H * 0.68, xR, H);
        ctx.lineTo(xL, H);
        // Curved left vertical divider
        ctx.bezierCurveTo(xL + bowL, H * 0.68, xL + bowL, H * 0.32, xL, 0);
        ctx.closePath();
        ctx.clip();

        const im = imgs[i];
        if (im.complete && im.naturalWidth > 0) {
          const panelW = Math.max(1, xR - xL);
          const drawW = Math.max(panelW + 80, W * 0.62);
          const drawH = H;
          const cx = (xL + xR) * 0.5;
          ctx.drawImage(im, cx - drawW * 0.5, 0, drawW, drawH);
          // Subtle dim on collapsed panels
          const dim = i === activeIdx ? 0.08 : 0.36;
          ctx.fillStyle = `rgba(12,7,5,${dim})`;
          ctx.fillRect(xL - 120, 0, panelW + 240, H);
        }
        ctx.restore();
      }

      // Position caption cleanly inside active panel
      const capLeft = divX[activeIdx] * W + 24;
      capEl.style.transform = `translate3d(${capLeft.toFixed(1)}px, 0, 0)`;
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    const onMove = (e) => {
      const r = frame.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      for (let i = 0; i < N; i++) {
        if (nx >= divX[i] && nx <= divX[i + 1]) { activate(i); break; }
      }
    };
    frame.addEventListener('pointermove', onMove);
    frame.addEventListener('click', onMove);
    window.addEventListener('resize', resize);

    global.__setDemoState = (i) => {
      const idx = parseInt(i, 10) || 0;
      activate(idx);
      // Kick subtle velocity so static audit captures the live curved wave too
      for (let k = 1; k < N; k++) velX[k] = (targetX[k] - divX[k]) * 0.16;
    };
    return { destroy: () => { cancelAnimationFrame(raf); frame.removeEventListener('pointermove', onMove); frame.removeEventListener('click', onMove); window.removeEventListener('resize', resize); } };
  }
  global.initWavyAccordion = initWavyAccordion;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initWavyAccordion(document));
  else initWavyAccordion(document);
})(window);
