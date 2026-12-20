'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './pixelated-scroll-transition.css';

/**
 * PixelatedScrollTransition
 * Scroll-scrubbed pixelated block mosaic curtain that covers and reveals full-bleed sections with randomized tile thresholds.
 * Decoded from: references/osmo/osmo-pixelated-scroll-transition-1440x900.mp4
 */
const PixelatedScrollTransition = forwardRef(function PixelatedScrollTransition({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initPixelatedScrollTransition === 'function') {
      instanceRef.current = window.initPixelatedScrollTransition(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="pst_section" data-anm-pixel-scroll>
  <div class="pst_sticky">
    <div class="pst_under">
      <img data-demo-art="9" data-demo-style="portrait" data-demo-w="1440" data-demo-h="900" alt="Portrait">
      <h2>Pixelated<br>Scroll<br>Transition</h2>
    </div>
    <div class="pst_grid" data-anm-pst-grid></div>
    <div class="pst_over" data-anm-pst-over>
      <h2>Also works as<br>reveal instead of<br>cover effect</h2>
    </div>
  </div>
</section>` }}
    />
  );
});

export default PixelatedScrollTransition;
