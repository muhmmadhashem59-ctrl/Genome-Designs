'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './glass-effect-background.css';

/**
 * GlassEffectBackground
 * Scrollable editorial page with a fixed frosted glass pill navbar and floating glass product preview card that dynamically refract underlying imagery and typography.
 * Decoded from: references/osmo/osmo-glass-effect-background-1440x900.mp4
 */
const GlassEffectBackground = forwardRef(function GlassEffectBackground({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initGlassEffectBackground === 'function') {
      instanceRef.current = window.initGlassEffectBackground(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<div class="geb_page" data-anm-glass-bg>
  <header class="geb_nav">
    <a href="#">Home</a><a href="#">Product</a><a href="#">Pricing</a>
    <a href="#" class="geb_cart">Cart (0)</a>
  </header>
  <section class="geb_hero">
    <img data-demo-art="3" data-demo-style="architecture" data-demo-w="1440" data-demo-h="900" alt="Hero">
    <h1>Glass Effect</h1>
  </section>
  <section class="geb_text_sec">
    <p>Smart glass, also known as switchable glass, dynamic glass, and smart-tinting glass, is a type of glass that can change its optical properties, becoming opaque or tinted in response to electrical or thermal signals.</p>
    <img class="geb_thumb" data-demo-art="5" data-demo-style="architecture" alt="Detail">
  </section>
  <section class="geb_feature">
    <img class="geb_feat_bg" data-demo-art="10" data-demo-style="portrait" data-demo-w="1440" data-demo-h="900" alt="Portrait">
    <div class="geb_glass_card">
      <img data-demo-art="6" data-demo-style="product" alt="Fabric Tote">
      <span>Fabric Tote</span>
    </div>
  </section>
</div>` }}
    />
  );
});

export default GlassEffectBackground;
