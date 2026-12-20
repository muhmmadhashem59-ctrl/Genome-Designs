/* Folder Tabs (folder-tabs) — Decoded from references/osmo/osmo-folder-tabs-1440x900.mp4 */
'use strict';
(function (global) {
  const DATA = [
    { bg:'#1c4723', fg:'#eef7ee', btnBg:'#eef7ee', btnFg:'#112612', kicker:'Brand identity', title:'Marks that hold<br>up at any size', desc:'Logos, type and colour built as one system, so the brand reads the same on a favicon as it does on a billboard.', btn:'See identity work' },
    { bg:'#306b34', fg:'#eef7ee', btnBg:'#eef7ee', btnFg:'#112612', kicker:'Motion', title:'Brands that<br>know how to move', desc:'Principles and ready-made transitions, so every launch film and loading state feels like it came from one hand.', btn:'See motion work' },
    { bg:'#64de37', fg:'#112612', btnBg:'#112612', btnFg:'#eef7ee', kicker:'Web', title:'Sites that feel<br>finished', desc:'Design and build in one team, from the first wireframe to the last easing curve on the menu.', btn:'See web work' },
    { bg:'#d9f5cf', fg:'#112612', btnBg:'#112612', btnFg:'#eef7ee', kicker:'Print', title:'Paper you want<br>to keep', desc:'Books, posters and packaging with the same care for colour as the screen work, proofed on press.', btn:'See print work' },
  ];

  function initFolderTabs(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-folder-tabs]');
    if (!sec) return null;
    const tabs = Array.from(sec.querySelectorAll('.ft_tab'));
    const body = sec.querySelector('[data-anm-ft-body]');
    const kicker = sec.querySelector('[data-anm-ft-kicker]');
    const title = sec.querySelector('[data-anm-ft-title]');
    const desc = sec.querySelector('[data-anm-ft-desc]');
    const btn = sec.querySelector('[data-anm-ft-btn]');

    function select(idx) {
      const d = DATA[idx] || DATA[0];
      tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
      body.style.background = d.bg;
      body.style.color = d.fg;
      kicker.textContent = d.kicker;
      title.innerHTML = d.title;
      desc.textContent = d.desc;
      btn.textContent = d.btn;
      btn.style.background = d.btnBg;
      btn.style.color = d.btnFg;
      if (typeof gsap !== 'undefined') {
        gsap.fromTo([kicker, title, desc, btn], { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.38, ease: 'power3.out' });
      }
    }

    tabs.forEach((t, i) => t.addEventListener('click', () => select(i)));
    select(0);
    global.__setDemoState = (st) => select(parseInt(st, 10) || 2);
    return { destroy: () => {} };
  }
  global.initFolderTabs = initFolderTabs;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initFolderTabs(document));
  else initFolderTabs(document);
})(window);
