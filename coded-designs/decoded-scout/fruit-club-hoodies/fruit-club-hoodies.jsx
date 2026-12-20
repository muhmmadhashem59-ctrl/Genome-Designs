import React, { useEffect, useRef } from 'react';
import './fruit-club-hoodies.css';

export default function FruitClubHoodies() {
  const rootRef = useRef(null);
  useEffect(() => {
    // Initialize with GSAP + ScrollTrigger loaded globally or via npm
  }, []);
  return (
    <div ref={rootRef} className="anm-scout-root" />
  );
}
