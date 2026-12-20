import React, { useEffect, useRef } from 'react';
import './emberline-analytics-hero.css';

export default function EmberlineAnalyticsHero() {
  const rootRef = useRef(null);
  useEffect(() => {
    // Initialize with GSAP + ScrollTrigger loaded globally or via npm
  }, []);
  return (
    <div ref={rootRef} className="anm-scout-root" />
  );
}
