'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './concave-card-carousel.css';

/**
 * ConcaveCardCarousel
 * Five-card concave cylindrical 3D carousel with alternating photo and pastel cards, prev/next buttons, and smooth drag looping.
 * Decoded from: references/custom/979352e6ff9eaab040bd697739f2b7ebb750bfd609e417ba8db231153a47e96a.mp4
 */
const ConcaveCardCarousel = forwardRef(function ConcaveCardCarousel({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initConcaveCardCarousel === 'function') {
      instanceRef.current = window.initConcaveCardCarousel(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="ccc_section" data-anm-concave-carousel>
  <header class="ccc_header">
    <h2>Everything in one place</h2>
    <p>Stories, services and spaces, side by side.</p>
  </header>
  <div class="ccc_viewport">
    <div class="ccc_stage" data-anm-ccc-stage>
      <article class="ccc_card ccc_photo"><img data-demo-art="3" data-demo-style="architecture" alt="Story"><div class="ccc_overlay"><h3>Every project has a story</h3><p>Share the people and craft behind the work.</p></div></article>
      <article class="ccc_card" style="background:#173d2c;color:#e8f5ee"><div class="ccc_solid"><h3>Share what you stand for</h3><p>Turn core values into a clear visual narrative.</p></div></article>
      <article class="ccc_card ccc_photo"><img data-demo-art="2" data-demo-style="architecture" alt="Focus"><div class="ccc_overlay"><h3>Your work, in focus</h3><p>Give every detail the space it deserves.</p></div></article>
      <article class="ccc_card" style="background:#c5f0cf;color:#0e2618"><div class="ccc_solid"><h3>Services, made simple</h3><p>Help visitors find the right path in seconds.</p></div></article>
      <article class="ccc_card ccc_photo"><img data-demo-art="5" data-demo-style="architecture" alt="Places"><div class="ccc_overlay"><h3>Places worth discovering</h3><p>Curated spots worth lingering over.</p></div></article>
      <article class="ccc_card" style="background:#dfb0f7;color:#1d0d29"><div class="ccc_solid"><h3>A collection worth exploring</h3><p>Bring archives and launches together.</p></div></article>
    </div>
  </div>
  <div class="ccc_controls">
    <button class="ccc_btn" data-anm-ccc-prev aria-label="Previous">‹</button>
    <button class="ccc_btn" data-anm-ccc-next aria-label="Next">›</button>
  </div>
</section>` }}
    />
  );
});

export default ConcaveCardCarousel;
