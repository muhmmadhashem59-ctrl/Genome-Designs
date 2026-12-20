'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './orb-process.css';

/**
 * OrbProcess
 * Five-step orbital process showcase with a live swirling organic marble orb, rotating ring nodes, drawing SVG progress arc, and rolling step index.
 * Decoded from: references/annnimate/annnimate-orb-process.mp4
 */
const OrbProcess = forwardRef(function OrbProcess({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initOrbProcess === 'function') {
      instanceRef.current = window.initOrbProcess(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="op_section" data-anm-orb-process>
  <div class="op_left">
    <div class="op_top">
      <h1>How a wheel<br>gets made.</h1>
      <p>From the first fitting to a boxed wheel in about three weeks, with the rider in every decision.</p>
    </div>
    <div class="op_step_box">
      <div class="op_counter"><span data-anm-op-num>01</span><small>/ 05</small></div>
      <h3 data-anm-op-title>Fitting</h3>
      <p data-anm-op-desc>We measure your frame, your reach and the roads you ride. A tape, a notebook and an hour of questions.</p>
    </div>
  </div>
  <div class="op_right">
    <div class="op_dial">
      <svg class="op_ring" viewBox="0 0 440 440">
        <circle cx="220" cy="220" r="196" fill="none" stroke="rgba(24,24,22,0.12)" stroke-width="1"/>
        <circle data-anm-op-arc cx="220" cy="220" r="196" fill="none" stroke="#181816" stroke-width="1.2" stroke-dasharray="1231.5" stroke-dashoffset="1231.5" transform="rotate(-90 220 220)"/>
      </svg>
      <canvas class="op_orb" data-anm-op-orb width="300" height="300"></canvas>
      <div class="op_nodes" data-anm-op-nodes>
        <button class="op_node is-active" data-step="0"><b>01</b><span>Fitting</span></button>
        <button class="op_node" data-step="1"><b>02</b><span>Pattern</span></button>
        <button class="op_node" data-step="2"><b>03</b><span>Lacing</span></button>
        <button class="op_node" data-step="3"><b>04</b><span>Truing</span></button>
        <button class="op_node" data-step="4"><b>05</b><span>Delivery</span></button>
      </div>
    </div>
  </div>
</section>` }}
    />
  );
});

export default OrbProcess;
