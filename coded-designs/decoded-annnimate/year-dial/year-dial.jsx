'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './year-dial.css';

/**
 * YearDial
 * Dark rotary vertical season watch dial with radial ticks, month labels, glowing active circular badges, and synced bottom caption.
 * Decoded from: references/annnimate/annnimate-year-dial.mp4
 */
const YearDial = forwardRef(function YearDial({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initYearDial === 'function') {
      instanceRef.current = window.initYearDial(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="yd_section" data-anm-year-dial>
  <h1 class="yd_title">Season 26</h1>
  <div class="yd_dial" data-anm-yd-dial></div>
  <p class="yd_caption" data-anm-yd-caption>Canyon Gravel, two hundred kilometres on the red ridge.</p>
</section>` }}
    />
  );
});

export default YearDial;
