'use strict';
(function (global) {
  var DISCS = [
    { title: 'Identity', desc: 'Narrative, naming and visual systems.' },
    { title: 'Digital', desc: 'Flagship web experiences and design systems.' },
    { title: 'Motion', desc: 'Kinetic choreography, 3D worlds and shaders.' },
    { title: 'Direction', desc: 'Art direction, film supervision and editorial.' }
  ];

  function initObelisk(root) {
    root = root || document.querySelector('[data-anm-obelisk]');
    if (!root) return null;
    var bg = root.querySelector('[data-anm-obk-bg]');
    var thumb = root.querySelector('[data-anm-obk-thumb]');
    var frame = root.querySelector('[data-anm-obk-frame]');
    var ui = root.querySelectorAll('[data-anm-obk-ui]');
    var dTitle = root.querySelector('[data-anm-obk-dtitle]');
    var dDesc = root.querySelector('[data-anm-obk-ddesc]');
    var btns = Array.prototype.slice.call(root.querySelectorAll('[data-anm-obk-disc]'));

    var src = (global.SCOUT_ASSETS && global.SCOUT_ASSETS.obelisk_monolith) || '';
    if (bg && src) bg.src = src;
    if (thumb && src) thumb.src = src;

    if (global.gsap) {
      var tl = global.gsap.timeline();
      tl.fromTo(frame,
        { scale: 0.86, borderRadius: '20px' },
        { scale: 1, borderRadius: '0px', duration: 1.05, ease: 'expo.out' }
      );
      tl.fromTo(ui, { opacity: 0, y: 18 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.65, ease: 'power3.out' }, 0.35);
    }

    btns.forEach(function (b, idx) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
        dTitle.textContent = DISCS[idx].title;
        dDesc.textContent = DISCS[idx].desc;
      });
    });
    return { destroy: function () {} };
  }
  global.initObelisk = initObelisk;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initObelisk(); });
  else initObelisk();
})(window);
