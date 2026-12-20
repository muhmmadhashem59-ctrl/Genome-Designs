'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './horizon-gradient.css';

/**
 * HorizonGradient
 * Full-bleed glowing curved planetary horizon arc that sweeps and inverts smoothly between warm daylight sections and deep midnight sky on scroll.
 * Decoded from: references/annnimate/annnimate-horizon-gradient.mp4
 */
const HorizonGradient = forwardRef(function HorizonGradient({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initHorizonGradient === 'function') {
      instanceRef.current = window.initHorizonGradient(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="hg_section" data-anm-horizon>
  <div class="hg_sticky">
    <canvas class="hg_canvas" data-anm-hg-canvas></canvas>
    <div class="hg_copy hg_c1" data-anm-hg-c1>
      <h2>Back in town<br><span>before sunrise</span></h2>
      <p>Transfers, tents and a hot breakfast are <strong>all arranged</strong>.</p>
      <a href="#" class="hg_btn">Reserve a seat</a>
    </div>
    <div class="hg_copy hg_c2" data-anm-hg-c2>
      <h2>The last light<br><span>over the salt flats</span></h2>
    </div>
    <div class="hg_copy hg_c3" data-anm-hg-c3>
      <h2>Past the horizon<br><span>the sky goes deep</span></h2>
      <p>One night camped on the flats with no light for forty miles.</p>
    </div>
  </div>
</section>` }}
    />
  );
});

export default HorizonGradient;
