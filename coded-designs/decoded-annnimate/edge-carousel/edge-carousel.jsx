'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './edge-carousel.css';

/**
 * EdgeCarousel
 * Horizontal infinite carousel of circular product tiles that stretch horizontally with chromatic blue/red refraction near the viewport edges.
 * Decoded from: references/annnimate/annnimate-edge-carousel.mp4
 */
const EdgeCarousel = forwardRef(function EdgeCarousel({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initEdgeCarousel === 'function') {
      instanceRef.current = window.initEdgeCarousel(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="ec_section" data-anm-edge-carousel>
  <header class="ec_head">
    <span>New season</span>
    <h1>Made for<br><span>every court</span></h1>
  </header>
  <div class="ec_stage">
    <canvas class="ec_canvas" data-anm-ec-canvas></canvas>
  </div>
  <p class="ec_foot">Nine pieces for the winter season, each one tested on court before it ships.</p>
</section>` }}
    />
  );
});

export default EdgeCarousel;
