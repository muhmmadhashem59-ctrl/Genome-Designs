'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './curved-wipe-page-transition.css';

/**
 * CurvedWipePageTransition
 * Full-screen dark curved SVG curtain wipe with centered brand mark transitioning seamlessly between Page A and Page B.
 * Decoded from: references/osmo/osmo-curved-wipe-page-transition-1440x900.mp4
 */
const CurvedWipePageTransition = forwardRef(function CurvedWipePageTransition({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initCurvedWipePageTransition === 'function') {
      instanceRef.current = window.initCurvedWipePageTransition(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="cwt_app" data-anm-curved-wipe>
  <nav class="cwt_nav">
    <button class="cwt_tab is-active" data-target="a">Page A</button>
    <strong>STUDIO</strong>
    <button class="cwt_tab" data-target="b">Page B</button>
  </nav>
  <section class="cwt_page is-active" data-page="a">
    <img class="cwt_bg" data-demo-art="6" data-demo-style="product" data-demo-w="1440" data-demo-h="900" alt="Page A">
    <h1>Curved Wipe<br>Transition</h1>
  </section>
  <section class="cwt_page" data-page="b">
    <h1 class="cwt_dark_h1">And here is<br>page two!</h1>
  </section>

  <div class="cwt_curtain" data-anm-cwt-curtain>
    <svg class="cwt_curve cwt_curve_top" viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,120 Q720,0 1440,120 Z" fill="#181818"/></svg>
    <div class="cwt_curtain_body"><span class="cwt_logo" data-anm-cwt-logo>STUDIO</span></div>
    <svg class="cwt_curve cwt_curve_bot" viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,0 Q720,120 1440,0 Z" fill="#181818"/></svg>
  </div>
</div>` }}
    />
  );
});

export default CurvedWipePageTransition;
