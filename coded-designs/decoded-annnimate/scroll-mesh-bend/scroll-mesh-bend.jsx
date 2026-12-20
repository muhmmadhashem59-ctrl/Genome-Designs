'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './scroll-mesh-bend.css';

/**
 * ScrollMeshBend
 * Scattered editorial product gallery rendered via WebGL/Canvas where every image mesh bends vertically in proportion to scroll velocity.
 * Decoded from: references/annnimate/annnimate-scroll-mesh-bend.mp4
 */
const ScrollMeshBend = forwardRef(function ScrollMeshBend({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initScrollMeshBend === 'function') {
      instanceRef.current = window.initScrollMeshBend(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="smb_page" data-anm-mesh-bend>
  <canvas class="smb_canvas" data-anm-smb-canvas></canvas>
  <div class="smb_spacer"></div>
</div>` }}
    />
  );
});

export default ScrollMeshBend;
