import React, { useEffect, useRef } from 'react';
import './folio-room-library.css';

export default function FolioRoomLibrary() {
  const rootRef = useRef(null);
  useEffect(() => {
    // Initialize with GSAP + ScrollTrigger loaded globally or via npm
  }, []);
  return (
    <div ref={rootRef} className="anm-scout-root" />
  );
}
