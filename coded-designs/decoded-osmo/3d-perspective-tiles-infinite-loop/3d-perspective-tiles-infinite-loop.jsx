'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './3d-perspective-tiles-infinite-loop.css';

/**
 * Comp3dPerspectiveTilesInfiniteLoop
 * Dark horizontal 3D perspective carousel with bold centered keywords (ROCK, RELAX, GROW), depth-angled flanking cards, and infinite looping.
 * Decoded from: references/osmo/osmo-3d-perspective-tiles-infinite-loop-1440x900.mp4
 */
const Comp3dPerspectiveTilesInfiniteLoop = forwardRef(function Comp3dPerspectiveTilesInfiniteLoop({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initComp3dPerspectiveTilesInfiniteLoop === 'function') {
      instanceRef.current = window.initComp3dPerspectiveTilesInfiniteLoop(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="ptl_section" data-anm-perspective-tiles>
  <div class="ptl_stage" data-anm-ptl-stage>
    <article class="ptl_card"><img data-demo-art="0" data-demo-style="landscape" alt="Rock"><span>ROCK</span></article>
    <article class="ptl_card"><img data-demo-art="3" data-demo-style="architecture" alt="Relax"><span>RELAX</span></article>
    <article class="ptl_card"><img data-demo-art="7" data-demo-style="landscape" alt="Grow"><span>GROW</span></article>
    <article class="ptl_card"><img data-demo-art="4" data-demo-style="landscape" alt="Drift"><span>DRIFT</span></article>
    <article class="ptl_card"><img data-demo-art="8" data-demo-style="portrait" alt="Glow"><span>GLOW</span></article>
  </div>
</section>` }}
    />
  );
});

export default Comp3dPerspectiveTilesInfiniteLoop;
