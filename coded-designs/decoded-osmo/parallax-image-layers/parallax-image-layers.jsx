'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './parallax-image-layers.css';

/**
 * ParallaxImageLayers
 * Full-bleed multi-depth mountain hero where sky, snow peak, display headline, and foreground silhouette separate at distinct scroll speeds.
 * Decoded from: references/osmo/osmo-parallax-image-layers-1440x900.mp4
 */
const ParallaxImageLayers = forwardRef(function ParallaxImageLayers({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initParallaxImageLayers === 'function') {
      instanceRef.current = window.initParallaxImageLayers(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="pil_hero" data-anm-parallax-layers>
  <div class="pil_layer pil_sky" data-speed="0.15"></div>
  <div class="pil_layer pil_mountain" data-speed="0.35"></div>
  <h1 class="pil_layer pil_title" data-speed="0.65">Parallax</h1>
  <div class="pil_layer pil_fg" data-speed="1.0">
    <svg viewBox="0 0 1440 420" preserveAspectRatio="none" class="pil_ridge_svg">
      <path d="M0,170 Q380,120 720,140 T1440,160 L1440,420 L0,420 Z" fill="#080706"/>
      <ellipse cx="720" cy="76" rx="18" ry="20" fill="#181717"/>
      <path d="M694,96 Q720,88 746,96 L754,165 L686,165 Z" fill="#181717"/>
    </svg>
  </div>
</section>
<section class="pil_next"><span>✳</span></section>` }}
    />
  );
});

export default ParallaxImageLayers;
