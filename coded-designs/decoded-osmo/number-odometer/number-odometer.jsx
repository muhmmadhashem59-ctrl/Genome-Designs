'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './number-odometer.css';

/**
 * NumberOdometer
 * Dark centered rolling vertical digit-strip odometer animating smoothly between €0 and €248.750 with staggered per-column momentum.
 * Decoded from: references/osmo/osmo-number-odometer-1440x900.mp4
 */
const NumberOdometer = forwardRef(function NumberOdometer({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initNumberOdometer === 'function') {
      instanceRef.current = window.initNumberOdometer(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="no_section" data-anm-odometer data-target="248.750">
  <span class="no_kicker">REVENUE GENERATED</span>
  <div class="no_value" data-anm-no-val></div>
  <span class="no_sub">and growing every day.</span>
  <button class="no_toggle" data-anm-no-toggle>Roll counter</button>
</section>` }}
    />
  );
});

export default NumberOdometer;
