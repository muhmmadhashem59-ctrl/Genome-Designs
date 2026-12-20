'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './timeline-steps.css';

/**
 * TimelineSteps
 * Sticky square photo frame with 45-degree diagonal clip-path wipes synced to scrolling milestones, expanding full-bleed on the final step.
 * Decoded from: references/annnimate/annnimate-timeline-steps.mp4
 */
const TimelineSteps = forwardRef(function TimelineSteps({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initTimelineSteps === 'function') {
      instanceRef.current = window.initTimelineSteps(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="tls_section" data-anm-timeline-steps>
  <header class="tls_head"><h1>From order to the trailhead<br><span>in seven days.</span></h1></header>
  <div class="tls_grid">
    <div class="tls_media_col">
      <div class="tls_frame" data-anm-tls-frame>
        <div class="tls_layer" data-anm-tls-layer><img data-demo-art="3" data-demo-style="product" alt="Step 1"></div>
        <div class="tls_layer" data-anm-tls-layer><img data-demo-art="2" data-demo-style="landscape" alt="Step 2"></div>
        <div class="tls_layer" data-anm-tls-layer><img data-demo-art="1" data-demo-style="portrait" alt="Step 3"></div>
        <div class="tls_layer" data-anm-tls-layer><img data-demo-art="4" data-demo-style="landscape" alt="Step 4"></div>
        <div class="tls_final_caption" data-anm-tls-final><h2>Day 7, at the trailhead.<br><span>The ride starts tomorrow.</span></h2></div>
      </div>
    </div>
    <div class="tls_steps_col">
      <article class="tls_step"><small>01 · Day 0</small><h3>Built to your fit</h3><p>Your bike is built to your exact measurements in our workshop the day you order.</p></article>
      <article class="tls_step"><small>02 · Day 2</small><h3>On the road</h3><p>Packed in its own crate and driven directly through the mountain passes.</p></article>
      <article class="tls_step"><small>03 · Day 5</small><h3>Fitted by your guide</h3><p>Your guide rides the first loop with you and sets the geometry for the climb.</p></article>
      <article class="tls_step"><small>04 · Day 6 to 7</small><h3>Set up at camp</h3><p>The tent is pitched and the bike is tuned before you land.</p></article>
    </div>
  </div>
</section>` }}
    />
  );
});

export default TimelineSteps;
