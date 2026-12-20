import React, { useEffect, useRef } from 'react';
import './hadal-deep-sea-compute.css';

export default function HadalDeepSeaCompute() {
  const rootRef = useRef(null);
  useEffect(() => {
    // Initialize with GSAP + ScrollTrigger loaded globally or via npm
  }, []);
  return (
    <div ref={rootRef} className="anm-scout-root" />
  );
}
