'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './sticky-steps-basic.css';

/**
 * StickyStepsBasic
 * Clean two-column scroll showcase pairing fading left feature steps with a sticky right oval-masked architectural photo crossfade.
 * Decoded from: references/osmo/osmo-sticky-steps-basic-1440x900.mp4
 */
const StickyStepsBasic = forwardRef(function StickyStepsBasic({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initStickyStepsBasic === 'function') {
      instanceRef.current = window.initStickyStepsBasic(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="ssb_section" data-anm-sticky-steps>
  <div class="ssb_left">
    <article class="ssb_step is-active" data-step="0"><small>FEATURE A</small><h2>Sticky Steps</h2><p>In CSS, position: sticky is a hybrid positioning method that combines the behaviors of relative and fixed positioning.</p></article>
    <article class="ssb_step" data-step="1"><small>FEATURE B</small><h2>Hybrid positioning</h2><p>Each section highlights cleanly as it enters the viewport center while the visual frame holds steady beside it.</p></article>
    <article class="ssb_step" data-step="2"><small>FEATURE C</small><h2>CSS Position</h2><p>Zero layout jumps and smooth crossfades keep editorial storytelling focused and effortless.</p></article>
    <article class="ssb_step" data-step="3"><small>FEATURE D</small><h2>The last step</h2><p>As the final milestone completes, the entire sticky stage scrolls naturally into the next section.</p></article>
  </div>
  <div class="ssb_right">
    <div class="ssb_oval">
      <img class="is-active" data-demo-art="3" data-demo-style="architecture" alt="Step 1">
      <img data-demo-art="5" data-demo-style="architecture" alt="Step 2">
      <img data-demo-art="2" data-demo-style="architecture" alt="Step 3">
      <img data-demo-art="1" data-demo-style="architecture" alt="Step 4">
    </div>
  </div>
</section>` }}
    />
  );
});

export default StickyStepsBasic;
