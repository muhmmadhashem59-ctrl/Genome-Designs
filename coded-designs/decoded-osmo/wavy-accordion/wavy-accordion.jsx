'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './wavy-accordion.css';

/**
 * WavyAccordion
 * Dark horizontal 5-panel image accordion where expanding a panel bows the dividing vertical edges into smooth concave/convex curves.
 * Decoded from: references/osmo/osmo-wavy-accordion-1440x900.mp4
 */
const WavyAccordion = forwardRef(function WavyAccordion({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initWavyAccordion === 'function') {
      instanceRef.current = window.initWavyAccordion(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="wa_section" data-anm-wavy-accordion>
  <canvas class="wa_canvas" data-anm-wa-canvas></canvas>
</section>` }}
    />
  );
});

export default WavyAccordion;
