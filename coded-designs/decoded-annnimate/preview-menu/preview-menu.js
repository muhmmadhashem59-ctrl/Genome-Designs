/* Preview Menu (preview-menu) — Decoded from references/annnimate/annnimate-preview-menu.mp4 */
'use strict';
(function (global) {
  function initPreviewMenu(root) {
    const scope = root || document;
    const page = scope.querySelector('[data-anm-preview-menu]');
    if (!page) return null;
    const toggle = page.querySelector('[data-anm-pm-toggle]');
    const backdrop = page.querySelector('[data-anm-pm-backdrop]');
    const links = Array.from(page.querySelectorAll('.pm_dlink'));
    const imgs = Array.from(page.querySelectorAll('[data-anm-pm-strip] img'));

    function setOpen(open) {
      page.classList.toggle('is-open', open);
      toggle.textContent = open ? 'Close' : 'Menu';
    }

    function setPreview(setIdx) {
      links.forEach((l, i) => l.classList.toggle('is-active', i === setIdx));
      imgs.forEach((im, i) => {
        if (global.DemoAssets) {
          im.src = global.DemoAssets.createArtDataURL(setIdx * 3 + i, 320, 400, setIdx % 2 ? 'landscape' : 'product');
        }
      });
    }

    toggle?.addEventListener('click', () => setOpen(!page.classList.contains('is-open')));
    backdrop?.addEventListener('click', () => setOpen(false));
    links.forEach((l, i) => l.addEventListener('mouseenter', () => setPreview(i)));
    global.__setDemoState = (st) => { setOpen(st === 'open' || st === 'rides'); if (st === 'rides') setPreview(1); };
    return { destroy: () => {} };
  }
  global.initPreviewMenu = initPreviewMenu;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initPreviewMenu(document));
  else initPreviewMenu(document);
})(window);
