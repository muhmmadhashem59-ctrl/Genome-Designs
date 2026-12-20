'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import './floating-mega-navbar.css';

/**
 * FloatingMegaNavbar
 * Full-width hero navigation with hover-activated mega dropdowns (live image switcher, dual cards, list) that collapses into a floating pill on scroll.
 * Decoded from: references/custom/522184d8579fc4a04179d6dee011d39fe9956e3f9929202cfe33afb615122190.mp4
 */
const FloatingMegaNavbar = forwardRef(function FloatingMegaNavbar({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initFloatingMegaNavbar === 'function') {
      instanceRef.current = window.initFloatingMegaNavbar(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="fmn_page" data-anm-mega-nav>
  <header class="fmn_header" data-anm-nav-bar>
    <div class="fmn_bar_inner">
      <a href="#" class="fmn_logo" aria-label="Brand"><span class="fmn_dot"></span></a>
      <nav class="fmn_nav">
        <button class="fmn_link" data-menu="explore">Explore <span class="fmn_chev">⌄</span></button>
        <button class="fmn_link" data-menu="experiences">Experiences <span class="fmn_chev">⌄</span></button>
        <button class="fmn_link" data-menu="destinations">Destinations <span class="fmn_chev">⌄</span></button>
        <a href="#" class="fmn_link">About</a>
      </nav>
      <a href="#" class="fmn_cta">Contact</a>
    </div>

    <div class="fmn_dropdown" data-anm-dropdown>
      <div class="fmn_panel" data-panel="explore">
        <div class="fmn_explore_list">
          <div class="fmn_explore_item is-active" data-art="0"><strong>Canyons</strong><span>Layered sandstone corridors carved by time.</span></div>
          <div class="fmn_explore_item" data-art="2"><strong>Forests</strong><span>Ancient canopies and quiet alpine trails.</span></div>
          <div class="fmn_explore_item" data-art="1"><strong>Mountains</strong><span>High passes and granite ridgelines.</span></div>
          <div class="fmn_explore_item" data-art="4"><strong>Coastlines</strong><span>Wind-swept cliffs and open horizons.</span></div>
        </div>
        <div class="fmn_explore_preview">
          <img data-anm-preview-img data-demo-art="0" data-demo-style="landscape" data-demo-w="640" data-demo-h="420" alt="Preview">
        </div>
      </div>

      <div class="fmn_panel fmn_panel_cards" data-panel="experiences">
        <div class="fmn_exp_card">
          <img data-demo-art="5" data-demo-style="landscape" data-demo-w="480" data-demo-h="540" alt="Guided Tours">
          <div class="fmn_exp_copy"><strong>Guided Tours</strong><span>Curated overland routes led by local experts.</span></div>
        </div>
        <div class="fmn_exp_card">
          <img data-demo-art="8" data-demo-style="landscape" data-demo-w="480" data-demo-h="540" alt="Private Expeditions">
          <div class="fmn_exp_copy"><strong>Private Expeditions</strong><span>Bespoke itineraries shaped around your pace.</span></div>
        </div>
      </div>

      <div class="fmn_panel fmn_panel_list" data-panel="destinations">
        <a href="#">North America</a>
        <a href="#">South America</a>
        <a href="#">Africa</a>
        <a href="#">Asia Pacific</a>
      </div>
    </div>
  </header>

  <section class="fmn_hero">
    <img class="fmn_hero_bg" data-demo-art="0" data-demo-style="landscape" data-demo-w="1280" data-demo-h="800" alt="Canyon Hero">
    <span class="fmn_scroll_hint">( scroll down )</span>
  </section>
  <section class="fmn_next">
    <p>Keep scrolling to see the bar fold into a floating dark glass pill.</p>
  </section>
</div>` }}
    />
  );
});

export default FloatingMegaNavbar;
