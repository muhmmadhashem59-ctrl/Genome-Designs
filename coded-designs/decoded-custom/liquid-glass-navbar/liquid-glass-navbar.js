/* Liquid Glass Navbar (liquid-glass-navbar) — Decoded from references/custom/deab03d413714d3d85d64538641f648c.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  function initLiquidGlassNavbar(root) {
    root = root || document.querySelector('[data-anm-liquid-navbar]');
    if (!root) return null;

    var bg = root.querySelector('[data-anm-lgn-bg]');
    var avatar = root.querySelector('[data-anm-lgn-avatar]');
    var assets = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];
    if (bg && assets[4]) bg.src = assets[4];
    if (avatar && assets[8]) avatar.src = assets[8];

    var links = Array.prototype.slice.call(root.querySelectorAll('[data-anm-lgn-link]'));
    var indicator = root.querySelector('[data-anm-lgn-indicator]');
    var profileBtn = root.querySelector('[data-anm-lgn-profile]');
    var menu = root.querySelector('[data-anm-lgn-menu]');
    var rows = Array.prototype.slice.call(root.querySelectorAll('[data-anm-lgn-row]'));
    var handle = root.querySelector('[data-anm-lgn-handle]');
    var cluster = root.querySelector('[data-anm-lgn-cluster]');

    function moveIndicator(target, immediate) {
      if (!target || !indicator) return;
      var x = target.offsetLeft;
      var w = target.offsetWidth;
      if (immediate || !global.gsap) {
        indicator.style.transform = 'translateX(' + x + 'px)';
        indicator.style.width = w + 'px';
      } else {
        global.gsap.to(indicator, {
          x: x,
          width: w,
          duration: 0.42,
          ease: 'expo.out'
        });
      }
    }

    links.forEach(function (btn) {
      btn.addEventListener('click', function () {
        links.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        moveIndicator(btn, false);
      });
    });
    moveIndicator(links[0], true);
    window.addEventListener('resize', function () {
      var active = root.querySelector('.lgn_link.is-active') || links[0];
      moveIndicator(active, true);
    });

    // Exact liquid-droplet morph open/close animation
    var isOpen = false;
    var tl = null;

    function setMenuOpen(open) {
      if (isOpen === open) return;
      isOpen = open;
      profileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (tl) tl.kill();

      if (!global.gsap) {
        menu.style.visibility = open ? 'visible' : 'hidden';
        menu.style.opacity = open ? '1' : '0';
        menu.style.pointerEvents = open ? 'auto' : 'none';
        return;
      }

      if (open) {
        menu.style.visibility = 'visible';
        menu.style.pointerEvents = 'auto';
        tl = global.gsap.timeline();
        tl.fromTo(menu,
          { scale: 0.35, y: 18, opacity: 0, borderRadius: '44px', filter: 'blur(8px)' },
          { scale: 1, y: 0, opacity: 1, borderRadius: '20px', filter: 'blur(0px)', duration: 0.52, ease: 'back.out(1.35)' }
        );
        tl.fromTo(rows,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.28, stagger: 0.032, ease: 'power2.out' },
          0.12
        );
        global.gsap.to(profileBtn, { scale: 0.94, duration: 0.22, ease: 'power2.out' });
      } else {
        menu.style.pointerEvents = 'none';
        tl = global.gsap.timeline({
          onComplete: function () { menu.style.visibility = 'hidden'; }
        });
        tl.to(rows, { opacity: 0, y: 5, duration: 0.14, ease: 'power2.in' }, 0);
        tl.to(menu, {
          scale: 0.35,
          y: 16,
          opacity: 0,
          borderRadius: '44px',
          filter: 'blur(6px)',
          duration: 0.32,
          ease: 'power3.inOut'
        }, 0.04);
        global.gsap.to(profileBtn, { scale: 1, duration: 0.24, ease: 'power2.out' });
      }
    }

    profileBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenuOpen(!isOpen);
    });
    document.addEventListener('click', function (e) {
      if (isOpen && !menu.contains(e.target) && !profileBtn.contains(e.target)) {
        setMenuOpen(false);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) setMenuOpen(false);
    });

    // Subtle draggable dock via the 6-dot handle
    var dragging = false, startX = 0, startY = 0, curX = 0, curY = 0;
    if (handle && cluster) {
      handle.addEventListener('pointerdown', function (e) {
        dragging = true;
        startX = e.clientX - curX;
        startY = e.clientY - curY;
        handle.setPointerCapture(e.pointerId);
      });
      handle.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        curX = Math.max(-220, Math.min(220, e.clientX - startX));
        curY = Math.max(-180, Math.min(120, e.clientY - startY));
        cluster.style.transform = 'translate3d(' + curX + 'px,' + curY + 'px,0)';
      });
      handle.addEventListener('pointerup', function () { dragging = false; });
    }

    return { openMenu: function () { setMenuOpen(true); }, closeMenu: function () { setMenuOpen(false); } };
  }

  global.initLiquidGlassNavbar = initLiquidGlassNavbar;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initLiquidGlassNavbar(); });
  } else {
    initLiquidGlassNavbar();
  }
})(window);
