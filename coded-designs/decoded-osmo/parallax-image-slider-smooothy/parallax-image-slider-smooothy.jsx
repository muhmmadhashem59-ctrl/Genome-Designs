'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './parallax-image-slider-smooothy.css';

/**
 * ParallaxImageSliderSmooothy
 * Smooth infinite horizontal drag/wheel slider with inner image counter-parallax as each frame glides across the viewport.
 * Decoded from: references/osmo/osmo-parallax-image-slider-smooothy-1440x900.mp4
 */
const ParallaxImageSliderSmooothy = forwardRef(function ParallaxImageSliderSmooothy({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initParallaxImageSliderSmooothy === 'function') {
      instanceRef.current = window.initParallaxImageSliderSmooothy(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="pis_section" data-anm-parallax-slider>
  <div class="pis_track" data-anm-pis-track>
    <div class="pis_slide"><img data-demo-art="6" data-demo-style="product" alt="Slide 1"></div>
    <div class="pis_slide"><img data-demo-art="9" data-demo-style="landscape" alt="Slide 2"></div>
    <div class="pis_slide"><img data-demo-art="0" data-demo-style="portrait" alt="Slide 3"></div>
    <div class="pis_slide"><img data-demo-art="1" data-demo-style="product" alt="Slide 4"></div>
    <div class="pis_slide"><img data-demo-art="8" data-demo-style="portrait" alt="Slide 5"></div>
    <div class="pis_slide"><img data-demo-art="4" data-demo-style="architecture" alt="Slide 6"></div>
  </div>
</section>` }}
    />
  );
});

export default ParallaxImageSliderSmooothy;
