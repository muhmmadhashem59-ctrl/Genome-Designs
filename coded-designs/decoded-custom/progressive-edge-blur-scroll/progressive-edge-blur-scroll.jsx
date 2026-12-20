'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './progressive-edge-blur-scroll.css';

/**
 * ProgressiveEdgeBlurScroll
 * Editorial reading layout with multi-layered progressive backdrop blur and mask feathering at both top and bottom viewport edges.
 * Decoded from: references/custom/preview.mp4
 */
const ProgressiveEdgeBlurScroll = forwardRef(function ProgressiveEdgeBlurScroll({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initProgressiveEdgeBlurScroll === 'function') {
      instanceRef.current = window.initProgressiveEdgeBlurScroll(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="peb_wrap" data-anm-edge-blur>
  <div class="peb_blur peb_top" aria-hidden="true">
    <div style="--b:1px;--s:0%;--e:25%"></div>
    <div style="--b:3px;--s:15%;--e:50%"></div>
    <div style="--b:6px;--s:35%;--e:75%"></div>
    <div style="--b:12px;--s:60%;--e:100%"></div>
  </div>
  <article class="peb_article">
    <p>Design systems feel calmest when the viewport edges soften rather than hard-clip scrolling prose and photography. By stacking stepped backdrop-filter planes with overlapping linear alpha masks, content dissolves naturally into the margin.</p>
    <figure class="peb_media"><img data-demo-art="4" data-demo-style="architecture" data-demo-w="900" data-demo-h="600" alt="Architecture"></figure>
    <p>Unlike a single flat blur strip, progressive feathering prevents a visible seam across high-contrast imagery and crisp sans-serif text. Each layer contributes a slightly stronger Gaussian radius closer to the screen boundary.</p>
    <div class="peb_swatch"></div>
    <p>Scroll continuously up or down to watch both the top and bottom optical feathers blend paragraphs, color blocks, and photographs into pure white air.</p>
    <figure class="peb_media"><img data-demo-art="2" data-demo-style="landscape" data-demo-w="900" data-demo-h="600" alt="Landscape"></figure>
    <p>The entire effect runs on GPU-composited backdrop filters with zero scroll-listener jank and full reduced-motion compatibility.</p>
  </article>
  <div class="peb_blur peb_bottom" aria-hidden="true">
    <div style="--b:1px;--s:0%;--e:25%"></div>
    <div style="--b:3px;--s:15%;--e:50%"></div>
    <div style="--b:6px;--s:35%;--e:75%"></div>
    <div style="--b:12px;--s:60%;--e:100%"></div>
  </div>
</div>` }}
    />
  );
});

export default ProgressiveEdgeBlurScroll;
