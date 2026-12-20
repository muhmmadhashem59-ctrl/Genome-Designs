'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './orbit-gallery.css';

/**
 * OrbitGallery
 * Ten rounded-square product tiles orbiting smoothly around a centered editorial headline with pointer drag and wheel inertia.
 * Decoded from: references/annnimate/annnimate-orbit-gallery.mp4
 */
const OrbitGallery = forwardRef(function OrbitGallery({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initOrbitGallery === 'function') {
      instanceRef.current = window.initOrbitGallery(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="og_section" data-anm-orbit-gallery>
  <div class="og_center">
    <h1>Ten pieces,<br><span>one winter.</span></h1>
    <p>Everything in the winter range is used through <strong>a full season</strong> before it ships.</p>
  </div>
  <div class="og_ring" data-anm-og-ring></div>
</section>` }}
    />
  );
});

export default OrbitGallery;
