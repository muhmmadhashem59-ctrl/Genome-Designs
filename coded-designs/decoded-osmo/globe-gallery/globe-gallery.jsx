'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './globe-gallery.css';

/**
 * GlobeGallery
 * Dark 3D dense spherical photo globe arranged in latitude/longitude rings with smooth auto-rotation and interactive drag-to-orbit.
 * Decoded from: references/osmo/osmo-globe-gallery-1440x900.mp4
 */
const GlobeGallery = forwardRef(function GlobeGallery({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initGlobeGallery === 'function') {
      instanceRef.current = window.initGlobeGallery(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="gg_section" data-anm-globe-gallery>
  <div class="gg_sphere" data-anm-gg-sphere></div>
</section>` }}
    />
  );
});

export default GlobeGallery;
