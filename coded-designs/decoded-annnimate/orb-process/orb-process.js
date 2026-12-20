/* Orb Process (orb-process) — Decoded from references/annnimate/annnimate-orb-process.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  var STEPS = [
    { num: '01', name: 'Fitting', time: 'One morning', desc: 'We measure your frame, your reach and the roads you ride. A tape, a notebook and an hour of questions.' },
    { num: '02', name: 'Pattern', time: 'One week', desc: 'Spoke count and rim depth are drawn for your weight and your routes.' },
    { num: '03', name: 'Lacing', time: 'Three days', desc: 'Thirty-two spokes crossed by hand, tensioned evenly around the hub flange.' },
    { num: '04', name: 'Truing', time: 'Two days', desc: 'The wheel is trued twice, on the stand and again after a day of rest.' },
    { num: '05', name: 'Delivery', time: 'Three weeks in', desc: 'Boxed and weighed, with the build sheet inside. Three weeks from the first fitting.' }
  ];

  function initOrbProcess(root) {
    root = root || document.querySelector('[data-anm-orb-process]');
    if (!root) return null;

    var nodesWrap = root.querySelector('[data-anm-op-nodes]');
    var arcEl = root.querySelector('[data-anm-op-arc]');
    var numEl = root.querySelector('[data-anm-op-num]');
    var nameEl = root.querySelector('[data-anm-op-name]');
    var timeEl = root.querySelector('[data-anm-op-time]');
    var descEl = root.querySelector('[data-anm-op-desc]');
    var canvas = root.querySelector('[data-anm-op-canvas]');
    var ctx = canvas.getContext('2d');

    var active = 0;
    var ringAngle = { v: 0 };
    var CIRC = 2 * Math.PI * 222;
    var nodeEls = [];

    nodesWrap.innerHTML = '';
    STEPS.forEach(function (st, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'op_node' + (i === 0 ? ' is-active' : '');
      btn.innerHTML = '<b>' + st.num + '</b><span>' + st.name + '</span>';
      btn.addEventListener('click', function () { setStep(i); });
      nodesWrap.appendChild(btn);
      nodeEls.push(btn);
    });

    function positionNodes() {
      var R = (nodesWrap.clientWidth || 500) * 0.495;
      for (var i = 0; i < nodeEls.length; i++) {
        var ang = -Math.PI / 2 + (i * Math.PI * 2) / STEPS.length + ringAngle.v;
        var x = Math.cos(ang) * R;
        var y = Math.sin(ang) * R;
        nodeEls[i].style.transform = 'translate(calc(-50% + ' + x.toFixed(1) + 'px), calc(-50% + ' + y.toFixed(1) + 'px))';
      }
    }

    function setStep(idx) {
      active = ((idx % STEPS.length) + STEPS.length) % STEPS.length;
      nodeEls.forEach(function (el, i) { el.classList.toggle('is-active', i === active); });
      var st = STEPS[active];
      numEl.textContent = st.num;
      nameEl.textContent = st.name;
      timeEl.textContent = st.time;
      descEl.textContent = st.desc;

      var targetAngle = -(active * Math.PI * 2) / STEPS.length;
      var targetDash = CIRC * (1 - (active + 1) / STEPS.length);
      if (global.gsap) {
        global.gsap.to(ringAngle, { v: targetAngle, duration: 0.72, ease: 'expo.out', onUpdate: positionNodes });
        global.gsap.to(arcEl, { attr: { 'stroke-dashoffset': targetDash }, duration: 0.72, ease: 'expo.out' });
      } else {
        ringAngle.v = targetAngle;
        arcEl.setAttribute('stroke-dashoffset', String(targetDash));
        positionNodes();
      }
    }

    // Live organic swirling sage-green & ivory fluid marble orb
    var t = 0;
    function drawOrb() {
      t += 0.012;
      var W = canvas.width, H = canvas.height;
      ctx.fillStyle = '#edf0e8';
      ctx.fillRect(0, 0, W, H);

      var blobs = [
        { x: 0.5 + Math.cos(t * 0.9) * 0.24, y: 0.58 + Math.sin(t * 0.7) * 0.2, r: 0.52, c: 'rgba(56, 84, 48, 0.85)' },
        { x: 0.34 + Math.sin(t * 1.1) * 0.22, y: 0.42 + Math.cos(t * 0.8) * 0.2, r: 0.44, c: 'rgba(112, 146, 98, 0.78)' },
        { x: 0.68 + Math.cos(t * 0.6) * 0.18, y: 0.36 + Math.sin(t * 1.2) * 0.22, r: 0.40, c: 'rgba(244, 246, 238, 0.92)' },
        { x: 0.46 + Math.sin(t * 0.75 + active) * 0.25, y: 0.66 + Math.cos(t * 0.95) * 0.16, r: 0.48, c: 'rgba(42, 66, 38, 0.88)' },
        { x: 0.58 + Math.cos(t * 1.3) * 0.2, y: 0.52 + Math.sin(t * 0.85) * 0.18, r: 0.36, c: 'rgba(168, 194, 152, 0.72)' }
      ];

      ctx.save();
      ctx.filter = 'blur(26px)';
      blobs.forEach(function (b) {
        var g = ctx.createRadialGradient(b.x * W, b.y * H, 10, b.x * W, b.y * H, b.r * W);
        g.addColorStop(0, b.c);
        g.addColorStop(1, 'rgba(237, 240, 232, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x * W, b.y * H, b.r * W, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Specular glass sphere highlight
      var shine = ctx.createRadialGradient(W * 0.32, H * 0.26, 8, W * 0.36, H * 0.3, W * 0.48);
      shine.addColorStop(0, 'rgba(255,255,255,0.62)');
      shine.addColorStop(0.5, 'rgba(255,255,255,0.12)');
      shine.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = shine;
      ctx.fillRect(0, 0, W, H);
    }

    if (global.gsap && global.gsap.ticker) {
      global.gsap.ticker.add(drawOrb);
    } else {
      (function loop() { drawOrb(); requestAnimationFrame(loop); })();
    }

    root.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > 16) setStep(active + (e.deltaY > 0 ? 1 : -1));
    }, { passive: true });
    window.addEventListener('resize', positionNodes);

    setStep(0);
    drawOrb();
    return { setStep: setStep };
  }

  global.initOrbProcess = initOrbProcess;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initOrbProcess(); });
  } else {
    initOrbProcess();
  }
})(window);
