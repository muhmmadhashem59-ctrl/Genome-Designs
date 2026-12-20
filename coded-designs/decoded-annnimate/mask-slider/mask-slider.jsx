'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './mask-slider.css';

/**
 * MaskSlider
 * Dark three-up photo slider where each card's rounded-rectangle mask dynamically bows into a barrel/pincushion curve proportional to slide velocity.
 * Decoded from: references/annnimate/annnimate-mask-slider.mp4
 */
const MaskSlider = forwardRef(function MaskSlider({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initMaskSlider === 'function') {
      instanceRef.current = window.initMaskSlider(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<svg width="0" height="0" style="position:absolute">
  <defs>
    <clipPath id="ms-clip" clipPathUnits="objectBoundingBox">
      <path id="ms-clip-path" d="M 0.04,0.03 Q 0.5,0.03 0.96,0.03 Q 0.98,0.5 0.96,0.97 Q 0.5,0.97 0.04,0.97 Q 0.02,0.5 0.04,0.03 Z"/>
    </clipPath>
  </defs>
</svg>
<section class="ms_section" data-anm-mask-slider>
  <div class="ms_viewport">
    <div class="ms_track" data-anm-ms-track>
      <div class="ms_slide" data-title="High camp"><img data-demo-art="8" data-demo-style="portrait" alt="High camp"></div>
      <div class="ms_slide" data-title="Alpine ridge"><img data-demo-art="1" data-demo-style="landscape" alt="Alpine ridge"></div>
      <div class="ms_slide" data-title="Ridge walk"><img data-demo-art="9" data-demo-style="portrait" alt="Ridge walk"></div>
      <div class="ms_slide" data-title="Open water"><img data-demo-art="4" data-demo-style="landscape" alt="Open water"></div>
      <div class="ms_slide" data-title="Valley pass"><img data-demo-art="2" data-demo-style="landscape" alt="Valley pass"></div>
      <div class="ms_slide" data-title="Dusk canyon"><img data-demo-art="0" data-demo-style="landscape" alt="Dusk canyon"></div>
    </div>
  </div>
  <footer class="ms_bar">
    <span class="ms_label" data-anm-ms-label>Ridge walk</span>
    <div class="ms_arrows">
      <button class="ms_btn" data-anm-ms-prev aria-label="Previous">←</button>
      <button class="ms_btn is-solid" data-anm-ms-next aria-label="Next">→</button>
    </div>
    <span class="ms_count" data-anm-ms-count>03 / 06</span>
  </footer>
</section>` }}
    />
  );
});

export default MaskSlider;
