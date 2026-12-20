'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './radial-gallery.css';

/**
 * RadialGallery
 * Centered editorial hero surrounded by a swirling two-wing starburst radial cloud of rounded photo cards driven by wheel/scroll inertia.
 * Decoded from: references/annnimate/annnimate-radial-gallery.mp4
 */
const RadialGallery = forwardRef(function RadialGallery({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initRadialGallery === 'function') {
      instanceRef.current = window.initRadialGallery(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="rg_section" data-anm-radial-gallery>
  <div class="rg_center">
    <h1>Ride with<br><span>a local guide</span></h1>
    <p>Six riders, one guide and <strong>the bikes already set up</strong> at camp.</p>
    <a href="#" class="rg_btn">See the routes</a>
  </div>
  <div class="rg_field" data-anm-rg-field></div>
</section>` }}
    />
  );
});

export default RadialGallery;
