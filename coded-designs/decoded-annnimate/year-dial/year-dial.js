/* Year Dial (year-dial) — Decoded from references/annnimate/annnimate-year-dial.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  var MONTHS = [
    { name: 'January', badge: 'photo', text: 'The first rackets of the year, strung by hand at dawn.' },
    { name: 'February', badge: 'photo', text: 'Cold asphalt loops and early coffee stops along the Danube.' },
    { name: 'March', badge: 'num', num: '04', text: 'Spring blocks begin—cadence drills and fresh tubulars.' },
    { name: 'April', badge: 'photo', text: 'First gravel passes open as the snowline retreats.' },
    { name: 'May', badge: 'photo', text: 'Long twilight rides across the valley floor.' },
    { name: 'June', badge: 'num', num: '07', text: 'Rally blades by the dozen, glued and trued for the summer.' },
    { name: 'July', badge: 'photo', text: 'High-altitude camp under crisp alpine skies.' },
    { name: 'August', badge: 'photo', text: 'Salt flats at dusk and late-night wheel builds.' },
    { name: 'September', badge: 'num', num: '10', text: 'First frost on the ridge. Gloves on, pace down, nobody in a hurry.' },
    { name: 'October', badge: 'photo', text: 'Amber larch trails and quiet forest switchbacks.' },
    { name: 'November', badge: 'photo', text: 'Workshop lanterns on early; frames stripped and inspected.' },
    { name: 'December', badge: 'photo', text: 'Off season. Recovery, review, one easy ride on the last day.' }
  ];

  function initYearDial(root) {
    root = root || document.querySelector('[data-anm-year-dial]');
    if (!root) return null;

    var itemsWrap = root.querySelector('[data-anm-yd-items]');
    var svg = root.querySelector('[data-anm-yd-svg]');
    var captionEl = root.querySelector('[data-anm-yd-caption]');
    var photos = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];

    var state = { angle: -2 * ((Math.PI * 2) / 12), targetAngle: -2 * ((Math.PI * 2) / 12), active: 2 };
    var nodes = [];
    itemsWrap.innerHTML = '';

    MONTHS.forEach(function (m, i) {
      var lbl = document.createElement('div');
      lbl.className = 'yd_month_label';
      lbl.textContent = m.name;

      var badge = document.createElement('button');
      badge.type = 'button';
      badge.className = 'yd_badge' + (m.badge === 'num' ? ' yd_badge--num' : '');
      if (m.badge === 'num') {
        badge.textContent = m.num;
      } else {
        var img = document.createElement('img');
        if (photos.length) img.src = photos[i % photos.length];
        img.alt = m.name;
        badge.appendChild(img);
      }
      badge.addEventListener('click', function () {
        state.targetAngle = -i * ((Math.PI * 2) / 12);
      });

      itemsWrap.appendChild(lbl);
      itemsWrap.appendChild(badge);
      nodes.push({ lbl: lbl, badge: badge });
    });

    function render() {
      var W = root.clientWidth || window.innerWidth;
      var H = root.clientHeight || window.innerHeight;
      var cx = W * 0.86;
      var cy = H * 0.50;
      var R_badge = Math.min(W * 0.36, H * 0.56);
      var R_tickIn = R_badge + 66;
      var R_tickOut = R_badge + 84;
      var R_label = R_badge + 96;

      // Render crisp watch tick marks around the dial
      var tickLines = [];
      var TICKS = 120;
      for (var t = 0; t < TICKS; t++) {
        var a = Math.PI + (t / TICKS) * Math.PI * 2 + state.angle;
        var major = (t % 10 === 0);
        var r1 = R_tickIn;
        var r2 = major ? R_tickOut + 10 : R_tickOut;
        var x1 = cx + Math.cos(a) * r1;
        var y1 = cy + Math.sin(a) * r1;
        var x2 = cx + Math.cos(a) * r2;
        var y2 = cy + Math.sin(a) * r2;
        if (x1 > -40 && x1 < W + 40 && y1 > -40 && y1 < H + 40) {
          tickLines.push(
            '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) +
            '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) +
            '" stroke="rgba(255,255,255,' + (major ? '0.45' : '0.16') + ')" stroke-width="' + (major ? '1.3' : '0.9') + '"/>'
          );
        }
      }
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.innerHTML = tickLines.join('');

      var bestIdx = 0, bestDist = 99;
      for (var i = 0; i < MONTHS.length; i++) {
        var ang = Math.PI + i * ((Math.PI * 2) / 12) + state.angle;
        // Distance from 9 o'clock (Math.PI)
        var diff = Math.atan2(Math.sin(ang - Math.PI), Math.cos(ang - Math.PI));
        if (Math.abs(diff) < bestDist) { bestDist = Math.abs(diff); bestIdx = i; }

        var bx = cx + Math.cos(ang) * R_badge;
        var by = cy + Math.sin(ang) * R_badge;
        var lx = cx + Math.cos(ang) * R_label;
        var ly = cy + Math.sin(ang) * R_label;
        var vis = Math.max(0.14, 1 - Math.abs(diff) * 0.85);
        var sc = 0.78 + Math.max(0, 1 - Math.abs(diff) * 1.1) * 0.34;

        nodes[i].badge.style.transform = 'translate3d(' + bx.toFixed(1) + 'px,' + by.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
        nodes[i].badge.style.opacity = vis.toFixed(3);

        var deg = (ang - Math.PI) * (180 / Math.PI);
        nodes[i].lbl.style.left = (lx - 72).toFixed(1) + 'px';
        nodes[i].lbl.style.top = (ly - 8).toFixed(1) + 'px';
        nodes[i].lbl.style.width = '72px';
        nodes[i].lbl.style.textAlign = 'right';
        nodes[i].lbl.style.transform = 'rotate(' + deg.toFixed(1) + 'deg)';
        nodes[i].lbl.style.opacity = vis.toFixed(3);
      }

      if (bestIdx !== state.active) {
        state.active = bestIdx;
        captionEl.textContent = MONTHS[bestIdx].text;
      }
      nodes.forEach(function (n, idx) {
        n.badge.classList.toggle('is-active', idx === bestIdx);
        n.lbl.classList.toggle('is-active', idx === bestIdx);
      });
    }

    function tick() {
      state.angle += (state.targetAngle - state.angle) * 0.1;
      render();
    }

    if (global.gsap && global.gsap.ticker) {
      global.gsap.ticker.add(tick);
    } else {
      (function loop() { tick(); requestAnimationFrame(loop); })();
    }

    root.addEventListener('wheel', function (e) {
      state.targetAngle -= e.deltaY * 0.0022;
    }, { passive: true });

    var dragging = false, lastY = 0;
    root.addEventListener('pointerdown', function (e) { dragging = true; lastY = e.clientY; });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dy = e.clientY - lastY;
      lastY = e.clientY;
      state.targetAngle += dy * 0.0055;
    });
    window.addEventListener('pointerup', function () { dragging = false; });

    render();
    return { destroy: function () { if (global.gsap) global.gsap.ticker.remove(tick); } };
  }

  global.initYearDial = initYearDial;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initYearDial(); });
  } else {
    initYearDial();
  }
})(window);
