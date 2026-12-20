'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './semicircle-arc-gallery.css';

/**
 * SemicircleArcGallery
 * Square photo cards orbiting along a semi-circular arch above a centered serif headline as the user scrolls.
 * Decoded from: references/custom/d1e44547f6f2cc235bc4de7539ac6622f370c5e204c87cdeb038b929146b0f7d.mp4
 */
const SemicircleArcGallery = forwardRef(function SemicircleArcGallery({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initSemicircleArcGallery === 'function') {
      instanceRef.current = window.initSemicircleArcGallery(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="sag_spacer">Scroll down</div>
<section class="sag_section" data-anm-arc-gallery>
  <div class="sag_sticky">
    <div class="sag_wheel" data-anm-sag-wheel>
      <div class="sag_item"><img data-demo-art="0" data-demo-style="landscape" alt="View 1"></div>
      <div class="sag_item"><img data-demo-art="1" data-demo-style="landscape" alt="View 2"></div>
      <div class="sag_item"><img data-demo-art="2" data-demo-style="landscape" alt="View 3"></div>
      <div class="sag_item"><img data-demo-art="4" data-demo-style="landscape" alt="View 4"></div>
      <div class="sag_item"><img data-demo-art="5" data-demo-style="landscape" alt="View 5"></div>
      <div class="sag_item"><img data-demo-art="8" data-demo-style="landscape" alt="View 6"></div>
      <div class="sag_item"><img data-demo-art="9" data-demo-style="landscape" alt="View 7"></div>
      <div class="sag_item"><img data-demo-art="10" data-demo-style="landscape" alt="View 8"></div>
      <div class="sag_item"><img data-demo-art="11" data-demo-style="landscape" alt="View 9"></div>
    </div>
    <h2 class="sag_title">A different view.<br><span>With every scroll.</span></h2>
  </div>
</section>
<div class="sag_spacer">Next section</div>` }}
    />
  );
});

export default SemicircleArcGallery;
