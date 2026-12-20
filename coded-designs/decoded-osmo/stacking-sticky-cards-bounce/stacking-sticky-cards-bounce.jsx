'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './stacking-sticky-cards-bounce.css';

/**
 * StackingStickyCardsBounce
 * Warm sand three-card vertical stack that fans, tilts, and bounce-stacks on scroll with springy rotation and scale.
 * Decoded from: references/osmo/osmo-stacking-sticky-cards-bounce-1440x900.mp4
 */
const StackingStickyCardsBounce = forwardRef(function StackingStickyCardsBounce({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initStackingStickyCardsBounce === 'function') {
      instanceRef.current = window.initStackingStickyCardsBounce(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="ssc_section" data-anm-bounce-stack>
  <div class="ssc_sticky">
    <article class="ssc_card" style="background:#ffffff;color:#141414">
      <div class="ssc_num">1.</div>
      <h2>Marketing</h2>
      <ul><li>Ads Creation</li><li>SEO Setup</li><li>Email Marketing</li><li>Funnel Strategy</li><li>Analytics</li></ul>
    </article>
    <article class="ssc_card" style="background:#9a9c7d;color:#141414">
      <div class="ssc_num">2.</div>
      <h2>Branding &amp;<br>Identity</h2>
      <ul><li>Brand Strategy</li><li>Logo Design</li><li>Visual Identity</li></ul>
    </article>
    <article class="ssc_card" style="background:#141414;color:#ffffff">
      <div class="ssc_num">3.</div>
      <h2>UX Strategy</h2>
      <ul><li>UX Audits</li><li>Wireframes &amp; Prototypes</li><li>User Testing</li></ul>
    </article>
  </div>
</section>` }}
    />
  );
});

export default StackingStickyCardsBounce;
