'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './image-sequence-on-scroll.css';

/**
 * ImageSequenceOnScroll
 * Sticky full-bleed canvas scrubbing smoothly through a high-frame-count mountain mist flyover sequence synced to scroll with floating narrative captions.
 * Decoded from: references/osmo/osmo-image-sequence-on-scroll-1440x900.mp4
 */
const ImageSequenceOnScroll = forwardRef(function ImageSequenceOnScroll({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initImageSequenceOnScroll === 'function') {
      instanceRef.current = window.initImageSequenceOnScroll(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="iss_section" data-anm-image-seq>
  <div class="iss_sticky">
    <canvas class="iss_canvas" data-anm-iss-canvas></canvas>
    <div class="iss_captions" data-anm-iss-caps>
      <h2>Image Sequence<br>(on Scroll)</h2>
      <h2>Your scrolling<br>controls the<br>background</h2>
      <h2>We're simply<br>switching images</h2>
      <h2>The more frames,<br>the smoother this<br>will look.</h2>
    </div>
  </div>
</section>
<section class="iss_end"><h2>And that's the end<br>of the sequence!</h2></section>` }}
    />
  );
});

export default ImageSequenceOnScroll;
