'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './scaling-media-on-scroll-sticky.css';

/**
 * ScalingMediaOnScrollSticky
 * Sticky centered headline while scattered media tiles emerge from distant blur/scale, pass sharply through mid-plane, and fly past the viewer on scroll.
 * Decoded from: references/osmo/osmo-scaling-media-on-scroll-sticky-1440x900.mp4
 */
const ScalingMediaOnScrollSticky = forwardRef(function ScalingMediaOnScrollSticky({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initScalingMediaOnScrollSticky === 'function') {
      instanceRef.current = window.initScalingMediaOnScrollSticky(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="sms_section" data-anm-scaling-media>
  <div class="sms_sticky">
    <h1 class="sms_title">Scaling<br>Media on<br>Scroll</h1>
    <div class="sms_field" data-anm-sms-field></div>
  </div>
</section>` }}
    />
  );
});

export default ScalingMediaOnScrollSticky;
