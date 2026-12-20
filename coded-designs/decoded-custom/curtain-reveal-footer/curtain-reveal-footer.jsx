'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './curtain-reveal-footer.css';

/**
 * CurtainRevealFooter
 * Full-bleed dark CTA hero that transitions on scroll into a rising frosted-glass footer curtain with staggered link columns.
 * Decoded from: references/custom/c5f184ccd855ea24dbdd848c707ce98e25552322aea4cb077c2771e757d7cf42.mp4
 */
const CurtainRevealFooter = forwardRef(function CurtainRevealFooter({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initCurtainRevealFooter === 'function') {
      instanceRef.current = window.initCurtainRevealFooter(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="crf_lead">Scroll down</div>
<section class="crf_section" data-anm-curtain-footer>
  <div class="crf_sticky">
    <img class="crf_bg" data-demo-art="6" data-demo-style="landscape" data-demo-w="1280" data-demo-h="800" alt="Highway">
    <div class="crf_cta_wrap" data-anm-crf-cta>
      <h2>Tell us what<br>needs moving.</h2>
      <a href="#" class="crf_pill">Request a quote <span>↗</span></a>
    </div>
    <footer class="crf_drawer" data-anm-crf-drawer>
      <div class="crf_top">
        <p class="crf_tagline">Getting goods there,<br>safely and on time.</p>
        <div class="crf_meta"><span>Phone</span><strong>+351 21 000 0000</strong></div>
        <div class="crf_meta"><span>Office</span><strong>14 Harbour Row, Unit 3<br>Lisbon, Portugal</strong></div>
      </div>
      <div class="crf_cols">
        <div><h4>Company</h4><a href="#">About</a><a href="#">Services</a><a href="#">News</a><a href="#">Careers</a></div>
        <div><h4>Services</h4><a href="#">Freight</a><a href="#">Warehousing</a><a href="#">Distribution</a><a href="#">Fleet</a></div>
        <div><h4>Follow</h4><a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">YouTube</a></div>
      </div>
      <div class="crf_bottom"><span>●</span><div><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Cookies</a></div><a href="#">Back to top</a></div>
    </footer>
  </div>
</section>` }}
    />
  );
});

export default CurtainRevealFooter;
