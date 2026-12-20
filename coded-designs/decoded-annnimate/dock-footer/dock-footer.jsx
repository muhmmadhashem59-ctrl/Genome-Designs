'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './dock-footer.css';

/**
 * DockFooter
 * Full-viewport atmospheric dark footer with a bottom floating pill dock that morphs smoothly into a rounded navigation card with staggered links.
 * Decoded from: references/annnimate/annnimate-dock-footer.mp4
 */
const DockFooter = forwardRef(function DockFooter({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initDockFooter === 'function') {
      instanceRef.current = window.initDockFooter(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<footer class="df_footer" data-anm-dock-footer>
  <img class="df_bg" data-demo-art="2" data-demo-style="landscape" data-demo-w="1280" data-demo-h="800" alt="Backdrop">
  <div class="df_top">
    <div class="df_brand_col">
      <span class="df_eyebrow">Merid</span>
      <h2>Made to be<br>ridden out.</h2>
      <p>Small workshop in Vienna. Laced, trued and boxed by hand.</p>
    </div>
    <div class="df_links_grid">
      <div><h4>Shop</h4><a href="#">Wheels</a><a href="#">Rackets</a><a href="#">Flasks</a><a href="#">Archive</a></div>
      <div><h4>Workshop</h4><a href="#">About</a><a href="#">Journal</a><a href="#">Stockists</a><a href="#">Contact</a></div>
      <div><h4>Follow</h4><a href="#">Instagram</a><a href="#">YouTube</a><a href="#">X</a></div>
    </div>
  </div>

  <div class="df_dock_wrap">
    <div class="df_dock" data-anm-df-dock>
      <div class="df_pill_row" data-anm-df-pill>
        <button class="df_menu_btn" data-anm-df-toggle>Menu</button>
        <span class="df_grid_icon">⊞</span>
        <button class="df_up_btn" aria-label="Back to top">↑</button>
      </div>
      <div class="df_expanded" data-anm-df-expanded>
        <div class="df_exp_head"><span>Menu</span><button class="df_close" data-anm-df-close>×</button></div>
        <nav class="df_exp_nav">
          <a href="#">Collection</a>
          <a href="#">Journal</a>
          <a href="#">About</a>
          <a href="#">Stockists</a>
          <a href="#">Contact</a>
        </nav>
        <div class="df_exp_foot"><span>Back to top</span><span>↑</span></div>
      </div>
    </div>
  </div>

  <div class="df_bottom"><span>© 2026 Merid</span><div><a href="#">Privacy</a><a href="#">Terms</a></div></div>
</footer>` }}
    />
  );
});

export default DockFooter;
