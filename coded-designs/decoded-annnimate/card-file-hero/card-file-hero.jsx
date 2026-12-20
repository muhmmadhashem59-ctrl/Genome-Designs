'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './card-file-hero.css';

/**
 * CardFileHero
 * Diagonal fanned stack of club pass cards where sweeping or hovering lifts the active card cleanly upward out of the deck.
 * Decoded from: references/annnimate/annnimate-card-file-hero.mp4
 */
const CardFileHero = forwardRef(function CardFileHero({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initCardFileHero === 'function') {
      instanceRef.current = window.initCardFileHero(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="cfh_section" data-anm-card-file>
  <header class="cfh_nav">
    <span>Atelier</span>
    <nav><a href="#">Passes</a><a href="#">Clubs</a><a href="#">Journal</a><a href="#">Stores</a></nav>
    <span>Bag (0)</span>
  </header>
  <div class="cfh_hero_copy">
    <h1>Season passes<br><span>for every club</span></h1>
    <p>One card for each club we ride, run and swim with, <strong>from €90</strong> a season.</p>
  </div>
  <div class="cfh_deck" data-anm-cfh-deck></div>
</section>` }}
    />
  );
});

export default CardFileHero;
