'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './text-on-path.css';

/**
 * TextOnPath
 * Full-bleed wavy SVG path where serif typography reveals character-by-character and glides smoothly along the curve on scroll.
 * Decoded from: references/annnimate/annnimate-text-on-path.mp4
 */
const TextOnPath = forwardRef(function TextOnPath({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initTextOnPath === 'function') {
      instanceRef.current = window.initTextOnPath(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="top_section" data-anm-text-on-path>
  <div class="top_sticky">
    <svg class="top_svg" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMid meet">
      <defs>
        <path id="anm-wave-curve" d="M -60,460 C 160,180 320,180 510,295 C 680,395 820,45 1040,120 C 1170,165 1240,340 1340,420"/>
      </defs>
      <text class="top_text">
        <textPath href="#anm-wave-curve" startOffset="0%" data-anm-tp-el>
          The fastest line is never straight; every bend earns its place, and the col only proves the road.
        </textPath>
      </text>
    </svg>
  </div>
</section>` }}
    />
  );
});

export default TextOnPath;
