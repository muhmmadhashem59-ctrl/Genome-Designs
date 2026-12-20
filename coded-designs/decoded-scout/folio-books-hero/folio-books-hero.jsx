import React, { useEffect, useRef } from 'react';
import './folio-books-hero.css';

export default function FolioBooksHero() {
  const rootRef = useRef(null);
  useEffect(() => {
    // Initialize with GSAP + ScrollTrigger loaded globally or via npm
  }, []);
  return (
    <div ref={rootRef} className="anm-scout-root" />
  );
}
