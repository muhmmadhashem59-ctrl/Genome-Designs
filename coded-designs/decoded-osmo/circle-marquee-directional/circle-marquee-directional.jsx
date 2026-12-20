'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './circle-marquee-directional.css';

/**
 * CircleMarqueeDirectional
 * Minimal light ring of 12 square photo tiles staggered into view and orbiting smoothly with scroll-direction reversal.
 * Decoded from: references/osmo/osmo-circle-marquee-directional-1440x900.mp4
 */
const CircleMarqueeDirectional = forwardRef(function CircleMarqueeDirectional({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initCircleMarqueeDirectional === 'function') {
      instanceRef.current = window.initCircleMarqueeDirectional(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="cmd_section" data-anm-circle-marquee>
  <div class="cmd_ring" data-anm-cmd-ring></div>
</section>` }}
    />
  );
});

export default CircleMarqueeDirectional;
