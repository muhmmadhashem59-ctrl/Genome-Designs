'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './testimonial-stream.css';

/**
 * TestimonialStream
 * Centered pinned editorial serif headline with alternating photo and tinted quote cards rising smoothly across z-layers on scroll.
 * Decoded from: references/custom/8d5d5a768e67ea6289aa7faf43780c89d285f478b1376f62553edeaa6d7eec94.mp4
 */
const TestimonialStream = forwardRef(function TestimonialStream({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initTestimonialStream === 'function') {
      instanceRef.current = window.initTestimonialStream(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="ts_section" data-anm-testimonial-stream>
  <div class="ts_pin">
    <h1 class="ts_headline">Our work,<br>their words</h1>
    <div class="ts_track" data-anm-ts-track>
      <figure class="ts_card ts_photo ts_left"><img data-demo-art="2" data-demo-style="landscape" data-demo-w="520" data-demo-h="680" alt="Landscape"></figure>
      <article class="ts_card ts_quote ts_right" style="background:#46422c;color:#ebe6d2">
        <p>“One look at the canyon spread and we knew we had our cover.”</p>
        <footer><strong>Maya Chen</strong><span>Editorial Director</span></footer>
      </article>
      <figure class="ts_card ts_photo ts_left"><img data-demo-art="7" data-demo-style="landscape" data-demo-w="520" data-demo-h="680" alt="Meadow"></figure>
      <article class="ts_card ts_quote ts_right" style="background:#cce09c;color:#172011">
        <p>“That texture wrapped seamlessly around our entire packaging line.”</p>
        <footer><strong>Sam Rivera</strong><span>Packaging Lead</span></footer>
      </article>
      <figure class="ts_card ts_photo ts_left"><img data-demo-art="4" data-demo-style="landscape" data-demo-w="520" data-demo-h="680" alt="Coast"></figure>
      <article class="ts_card ts_quote ts_right" style="background:#d9c8b4;color:#211a13">
        <p>“Every frame carried the exact quiet calm we wanted for the launch.”</p>
        <footer><strong>Elena Brooks</strong><span>Brand Partner</span></footer>
      </article>
    </div>
  </div>
</section>` }}
    />
  );
});

export default TestimonialStream;
