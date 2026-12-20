'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './spatial-cards-slider-gsap.css';

/**
 * SpatialCardsSliderGsap
 * Warm brown 3D spatial card slider with tilted outer cards, Prev/Next pill controls, and active dot pagination.
 * Decoded from: references/osmo/osmo-spatial-cards-slider-gsap-1440x900.mp4
 */
const SpatialCardsSliderGsap = forwardRef(function SpatialCardsSliderGsap({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initSpatialCardsSliderGsap === 'function') {
      instanceRef.current = window.initSpatialCardsSliderGsap(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="scs_section" data-anm-spatial-slider>
  <div class="scs_viewport">
    <div class="scs_stage" data-anm-scs-stage>
      <article class="scs_card"><img data-demo-art="2" data-demo-style="landscape" alt="Grass"><span>GRASS</span></article>
      <article class="scs_card"><img data-demo-art="1" data-demo-style="portrait" alt="Steps"><span>STEPS</span></article>
      <article class="scs_card"><img data-demo-art="10" data-demo-style="portrait" alt="Skin"><span>SKIN</span></article>
      <article class="scs_card"><img data-demo-art="4" data-demo-style="portrait" alt="Cap"><span>CAP</span></article>
      <article class="scs_card"><img data-demo-art="5" data-demo-style="product" alt="Wood"><span>WOOD</span></article>
    </div>
  </div>
  <div class="scs_controls">
    <button class="scs_btn" data-anm-scs-prev>Prev</button>
    <div class="scs_dots" data-anm-scs-dots></div>
    <button class="scs_btn is-light" data-anm-scs-next>Next</button>
  </div>
</section>` }}
    />
  );
});

export default SpatialCardsSliderGsap;
