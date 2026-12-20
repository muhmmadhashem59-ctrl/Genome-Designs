import React, { useEffect, useRef } from 'react';
import './axis-game-controller.css';

export default function AxisGameController() {
  const rootRef = useRef(null);
  useEffect(() => {
    // Initialize with GSAP + ScrollTrigger loaded globally or via npm
  }, []);
  return (
    <div ref={rootRef} className="anm-scout-root" />
  );
}
