'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

import './3d-cards-tornado.css';

/**
 * Comp3dCardsTornado
 * Dark 3D helical tornado of overlapping rounded photo cards rotating continuously with perspective depth and drag/wheel control.
 * Decoded from: references/osmo/osmo-3d-cards-tornado-1440x900.mp4
 */
const Comp3dCardsTornado = forwardRef(function Comp3dCardsTornado({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initComp3dCardsTornado === 'function') {
      instanceRef.current = window.initComp3dCardsTornado(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="t3d_stage" data-anm-cards-tornado>
  <div class="t3d_helix" data-anm-t3d-helix></div>
</section>` }}
    />
  );
});

export default Comp3dCardsTornado;
