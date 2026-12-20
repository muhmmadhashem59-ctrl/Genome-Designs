'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './arched-portrait-slider.css';

/**
 * ArchedPortraitSlider
 * Scroll-driven portrait cards sweeping along a wide circular arc, rotating upright at center with white border and name label.
 * Decoded from: references/custom/5bf6077c24e841ad916c5d995eb6dbeb49c3beebdaeb9dc09ebbe55c9a7bed20.mp4
 */
const ArchedPortraitSlider = forwardRef(function ArchedPortraitSlider({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initArchedPortraitSlider === 'function') {
      instanceRef.current = window.initArchedPortraitSlider(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="aps_intro"><h2>The team. <span>Designers, architects, makers.</span></h2></div>
<section class="aps_section" data-anm-arched-slider>
  <div class="aps_stage">
    <div class="aps_card" data-anm-arch-card><div class="aps_frame"><img data-demo-art="1" data-demo-style="portrait" data-demo-w="520" data-demo-h="680" alt="Romy Sorel"></div><span class="aps_name">Romy Sorel</span></div>
    <div class="aps_card" data-anm-arch-card><div class="aps_frame"><img data-demo-art="5" data-demo-style="portrait" data-demo-w="520" data-demo-h="680" alt="Milan Vey"></div><span class="aps_name">Milan Vey</span></div>
    <div class="aps_card" data-anm-arch-card><div class="aps_frame"><img data-demo-art="10" data-demo-style="portrait" data-demo-w="520" data-demo-h="680" alt="Elina Rowe"></div><span class="aps_name">Elina Rowe</span></div>
    <div class="aps_card" data-anm-arch-card><div class="aps_frame"><img data-demo-art="4" data-demo-style="portrait" data-demo-w="520" data-demo-h="680" alt="Ivo Calder"></div><span class="aps_name">Ivo Calder</span></div>
    <div class="aps_card" data-anm-arch-card><div class="aps_frame"><img data-demo-art="2" data-demo-style="portrait" data-demo-w="520" data-demo-h="680" alt="Nadia Lin"></div><span class="aps_name">Nadia Lin</span></div>
  </div>
</section>
<div class="aps_outro">Next section</div>` }}
    />
  );
});

export default ArchedPortraitSlider;
