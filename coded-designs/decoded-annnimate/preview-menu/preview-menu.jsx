'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './preview-menu.css';

/**
 * PreviewMenu
 * Minimal hero with a top trigger that dims the page and drops a centered dark floating navigation card with a hover-synced 3-photo preview strip.
 * Decoded from: references/annnimate/annnimate-preview-menu.mp4
 */
const PreviewMenu = forwardRef(function PreviewMenu({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initPreviewMenu === 'function') {
      instanceRef.current = window.initPreviewMenu(rootRef.current);
    }
    return () => {
      instanceRef.current?.destroy?.();
    };
  }, []);

  if (children) {
    return <div ref={rootRef} className={className}>{children}</div>;
  }

  return (
    <div
      ref={rootRef}
      className={className}
      dangerouslySetInnerHTML={{ __html: `<div class="pm_page" data-anm-preview-menu>
  <header class="pm_bar">
    <div class="pm_nav_left"><a href="#">Objects</a><a href="#">Rides</a></div>
    <span class="pm_brand">Merid</span>
    <div class="pm_nav_right"><a href="#">Clubs</a><a href="#">Journal</a><button class="pm_trigger" data-anm-pm-toggle>Menu</button></div>
  </header>

  <main class="pm_hero">
    <svg class="pm_wheel" viewBox="0 0 260 260" aria-hidden="true">
      <circle cx="130" cy="130" r="108" fill="none" stroke="#121212" stroke-width="18"/>
      <circle cx="130" cy="130" r="98" fill="none" stroke="#333" stroke-width="2"/>
      <circle cx="130" cy="130" r="22" fill="#121212"/>
      <g stroke="#121212" stroke-width="1" opacity="0.65">
        <line x1="130" y1="22" x2="130" y2="238"/><line x1="22" y1="130" x2="238" y2="130"/>
        <line x1="54" y1="54" x2="206" y2="206"/><line x1="206" y1="54" x2="54" y2="206"/>
        <line x1="88" y1="30" x2="172" y2="230"/><line x1="172" y1="30" x2="88" y2="230"/>
        <line x1="30" y1="88" x2="230" y2="172"/><line x1="30" y1="172" x2="230" y2="88"/>
      </g>
    </svg>
    <div class="pm_hero_foot">
      <h1>Made for<br><span>the long climb</span></h1>
      <p>Every wheel is <strong>laced by hand</strong> and trued twice before it leaves the bench.</p>
    </div>
  </main>

  <div class="pm_backdrop" data-anm-pm-backdrop></div>
  <aside class="pm_drawer" data-anm-pm-drawer>
    <div class="pm_drawer_brand">Merid</div>
    <nav class="pm_drawer_links">
      <button class="pm_dlink is-active" data-set="0">Objects</button>
      <button class="pm_dlink" data-set="1">Rides</button>
      <button class="pm_dlink" data-set="2">Clubs</button>
      <button class="pm_dlink" data-set="3">Journal</button>
    </nav>
    <div class="pm_sublinks"><a href="#">Care &amp; repair</a><a href="#">Shipping</a><a href="#">Contact</a></div>
    <div class="pm_strip" data-anm-pm-strip>
      <img data-demo-art="0" data-demo-style="product" alt="Preview 1">
      <img data-demo-art="3" data-demo-style="product" alt="Preview 2">
      <img data-demo-art="6" data-demo-style="product" alt="Preview 3">
    </div>
  </aside>
</div>` }}
    />
  );
});

export default PreviewMenu;
