'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './infinite-dome-grid.css';

/**
 * InfiniteDomeGrid
 * Curved 3D fish-eye dome of infinitely pannable dark portfolio tiles that expand into a split-view detail modal on click.
 * Decoded from: references/osmo/osmo-infinite-dome-grid-1440x900.mp4
 */
const InfiniteDomeGrid = forwardRef(function InfiniteDomeGrid({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initInfiniteDomeGrid === 'function') {
      instanceRef.current = window.initInfiniteDomeGrid(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="idg_section" data-anm-dome-grid>
  <div class="idg_viewport" data-anm-idg-vp></div>
  <div class="idg_modal" data-anm-idg-modal>
    <div class="idg_card">
      <img data-anm-idg-img alt="Project">
      <div class="idg_info">
        <h2 data-anm-idg-title>Tropic</h2>
        <p data-anm-idg-desc>An editorial story for a travel journal, framed through the canopy of the places it visits.</p>
        <button class="idg_close" data-anm-idg-close>Close</button>
      </div>
    </div>
  </div>
</section>` }}
    />
  );
});

export default InfiniteDomeGrid;
