'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './radial-cards-marquee-css.css';

/**
 * RadialCardsMarqueeCss
 * Infinite circular Ferris-wheel marquee of tilted dark showcase cards sweeping along the bottom arc beneath a bold headline.
 * Decoded from: references/osmo/osmo-radial-cards-marquee-css-1440x900.mp4
 */
const RadialCardsMarqueeCss = forwardRef(function RadialCardsMarqueeCss({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initRadialCardsMarqueeCss === 'function') {
      instanceRef.current = window.initRadialCardsMarqueeCss(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="rcm_section" data-anm-radial-marquee>
  <h1 class="rcm_title">Radial Marquee</h1>
  <div class="rcm_wheel" data-anm-rcm-wheel></div>
</section>` }}
    />
  );
});

export default RadialCardsMarqueeCss;
