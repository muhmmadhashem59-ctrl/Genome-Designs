'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './photo-stack-gallery.css';

/**
 * PhotoStackGallery
 * Centered stacked photo deck that expands on click into a vertical thumbnail rail, editorial copy column, and active large showcase card.
 * Decoded from: references/annnimate/annnimate-photo-stack-gallery.mp4
 */
const PhotoStackGallery = forwardRef(function PhotoStackGallery({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initPhotoStackGallery === 'function') {
      instanceRef.current = window.initPhotoStackGallery(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="psg_section" data-anm-photo-stack>
  <header class="psg_topbar">
    <span data-anm-psg-count>01 / 06</span>
    <button class="psg_close" data-anm-psg-close aria-label="Close">×</button>
  </header>
  <div class="psg_copy">
    <h1>Objects</h1>
    <small>Studio, season 26</small>
    <p>Six objects from one afternoon in the workshop, <strong>shot in the same light</strong>.</p>
    <strong data-anm-psg-name>Vela Pro</strong>
  </div>
  <div class="psg_cards" data-anm-psg-cards></div>
</section>` }}
    />
  );
});

export default PhotoStackGallery;
