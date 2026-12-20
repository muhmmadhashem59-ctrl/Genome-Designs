'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './folder-tabs.css';

/**
 * FolderTabs
 * Four-tab stacked manila folder interface with distinct green palette themes, animated tab elevation, staggered copy reveal, and geometric art cards.
 * Decoded from: references/osmo/osmo-folder-tabs-1440x900.mp4
 */
const FolderTabs = forwardRef(function FolderTabs({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initFolderTabs === 'function') {
      instanceRef.current = window.initFolderTabs(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="ft_section" data-anm-folder-tabs>
  <div class="ft_folder" data-anm-ft-folder>
    <div class="ft_tabs">
      <button class="ft_tab is-active" data-idx="0" style="--bg:#1c4723;--fg:#eef7ee">01 &nbsp;Identity</button>
      <button class="ft_tab" data-idx="1" style="--bg:#306b34;--fg:#eef7ee">02 &nbsp;Motion</button>
      <button class="ft_tab" data-idx="2" style="--bg:#64de37;--fg:#112612">03 &nbsp;Web</button>
      <button class="ft_tab" data-idx="3" style="--bg:#d9f5cf;--fg:#112612">04 &nbsp;Print</button>
    </div>
    <div class="ft_body" data-anm-ft-body style="background:#1c4723;color:#eef7ee">
      <div class="ft_copy">
        <small data-anm-ft-kicker>Brand identity</small>
        <h2 data-anm-ft-title>Marks that hold<br>up at any size</h2>
        <p data-anm-ft-desc>Logos, type and colour built as one system, so the brand reads the same on a favicon as it does on a billboard.</p>
        <a href="#" class="ft_btn" data-anm-ft-btn>See identity work</a>
      </div>
      <div class="ft_art" data-anm-ft-art>
        <div class="ft_pill ft_p1"></div>
        <div class="ft_pill ft_p2"></div>
        <div class="ft_pill ft_p3"></div>
      </div>
    </div>
  </div>
</section>` }}
    />
  );
});

export default FolderTabs;
