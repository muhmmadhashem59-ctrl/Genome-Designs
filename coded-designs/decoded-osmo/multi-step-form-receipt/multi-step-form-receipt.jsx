'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './multi-step-form-receipt.css';

/**
 * MultiStepFormReceipt
 * Interactive 6-step agency inquiry form with pill selections, keyboard shortcuts, smooth step crossfades, and a live-updating serrated paper receipt with barcode.
 * Decoded from: references/osmo/osmo-multi-step-form-receipt-1440x900.mp4
 */
const MultiStepFormReceipt = forwardRef(function MultiStepFormReceipt({ className = '', children }, ref) {
  const rootRef = useRef(null);
  const instanceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    destroy: () => instanceRef.current?.destroy?.(),
    refresh: () => instanceRef.current?.refresh?.(),
  }), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    if (typeof window.initMultiStepFormReceipt === 'function') {
      instanceRef.current = window.initMultiStepFormReceipt(rootRef.current);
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
      dangerouslySetInnerHTML={{ __html: `<section class="mfr_section" data-anm-form-receipt>
  <div class="mfr_left">
    <div class="mfr_step is-active" data-step="0">
      <h2>Hi there. What should we call you?</h2>
      <div class="mfr_input_pill"><input type="text" data-field="name" value="Ilja" placeholder="Your name"><button class="mfr_go" data-next>→</button></div>
    </div>
    <div class="mfr_step" data-step="1">
      <h2>Nice to meet you, <span data-echo-name>Ilja</span>.<br>What are we building?</h2>
      <div class="mfr_chips" data-single="project">
        <button class="mfr_chip is-selected" data-val="Website"><b>A</b> Website</button>
        <button class="mfr_chip" data-val="Brand identity"><b>B</b> Brand identity</button>
        <button class="mfr_chip" data-val="Campaign"><b>C</b> Campaign</button>
        <button class="mfr_chip" data-val="Something else"><b>D</b> Something else</button>
      </div>
      <div class="mfr_nav"><button class="mfr_next" data-next>Next</button><button class="mfr_back" data-prev>Back</button></div>
    </div>
    <div class="mfr_step" data-step="2">
      <h2>Which parts should<br>we take care of?</h2>
      <p class="mfr_sub">Pick as many as you like.</p>
      <div class="mfr_chips" data-multi="services">
        <button class="mfr_chip is-selected" data-val="Strategy"><b>A</b> Strategy</button>
        <button class="mfr_chip is-selected" data-val="Design"><b>B</b> Design</button>
        <button class="mfr_chip" data-val="Development"><b>C</b> Development</button>
        <button class="mfr_chip" data-val="Motion"><b>D</b> Motion</button>
      </div>
      <div class="mfr_nav"><button class="mfr_next" data-next>Next</button><button class="mfr_back" data-prev>Back</button></div>
    </div>
    <div class="mfr_step" data-step="3">
      <h2>Roughly what budget<br>do you have in mind?</h2>
      <div class="mfr_chips" data-single="budget">
        <button class="mfr_chip" data-val="Under €10k"><b>A</b> Under €10k</button>
        <button class="mfr_chip" data-val="€10k to €25k"><b>B</b> €10k to €25k</button>
        <button class="mfr_chip is-selected" data-val="€25k to €50k"><b>C</b> €25k to €50k</button>
        <button class="mfr_chip" data-val="€50k or more"><b>D</b> €50k or more</button>
      </div>
      <div class="mfr_nav"><button class="mfr_next" data-next>Next</button><button class="mfr_back" data-prev>Back</button></div>
    </div>
    <div class="mfr_step" data-step="4">
      <h2>Where can we reach you?</h2>
      <div class="mfr_input_pill"><input type="email" data-field="email" value="ilja@studio.co" placeholder="Type your email"><button class="mfr_go" data-next>→</button></div>
      <div class="mfr_nav"><button class="mfr_back" data-prev>Back</button></div>
    </div>
    <div class="mfr_step" data-step="5">
      <h2>That's everything, <span data-echo-name>Ilja</span>. Check your receipt and send it over.</h2>
      <div class="mfr_nav"><button class="mfr_next" data-submit>Send enquiry</button><button class="mfr_back" data-prev>Back</button></div>
    </div>
  </div>

  <aside class="mfr_receipt">
    <div class="mfr_r_head"><span>YOUR ANSWERS</span><span data-anm-mfr-step>STEP 01/06</span></div>
    <div class="mfr_r_row"><span>NAME</span><strong data-out="name">Ilja</strong></div>
    <div class="mfr_r_row"><span>PROJECT</span><strong data-out="project">Website</strong></div>
    <div class="mfr_r_row"><span>SERVICES</span><strong data-out="services">Strategy, Design</strong></div>
    <div class="mfr_r_row"><span>BUDGET</span><strong data-out="budget">€25k to €50k</strong></div>
    <div class="mfr_r_row"><span>EMAIL</span><strong data-out="email">ilja@studio.co</strong></div>
    <div class="mfr_barcode" aria-hidden="true"></div>
    <div class="mfr_r_foot">©2026 STUDIO SUPPLY</div>
  </aside>
</section>` }}
    />
  );
});

export default MultiStepFormReceipt;
