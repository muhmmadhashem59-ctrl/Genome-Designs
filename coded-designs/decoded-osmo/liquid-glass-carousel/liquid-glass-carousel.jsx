'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './liquid-glass-carousel.css';

/**
 * LiquidGlassCarousel
 * Warm sand horizontal carousel with concave fisheye edge curvature and subtle chromatic edge refraction, paired with title header and pill counter.
 * Decoded from: references/osmo/osmo-liquid-glass-carousel-1440x900.mp4
 */
const LiquidGlassCarousel = forwardRef(function LiquidGlassCarousel({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initLiquidGlassCarousel === 'function') {
      instanceRef.current = window.initLiquidGlassCarousel(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="lgc_section" data-anm-liquid-carousel>
  <header class="lgc_head">
    <strong data-anm-lgc-title>Long Road</strong>
    <span data-anm-lgc-sub>Horizon Line Journal</span>
  </header>
  <canvas class="lgc_canvas" data-anm-lgc-canvas></canvas>
  <div class="lgc_pill" data-anm-lgc-count>04/07</div>
</section>` }}
    />
  );
});

export default LiquidGlassCarousel;
