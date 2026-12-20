import React, { useEffect, useRef } from 'react';
import './distill-ai-comparison.css';

export default function DistillAiComparison() {
  const rootRef = useRef(null);
  useEffect(() => {
    // Initialize with GSAP + ScrollTrigger loaded globally or via npm
  }, []);
  return (
    <div ref={rootRef} className="anm-scout-root" />
  );
}
