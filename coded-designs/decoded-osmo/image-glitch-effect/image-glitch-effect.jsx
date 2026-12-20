'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './image-glitch-effect.css';

/**
 * ImageGlitchEffect
 * Interactive pointer-triggered RGB horizontal slice and block glitch displacement canvas over a warm silhouetted portrait.
 * Decoded from: references/osmo/osmo-image-glitch-effect-1440x900.mp4
 */
const ImageGlitchEffect = forwardRef(function ImageGlitchEffect({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initImageGlitchEffect === 'function') {
      instanceRef.current = window.initImageGlitchEffect(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="ige_section" data-anm-image-glitch>
  <canvas class="ige_canvas" data-anm-ige-canvas></canvas>
  <h1 class="ige_title">IMAGE GLITCH<br>EFFECT</h1>
</section>` }}
    />
  );
});

export default ImageGlitchEffect;
