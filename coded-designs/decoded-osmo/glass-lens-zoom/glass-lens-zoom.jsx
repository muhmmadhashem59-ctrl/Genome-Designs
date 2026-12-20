'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './glass-lens-zoom.css';

/**
 * GlassLensZoom
 * Interactive circular optical magnifying lens that tracks the pointer across a framed landscape with spherical edge distortion and zoom.
 * Decoded from: references/osmo/osmo-glass-lens-zoom-1440x900.mp4
 */
const GlassLensZoom = forwardRef(function GlassLensZoom({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initGlassLensZoom === 'function') {
      instanceRef.current = window.initGlassLensZoom(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="glz_section" data-anm-glass-lens>
  <div class="glz_frame" data-anm-glz-frame>
    <canvas class="glz_canvas" data-anm-glz-canvas></canvas>
  </div>
</section>` }}
    />
  );
});

export default GlassLensZoom;
