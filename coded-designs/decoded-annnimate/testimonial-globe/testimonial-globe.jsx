'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './testimonial-globe.css';

/**
 * TestimonialGlobe
 * Editorial testimonial section with a 3D rotating Fibonacci sphere of photo tiles and three floating frosted quote cards.
 * Decoded from: references/annnimate/annnimate-testimonial-globe.mp4
 */
const TestimonialGlobe = forwardRef(function TestimonialGlobe({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initTestimonialGlobe === 'function') {
      instanceRef.current = window.initTestimonialGlobe(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="tg_section" data-anm-testimonial-globe>
  <h1 class="tg_title">What athletes say after a<br>season in it</h1>
  <div class="tg_globe" data-anm-tg-globe></div>
  <article class="tg_quote tg_q1">
    <p>“The shell disappeared on me at kilometre thirty. That is the whole point.”</p>
    <footer><span class="tg_av"></span><div><strong>Mara Ellison</strong><small>Captain, North Loop Run Club</small></div></footer>
  </article>
  <article class="tg_quote tg_q2">
    <p>“We put the whole club in new kit for a wet season. Nobody asked for their old gear back.”</p>
    <footer><span class="tg_av"></span><div><strong>Amara Diallo</strong><small>City Pace Collective, Berlin</small></div></footer>
  </article>
  <article class="tg_quote tg_q3">
    <p>“Race-day gear that still makes sense on a Tuesday. That balance is rarer than it should be.”</p>
    <footer><span class="tg_av"></span><div><strong>Leila Mori</strong><small>Triathlon Coach</small></div></footer>
  </article>
</section>` }}
    />
  );
});

export default TestimonialGlobe;
