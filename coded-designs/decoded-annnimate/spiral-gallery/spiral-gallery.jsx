'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './spiral-gallery.css';

/**
 * SpiralGallery
 * Dark full-viewport 3D vertical DNA helix spiral of photo cards rotating smoothly in perspective with drag and wheel inertia.
 * Decoded from: references/annnimate/annnimate-spiral-gallery.mp4
 */
const SpiralGallery = forwardRef(function SpiralGallery({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initSpiralGallery === 'function') {
      instanceRef.current = window.initSpiralGallery(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="spg_section" data-anm-spiral-gallery>
  <div class="spg_stage" data-anm-spg-stage></div>
  <span class="spg_hint">Drag or scroll to explore</span>
</section>` }}
    />
  );
});

export default SpiralGallery;
