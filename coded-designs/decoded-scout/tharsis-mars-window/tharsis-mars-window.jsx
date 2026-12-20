import React, { useEffect, useRef } from 'react';
import './tharsis-mars-window.css';

export default function TharsisMarsWindow() {
  const rootRef = useRef(null);
  useEffect(() => {
    // Initialize with GSAP + ScrollTrigger loaded globally or via npm
  }, []);
  return (
    <div ref={rootRef} className="anm-scout-root" />
  );
}
