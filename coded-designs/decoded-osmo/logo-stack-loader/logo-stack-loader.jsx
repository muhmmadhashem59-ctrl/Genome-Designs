'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './logo-stack-loader.css';

/**
 * LogoStackLoader
 * Dark preloader with staggered 3D-echoing brand logo layers, bottom progress bar, and crisp upward curtain reveal onto a light canvas with a centered asterisk.
 * Decoded from: references/osmo/osmo-logo-stack-loader-1440x900.mp4
 */
const LogoStackLoader = forwardRef(function LogoStackLoader({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initLogoStackLoader === 'function') {
      instanceRef.current = window.initLogoStackLoader(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="lsl_page" data-anm-logo-loader>
  <main class="lsl_content">
    <div class="lsl_asterisk" aria-hidden="true">✳</div>
    <button class="lsl_replay" data-anm-lsl-replay>Replay loader</button>
  </main>
  <div class="lsl_overlay" data-anm-lsl-overlay>
    <div class="lsl_stack" data-anm-lsl-stack>
      <span class="lsl_layer">STUDIO</span>
      <span class="lsl_layer">STUDIO</span>
      <span class="lsl_layer">STUDIO</span>
      <span class="lsl_layer">STUDIO</span>
      <span class="lsl_layer">STUDIO</span>
      <span class="lsl_layer is-front">STUDIO</span>
    </div>
    <div class="lsl_track"><div class="lsl_bar" data-anm-lsl-bar></div></div>
  </div>
</div>` }}
    />
  );
});

export default LogoStackLoader;
