'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import './liquid-glass-navbar.css';

/**
 * LiquidGlassNavbar
 * Draggable frosted liquid-glass pill navigation bar with SVG optical displacement filter, interactive account menu, and live backdrop switcher.
 * Decoded from: references/custom/deab03d45f51b35732976f6804779b672b84f3e56d7df8d2ac4823736816a383.mp4
 */
const LiquidGlassNavbar = forwardRef(function LiquidGlassNavbar({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initLiquidGlassNavbar === 'function') {
      instanceRef.current = window.initLiquidGlassNavbar(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<svg width="0" height="0" style="position:absolute">
  <defs>
    <filter id="lgn-refract" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves="2" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
</svg>
<div class="lgn_stage" data-anm-liquid-nav>
  <img class="lgn_bg" data-anm-lgn-bg data-demo-art="4" data-demo-style="landscape" data-demo-w="1440" data-demo-h="900" alt="Backdrop">

  <div class="lgn_bar" data-anm-lgn-bar>
    <div class="lgn_brand">▲ Northfold</div>
    <nav class="lgn_links">
      <button class="lgn_tab is-active">Journeys</button>
      <button class="lgn_tab">About</button>
      <button class="lgn_tab">Field notes</button>
      <button class="lgn_tab">Contact</button>
    </nav>
    <div class="lgn_actions">
      <button class="lgn_cta">Plan a trip</button>
      <button class="lgn_user" data-anm-lgn-user aria-label="Account">👤</button>
    </div>

    <div class="lgn_popover" data-anm-lgn-pop>
      <a href="#">Account</a>
      <a href="#">Preferences</a>
      <a href="#">Northfold Plus</a>
      <hr>
      <a href="#">Shortcuts</a>
      <a href="#">Help &amp; support</a>
      <a href="#">Sign out</a>
    </div>
  </div>

  <div class="lgn_switcher">
    <button data-bg="4" class="is-active">Coast</button>
    <button data-bg="0">Canyon</button>
    <button data-bg="1">Alpine</button>
  </div>
</div>` }}
    />
  );
});

export default LiquidGlassNavbar;
