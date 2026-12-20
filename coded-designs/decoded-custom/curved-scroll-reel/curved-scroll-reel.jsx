'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import './curved-scroll-reel.css';

/**
 * CurvedScrollReel
 * Sticky list index on the left synced with a 3D cylindrical curved vertical photo reel on the right.
 * Decoded from: references/custom/2939e6ca806d459674b5ee0fb5f58131822c6b0ddc46fd8bde987eaf5ca5262b.mp4
 */
const CurvedScrollReel = forwardRef(function CurvedScrollReel({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initCurvedScrollReel === 'function') {
      instanceRef.current = window.initCurvedScrollReel(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="csr_spacer">Scroll down</div>
<section class="csr_section" data-anm-curved-reel>
  <div class="csr_pin">
    <div class="csr_left">
      <h2 class="csr_heading">Selected works. <span>Seven spaces, one craft.</span></h2>
      <ul class="csr_list" data-anm-reel-list>
        <li class="csr_item is-active" data-index="0"><span class="csr_arrow">→</span><span>Terrace Pavilion</span></li>
        <li class="csr_item" data-index="1"><span class="csr_arrow">→</span><span>Courtyard Residence</span></li>
        <li class="csr_item" data-index="2"><span class="csr_arrow">→</span><span>Villa Solstice</span></li>
        <li class="csr_item" data-index="3"><span class="csr_arrow">→</span><span>Timber Rotunda</span></li>
        <li class="csr_item" data-index="4"><span class="csr_arrow">→</span><span>Canopy Retreat</span></li>
        <li class="csr_item" data-index="5"><span class="csr_arrow">→</span><span>Ridge House</span></li>
        <li class="csr_item" data-index="6"><span class="csr_arrow">→</span><span>Meadow Overlook</span></li>
      </ul>
    </div>
    <div class="csr_right">
      <div class="csr_drum" data-anm-reel-drum>
        <div class="csr_card" data-anm-reel-card><img data-demo-art="3" data-demo-style="architecture" data-demo-w="720" data-demo-h="460" alt="Terrace Pavilion"></div>
        <div class="csr_card" data-anm-reel-card><img data-demo-art="5" data-demo-style="architecture" data-demo-w="720" data-demo-h="460" alt="Courtyard Residence"></div>
        <div class="csr_card" data-anm-reel-card><img data-demo-art="1" data-demo-style="architecture" data-demo-w="720" data-demo-h="460" alt="Villa Solstice"></div>
        <div class="csr_card" data-anm-reel-card><img data-demo-art="10" data-demo-style="architecture" data-demo-w="720" data-demo-h="460" alt="Timber Rotunda"></div>
        <div class="csr_card" data-anm-reel-card><img data-demo-art="2" data-demo-style="architecture" data-demo-w="720" data-demo-h="460" alt="Canopy Retreat"></div>
        <div class="csr_card" data-anm-reel-card><img data-demo-art="9" data-demo-style="architecture" data-demo-w="720" data-demo-h="460" alt="Ridge House"></div>
        <div class="csr_card" data-anm-reel-card><img data-demo-art="11" data-demo-style="architecture" data-demo-w="720" data-demo-h="460" alt="Meadow Overlook"></div>
      </div>
    </div>
  </div>
</section>
<div class="csr_spacer">Next section</div>` }}
    />
  );
});

export default CurvedScrollReel;
