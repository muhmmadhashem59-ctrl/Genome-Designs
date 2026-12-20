import React, { useEffect, useRef } from 'react';
import './obelisk-studio-hero.css';

export default function ObeliskStudioHero() {
  const rootRef = useRef(null);
  useEffect(() => {
    // Initialize with GSAP + ScrollTrigger loaded globally or via npm
  }, []);
  return (
    <div ref={rootRef} className="anm-scout-root" />
  );
}
