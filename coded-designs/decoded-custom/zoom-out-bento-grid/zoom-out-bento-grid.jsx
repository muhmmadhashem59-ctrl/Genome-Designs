'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './zoom-out-bento-grid.css';

/**
 * ZoomOutBentoGrid
 * Full-bleed architectural hero image that zooms out on scroll into the center tile of a 3x3 photo mosaic while display copy reveals character by character.
 * Decoded from: references/custom/cb9b482b9fce25137ecdf8e9348a049c158ea2725c31c6da09fa7eb5b4c609fa.mp4
 */
const ZoomOutBentoGrid = forwardRef(function ZoomOutBentoGrid({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initZoomOutBentoGrid === 'function') {
      instanceRef.current = window.initZoomOutBentoGrid(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="zbg_spacer">Scroll down</div>
<section class="zbg_section" data-anm-zoom-bento>
  <div class="zbg_sticky">
    <div class="zbg_grid" data-anm-zbg-grid>
      <div class="zbg_tile"><img data-demo-art="2" data-demo-style="architecture" alt="Tile 1"></div>
      <div class="zbg_tile"><img data-demo-art="5" data-demo-style="landscape" alt="Tile 2"></div>
      <div class="zbg_tile"><img data-demo-art="4" data-demo-style="landscape" alt="Tile 3"></div>
      <div class="zbg_tile"><img data-demo-art="1" data-demo-style="architecture" alt="Tile 4"></div>
      <div class="zbg_tile zbg_center">
        <img data-demo-art="3" data-demo-style="architecture" data-demo-w="1280" data-demo-h="800" alt="Hero Villa">
        <h2 class="zbg_title" data-anm-zbg-title>Somewhere to<br>slow down.</h2>
      </div>
      <div class="zbg_tile"><img data-demo-art="7" data-demo-style="landscape" alt="Tile 6"></div>
      <div class="zbg_tile"><img data-demo-art="10" data-demo-style="architecture" alt="Tile 7"></div>
      <div class="zbg_tile"><img data-demo-art="11" data-demo-style="landscape" alt="Tile 8"></div>
      <div class="zbg_tile"><img data-demo-art="9" data-demo-style="landscape" alt="Tile 9"></div>
    </div>
  </div>
</section>
<div class="zbg_spacer">Next section</div>` }}
    />
  );
});

export default ZoomOutBentoGrid;
