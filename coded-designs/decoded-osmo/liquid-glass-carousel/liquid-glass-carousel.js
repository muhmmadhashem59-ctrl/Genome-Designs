/* Liquid Glass Carousel (liquid-glass-carousel) — Decoded from references/osmo/osmo-liquid-glass-carousel-1440x900.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  // Mixed aspect ratios matching the real Osmo MP4 (wide landscape, narrow portrait, square)
  const SLIDES = [
    { title: 'Northbound',  sub: 'Fjord Route Field Guide', style: 'landscape',    w: 410, h: 270 },
    { title: 'Field Notes', sub: 'Moving Weather Study',    style: 'architecture', w: 235, h: 270 },
    { title: 'Granite',     sub: 'Vertical Face Record',    style: 'portrait',     w: 220, h: 270 },
    { title: 'Long Road',   sub: 'Horizon Line Journal',    style: 'landscape',    w: 400, h: 270 },
    { title: 'Shoreline',   sub: 'Dusk Coast Editorial',    style: 'architecture', w: 240, h: 270 },
    { title: 'Alpine Hut',  sub: 'High Pass Winter Log',    style: 'landscape',    w: 390, h: 270 },
    { title: 'Still Water', sub: 'Ridge Reflection',        style: 'product',      w: 250, h: 270 },
  ];

  function initLiquidGlassCarousel(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-liquid-carousel]');
    if (!sec) return null;
    const wrap = sec.querySelector('[data-anm-lgc-wrap]');
    const titleEl = sec.querySelector('[data-anm-lgc-title]');
    const subEl = sec.querySelector('[data-anm-lgc-sub]');
    const countEl = sec.querySelector('[data-anm-lgc-count]');

    const stripCanvas = document.createElement('canvas');
    stripCanvas.width = 2400;
    stripCanvas.height = 560;
    const sctx = stripCanvas.getContext('2d');

    const imgs = SLIDES.map((s, i) => {
      const im = new Image();
      if (global.DemoAssets) im.src = global.DemoAssets.createArtDataURL(i, 760, 560, s.style);
      return im;
    });

    const w = wrap.clientWidth || 1280;
    const h = wrap.clientHeight || 460;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    wrap.innerHTML = '';
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const stripTex = new THREE.CanvasTexture(stripCanvas);
    stripTex.minFilter = THREE.LinearFilter;
    stripTex.magFilter = THREE.LinearFilter;

    const uniforms = {
      uTex: { value: stripTex },
      uVel: { value: 0.0 },
    };

    // Exact Osmo MP4 shader:
    // 1. Center 50% is optically flat and razor-sharp
    // 2. Outer edges have steep UPWARD concave top-edge flare + gentle bottom lift + horizontal compression
    // 3. True RGB chromatic aberration + 5-tap directional optical blur at the curved glass rims!
    const mat = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      vertexShader: `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
      `,
      fragmentShader: `
        uniform sampler2D uTex;
        uniform float uVel;
        varying vec2 vUv;

        vec2 warpUV(vec2 uv, float ca) {
          float nx = (uv.x - 0.5) * 2.0; // -1..1
          float ax = abs(nx);
          float edge = pow(clamp((ax - 0.34) / 0.66, 0.0, 1.0), 2.2);

          // Horizontal optical compression toward viewport edges
          float compX = nx * (1.0 - edge * 0.26) + ca * edge * sign(nx);
          float u = compX * 0.5 + 0.5;

          // Asymmetric concave lens curve matching MP4: top flares strongly UPWARD, bottom bends gently
          float topFlare = edge * (0.34 + abs(uVel) * 0.14);
          float botLift  = edge * 0.05;
          float yMin = 0.0 + botLift;
          float yMax = 1.0 + topFlare;
          float v = (uv.y - yMin) / (yMax - yMin);
          // Slight vertical stretch near rim
          v = (v - 0.5) / (1.0 + edge * 0.45) + 0.5;
          return vec2(u, v);
        }

        vec4 sampleBlurred(vec2 uv, float blurAmt) {
          if (blurAmt < 0.0005) return texture2D(uTex, uv);
          vec4 acc = texture2D(uTex, uv) * 0.36;
          acc += texture2D(uTex, clamp(uv + vec2( blurAmt, 0.0), 0.0, 1.0)) * 0.20;
          acc += texture2D(uTex, clamp(uv + vec2(-blurAmt, 0.0), 0.0, 1.0)) * 0.20;
          acc += texture2D(uTex, clamp(uv + vec2( blurAmt * 2.1, 0.0), 0.0, 1.0)) * 0.12;
          acc += texture2D(uTex, clamp(uv + vec2(-blurAmt * 2.1, 0.0), 0.0, 1.0)) * 0.12;
          return acc;
        }

        void main() {
          float nx = (vUv.x - 0.5) * 2.0;
          float edge = pow(clamp((abs(nx) - 0.36) / 0.64, 0.0, 1.0), 2.1);
          float ca = 0.028 + abs(uVel) * 0.032;
          float blurAmt = edge * 0.0075 + abs(uVel) * 0.004;

          vec2 uvR = warpUV(vUv,  ca);
          vec2 uvG = warpUV(vUv,  0.0);
          vec2 uvB = warpUV(vUv, -ca * 1.2);

          if (uvG.y < 0.0 || uvG.y > 1.0 || uvG.x < 0.0 || uvG.x > 1.0) {
            discard;
          }

          vec4 cR = sampleBlurred(clamp(uvR, 0.0, 1.0), blurAmt);
          vec4 cG = sampleBlurred(clamp(uvG, 0.0, 1.0), blurAmt);
          vec4 cB = sampleBlurred(clamp(uvB, 0.0, 1.0), blurAmt);

          float a = max(max(cR.a, cG.a), cB.a);
          if (a < 0.01) discard;
          vec3 col = vec3(cR.r, cG.g, cB.b);
          gl_FragColor = vec4(col, a);
        }
      `,
    });

    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

    // Precompute cumulative centers for mixed-width slides
    const GAP = 34;
    let totalW = 0;
    const offsets = SLIDES.map((s) => {
      const center = totalW + s.w * 0.5;
      totalW += s.w + GAP;
      return center;
    });

    const state = { scrollPx: offsets[3], targetPx: offsets[3] };
    let dragging = false, lx = 0, raf = 0;

    function drawStrip() {
      const sw = stripCanvas.width, sh = stripCanvas.height;
      sctx.clearRect(0, 0, sw, sh);

      SLIDES.forEach((s, i) => {
        let diff = offsets[i] - state.scrollPx;
        while (diff > totalW / 2) diff -= totalW;
        while (diff < -totalW / 2) diff += totalW;
        const cx = sw * 0.5 + diff;
        if (cx < -s.w || cx > sw + s.w) return;

        const im = imgs[i];
        if (im.complete && im.naturalWidth > 0) {
          const ir = im.naturalWidth / im.naturalHeight;
          const cr = s.w / s.h;
          let sx = 0, sy = 0, cw = im.naturalWidth, ch = im.naturalHeight;
          if (ir > cr) { cw = ch * cr; sx = (im.naturalWidth - cw) * 0.5; }
          else { ch = cw / cr; sy = (im.naturalHeight - ch) * 0.5; }
          sctx.drawImage(im, sx, sy, cw, ch, cx - s.w * 0.5, (sh - s.h) * 0.5 + 16, s.w, s.h);
        }
      });
      stripTex.needsUpdate = true;
    }

    function nearestIndex(px) {
      let best = 0, bestD = 1e9;
      SLIDES.forEach((_, i) => {
        let d = offsets[i] - px;
        while (d > totalW / 2) d -= totalW;
        while (d < -totalW / 2) d += totalW;
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
      });
      return best;
    }

    function render() {
      const prev = state.scrollPx;
      state.scrollPx += (state.targetPx - state.scrollPx) * 0.1;
      uniforms.uVel.value = Math.max(-1.5, Math.min(1.5, (state.scrollPx - prev) / 40));

      drawStrip();
      renderer.render(scene, camera);

      const active = nearestIndex(state.scrollPx);
      titleEl.textContent = SLIDES[active].title;
      subEl.textContent = SLIDES[active].sub;
      countEl.textContent = `${String(active + 1).padStart(2, '0')}/${String(SLIDES.length).padStart(2, '0')}`;
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    const onDown = (e) => { dragging = true; lx = e.clientX; };
    const onMove = (e) => { if (!dragging) return; state.targetPx -= (e.clientX - lx) * 1.45; lx = e.clientX; };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      const idx = nearestIndex(state.targetPx);
      let d = offsets[idx] - state.targetPx;
      while (d > totalW / 2) d -= totalW;
      while (d < -totalW / 2) d += totalW;
      if (typeof gsap !== 'undefined') gsap.to(state, { targetPx: state.targetPx + d, duration: 0.72, ease: 'expo.out', overwrite: 'auto' });
      else state.targetPx += d;
    };
    const onWheel = (e) => { state.targetPx += (e.deltaY + e.deltaX) * 0.85; };
    const onResize = () => renderer.setSize(wrap.clientWidth || 1280, wrap.clientHeight || 460);

    sec.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    sec.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('resize', onResize);

    global.__setDemoState = (v) => {
      const idx = Math.max(0, Math.min(SLIDES.length - 1, parseInt(v, 10) || 3));
      state.targetPx = offsets[idx]; state.scrollPx = offsets[idx];
    };
    return {
      destroy() {
        cancelAnimationFrame(raf); renderer.dispose();
        sec.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        sec.removeEventListener('wheel', onWheel);
        window.removeEventListener('resize', onResize);
      }
    };
  }
  global.initLiquidGlassCarousel = initLiquidGlassCarousel;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initLiquidGlassCarousel(document));
  else initLiquidGlassCarousel(document);
})(window);
