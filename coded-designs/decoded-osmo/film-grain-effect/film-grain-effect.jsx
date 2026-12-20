'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './film-grain-effect.css';

/**
 * FilmGrainEffect
 * Full-bleed 24fps animated procedural film grain overlay composited over a warm atmospheric gradient with bold display typography.
 * Decoded from: references/osmo/osmo-film-grain-effect-1440x900.mp4
 */
const FilmGrainEffect = forwardRef(function FilmGrainEffect({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initFilmGrainEffect === 'function') {
      instanceRef.current = window.initFilmGrainEffect(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="fge_section" data-anm-film-grain>
  <div class="fge_bg"></div>
  <canvas class="fge_grain" data-anm-fge-canvas></canvas>
  <h1 class="fge_title">FILM GRAIN</h1>
</section>` }}
    />
  );
});

export default FilmGrainEffect;
