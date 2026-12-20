'use client';

import { forwardRef, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import './stat-pill.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);
  CustomEase.create('annnimate', 'M0,0 C0.3,0.9 0.1,1 1,1');
  CustomEase.create('annnimateInOut', 'M0,0 C0.7,0 0.16,1 1,1');
}

const EASE = 'annnimateInOut';
// a change that lands while the last one is still moving carries on with a
// fast-start ease and no follow delay, so a fast scroll never stutters
const CHAIN_EASE = 'annnimate';
const TEXT_TRAVEL = 112;
// Number and note columns sit on a drum: each step turns an item DRUM_ANGLE
// degrees about an axis behind the pill, so the neighbours tilt back,
// shrink with depth and foreshorten. Pitch is the on-screen gap between
// neighbours: em of the numeral, or note heights for the text column.
// Perspective scales with the column width so both keystone alike.
const DRUM_ANGLE = 36;
const NUM_PITCH = 0.82;
const TEXT_PITCH = 1.4;
const DRUM_DEPTH = 2;
const DRUM_REACH = 1.5;
const NOTE_FALLOFF = 2;
const ENTER_START = 'top 72%';
const LIFT_SHARE = 0.62;
const LIFT_SCALE = 0.86;
const SIDE_SHIFT = 18;
const RETURN_SPEED = 1.45;
const RESIZE_DEBOUNCE = 150;

function toNumber(value, fallback) {
  const n = parseFloat(value);
  return isNaN(n) ? fallback : n;
}

/**
 * StatPill
 *
 * A pill holds the middle of the screen while you scroll, and its big number
 * rolls to the next stat each step, with the step index, a short note and
 * the stage colour changing on the same beat. After the last stat the pill
 * lifts away and a closing line rises in its place.
 *
 * @param {string} [className=''] - Additional CSS classes for the root element
 * @param {number} [stepHeight=70] - How much scroll each stat gets (40-120)
 * @param {number} [duration=0.9] - Length of each roll and swap (0.4-1.6)
 * @param {number} [stagger=0.06] - How far the note trails the number (0-0.2)
 * @param {number} [peek=0.22] - How much of the neighbouring values shows above and below (0-0.5)
 * @param {boolean} [tones=true] - Deepen the stage colour on every step
 */
const StatPill = forwardRef(function StatPill({
  className = '',
  stepHeight = 70,
  duration = 0.9,
  stagger = 0.06,
  peek = 0.22,
  tones = true,
}, ref) {
  const containerRef = useRef(null);
  const statListRef = useRef(null);
  const statElRefs = useRef([]);
  const stageRef = useRef(null);
  const sideRefs = useRef([]);
  const labelRef = useRef(null);
  const slotRef = useRef(null);
  const pillRef = useRef(null);
  const descRef = useRef(null);
  const closingLineRefs = useRef([]);
  const apiRef = useRef(null);

  useImperativeHandle(ref, () => ({
    refresh: (...args) => apiRef.current?.refresh(...args),
  }), []);

  // Keyed by the vanilla names, so the build body reads like the vanilla one.
  const config = {
    stepHeight: toNumber(stepHeight, 70),
    duration: toNumber(duration, 0.9),
    stagger: toNumber(stagger, 0.06),
    peek: toNumber(peek, 0.22),
    tonesOn: (tones !== false && tones !== 'false'),
  };

  useGSAP(() => {
    // --- 1. Selectors ---
    const container = containerRef.current;
    const statList = statListRef.current;
    const statEls = statElRefs.current.filter(Boolean);
    const stage = stageRef.current;
    const sides = sideRefs.current.filter(Boolean);
    const label = labelRef.current;
    const slot = slotRef.current;
    const pill = pillRef.current;
    const desc = descRef.current;
    const closingLines = closingLineRefs.current.filter(Boolean);

    if (!stage || !pill || !statEls.length) return null;

    // --- 2. Config ---
    const { stepHeight, duration, stagger, peek, tonesOn } = config;

    // --- 4. State ---
    const stats = statEls.map(readStat);
    const count = stats.length;
    let tones = [];
    let num = null;
    let index = null;
    let descItems = [];
    let numDrum = null;
    let descDrum = null;
    let active = -1;
    let ended = false;
    let lastPos = null;
    let lastChangeAt = 0;
    let enterTl = null;
    let endTl = null;
    let scrub = null;
    let enterTrigger = null;
    let resizeTimer = null;

    // --- 5. Helpers ---
    function pad2(i) {
      return String(i + 1).padStart(2, '0');
    }

    function readStat(li) {
      return {
        el: li,
        value: (li.dataset.value || '').trim(),
        tone: li.dataset.tone || '',
        text: li.textContent.trim(),
      };
    }

    function makeEl(tag, cls, text) {
      const el = document.createElement(tag);
      el.className = cls;
      if (text !== undefined) el.textContent = text;
      return el;
    }

    function longest(list) {
      return list.reduce((a, b) => (b.length > a.length ? b : a), '');
    }

    // Number and index reels: every value stacked in one strip inside a mask,
    // with an invisible in-flow copy of the widest value holding the width.
    function buildReel(host, values, prefix) {
      const mask = makeEl('span', prefix);
      mask.setAttribute('aria-hidden', 'true');
      mask.appendChild(makeEl('span', prefix + '_ghost', longest(values)));
      const strip = makeEl('span', prefix + '_strip');
      values.forEach((v) => strip.appendChild(makeEl('span', prefix + '_face', v)));
      mask.appendChild(strip);
      host.appendChild(mask);
      return { mask: mask, strip: strip };
    }

    function buildStage() {
      const toneWrap = makeEl('div', 'stpl_tones');
      tones = stats.map((s) => {
        const layer = makeEl('div', 'stpl_tone');
        if (s.tone) layer.style.backgroundColor = s.tone;
        toneWrap.appendChild(layer);
        return layer;
      });
      stage.prepend(toneWrap);
      num = buildReel(pill, stats.map((s) => s.value), 'stpl_num');
      if (label) {
        label.appendChild(document.createTextNode(' '));
        index = buildReel(label, stats.map((s, k) => pad2(k)), 'stpl_index');
        const total = makeEl('span', 'stpl_index_total', ' / ' + pad2(count - 1));
        total.setAttribute('aria-hidden', 'true');
        label.appendChild(total);
      }
      if (desc) {
        descItems = stats.map((s) => {
          const p = makeEl('p', 'stpl_desc_item', s.text);
          p.setAttribute('aria-hidden', 'true');
          desc.appendChild(p);
          return p;
        });
      }
    }

    function makeDrum(parent, items, fade, pitch) {
      return { parent: parent, items: items, fade: fade, pitch: pitch, step: 0, pos: 0 };
    }

    function measureDrum(drum) {
      drum.step = drum.pitch();
      drum.parent.style.perspective = drum.parent.offsetWidth * DRUM_DEPTH + 'px';
    }

    // An item d steps from the centre sits on the drum's rim: rotated -d steps,
    // lifted by r sin and pushed back by r (1 - cos). The note column fades
    // its neighbours out steeply with distance; the numbers fade through the pill mask
    // and only the item two steps out fades, so it never pops in.
    function renderDrum(drum) {
      const r = drum.step / Math.sin(DRUM_ANGLE * Math.PI / 180);
      drum.items.forEach((el, k) => {
        const d = k - drum.pos;
        const a = d * DRUM_ANGLE * Math.PI / 180;
        const off = Math.abs(d);
        const alpha = drum.fade ? Math.pow(Math.max(0, 1 - off), NOTE_FALLOFF) : (DRUM_REACH - off) / (DRUM_REACH - 1);
        gsap.set(el, {
          y: r * Math.sin(a),
          z: r * (Math.cos(a) - 1),
          rotationX: -d * DRUM_ANGLE,
          autoAlpha: gsap.utils.clamp(0, 1, alpha),
        });
      });
    }

    function measureDrums() {
      [numDrum, descDrum].filter(Boolean).forEach((drum) => {
        measureDrum(drum);
        renderDrum(drum);
      });
    }

    function indexAt(progress) {
      return Math.min(count, Math.floor(progress * (count + 1)));
    }

    // --- 6. Animation routines ---
    function roll(strip, i, now, chained, what) {
      const vars = { yPercent: (-100 * i) / count, y: 0 };
      gsap.killTweensOf(strip);
      if (now) {
        gsap.set(strip, vars);
        return;
      }
      gsap.to(strip, Object.assign(vars, {
        duration: duration,
        ease: chained ? CHAIN_EASE : EASE,
        force3D: true,
        data: { label: what + ' rolls to ' + stats[i].value },
      }));
    }

    function shade(i, now) {
      tones.forEach((layer, k) => {
        const on = k === 0 || (tonesOn && k <= i);
        gsap.killTweensOf(layer);
        if (now) gsap.set(layer, { autoAlpha: on ? 1 : 0 });
        else gsap.to(layer, { autoAlpha: on ? 1 : 0, duration: duration, ease: EASE, data: { label: 'Stage tone deepens' } });
      });
    }

    // Both columns turn the same drum from wherever it is, so scrolling back
    // runs it the other way and a fast scroll carries on without a jump. The
    // note follows the number by one stagger.
    function turn(drum, i, now, chained, delay, what) {
      gsap.killTweensOf(drum);
      if (now) {
        drum.pos = i;
        renderDrum(drum);
        return;
      }
      gsap.to(drum, {
        pos: i,
        duration: duration,
        delay: chained ? 0 : delay,
        ease: chained ? CHAIN_EASE : EASE,
        onUpdate: () => renderDrum(drum),
        data: { label: what },
      });
    }

    function setStat(i, now) {
      const prev = active;
      if (i === prev) return;
      active = i;
      const t = performance.now();
      const chained = !now && t - lastChangeAt < (duration + stagger) * 1000;
      lastChangeAt = now ? 0 : t;
      statEls.forEach((li, k) => {
        if (k === i) li.setAttribute('aria-current', 'step');
        else li.removeAttribute('aria-current');
      });
      turn(numDrum, i, now, chained, 0, 'Number turns to ' + stats[i].value);
      if (index) roll(index.strip, i, now, chained, 'Index');
      shade(i, now);
      if (descDrum) turn(descDrum, i, now, chained, stagger, 'Note turns in');
    }

    function buildEnter() {
      const rising = [label, desc].filter(Boolean);
      const tl = gsap.timeline({ paused: true, easeReverse: true });
      tl.fromTo(pill, { '--stpl-open': 0 }, { '--stpl-open': 1, duration: duration * 1.1, ease: 'annnimate', data: { label: 'Pill opens from its centre' } }, 0);
      tl.fromTo(num.mask, { scale: 0.9, y: 0 }, { scale: 1, y: 0, duration: duration * 1.2, ease: 'annnimate', force3D: true, data: { label: 'Number settles' } }, 0.04);
      tl.fromTo(rising, { autoAlpha: 0, y: SIDE_SHIFT }, { autoAlpha: 1, y: 0, duration: duration, ease: 'annnimate', stagger: stagger * 2, force3D: true, data: { label: 'Index and note rise in' } }, duration * 0.25);
      return tl;
    }

    // The lift distance reads the stage height at play time, so a resize only
    // needs invalidate(), never a rebuild.
    function buildEnd() {
      const tl = gsap.timeline({ paused: true, easeReverse: true });
      tl.fromTo(slot, { y: 0, scale: 1 }, {
        y: () => -stage.clientHeight * LIFT_SHARE,
        scale: LIFT_SCALE,
        duration: duration * 1.15,
        ease: EASE,
        force3D: true,
        data: { label: 'Pill lifts away' },
      }, 0);
      tl.fromTo(sides, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -SIDE_SHIFT, duration: duration * 0.5, ease: EASE, force3D: true, data: { label: 'Index and note step aside' } }, 0);
      tl.fromTo(closingLines, { yPercent: TEXT_TRAVEL, y: 0 }, {
        yPercent: 0,
        y: 0,
        duration: duration * 1.1,
        ease: 'annnimate',
        stagger: stagger * 1.5,
        force3D: true,
        data: { label: 'Closing line rises in' },
      }, duration * 0.4);
      return tl;
    }

    function setEnded(on, now) {
      if (on === ended) return;
      ended = on;
      if (now) {
        endTl.pause().progress(on ? 1 : 0);
        return;
      }
      if (on) endTl.timeScale(1).play();
      else endTl.timeScale(RETURN_SPEED).reverse();
    }

    function goTo(i, now) {
      setStat(Math.min(i, count - 1), now);
      setEnded(i >= count, now);
    }

    // A scroll plays the change; a refresh at the same scroll position (load,
    // resize, fonts) only sets it, so nothing plays without input.
    function sync(self) {
      const pos = self.scroll();
      const moved = lastPos !== null && pos !== lastPos;
      lastPos = pos;
      goTo(indexAt(self.progress), !moved);
    }

    // ONE trigger on the track computes the step. The stage is CSS sticky.
    // The scrubbed proxy only gives the timeline inspector a row per step;
    // every visible change is a timed tween from goTo, never a scrub.
    function buildScrub() {
      const proxy = { p: 0 };
      const share = 1 / (count + 1);
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: sync,
          onRefresh: sync,
        },
      });
      for (let k = 0; k <= count; k++) {
        let what = 'Number rolls to ' + (stats[k] ? stats[k].value : '');
        if (k === 0) what = 'Stat ' + pad2(0) + ' holds the pill';
        if (k === count) what = 'Pill lifts, closing line rises';
        tl.fromTo(proxy, { p: k * share }, { p: (k + 1) * share, duration: share, immediateRender: false, data: { label: what } }, k * share);
      }
      return tl;
    }

    function buildEnterTrigger() {
      const st = ScrollTrigger.create({
        trigger: container,
        start: ENTER_START,
        onEnter: () => enterTl.timeScale(1).play(),
        onLeaveBack: () => enterTl.timeScale(RETURN_SPEED).reverse(),
      });
      // Already past the reveal point at load (a hero placement, a reload
      // mid-page): show the settled state instead of playing on its own.
      if (st.progress > 0 || st.scroll() >= st.start) enterTl.progress(1);
      return st;
    }

    // --- 7. Event listeners ---
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        measureDrums();
        endTl.invalidate();
        if (ended) endTl.progress(1);
        ScrollTrigger.refresh();
      }, RESIZE_DEBOUNCE);
    }

    function onVisibility() {
      if (document.hidden) gsap.globalTimeline.pause();
      else gsap.globalTimeline.resume();
    }

    buildStage();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    // --- 8. Initial DOM state ---
    container.style.setProperty('--stpl-steps', String(count + 1));
    container.style.setProperty('--stpl-step-h', String(stepHeight));
    container.style.setProperty('--stpl-peek', String(peek));
    gsap.set([slot].concat(index ? [index.strip] : []), { force3D: true });
    numDrum = makeDrum(num.strip, Array.from(num.strip.children), false, () => parseFloat(getComputedStyle(pill).fontSize) * NUM_PITCH);
    if (descItems.length) descDrum = makeDrum(desc, descItems, true, () => desc.offsetHeight * TEXT_PITCH);
    measureDrums();
    enterTl = buildEnter();
    endTl = buildEnd();
    goTo(0, true);
    scrub = buildScrub();
    enterTrigger = buildEnterTrigger();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => refresh());

    // --- 9. Reduced motion ---
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.globalTimeline.timeScale(20);
      return () => gsap.globalTimeline.timeScale(1);
    });

    // --- 10. Public API ---
    function refresh() {
      measureDrums();
      endTl.invalidate();
      ScrollTrigger.refresh();
    }

    function kill() {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      mm.revert();
      if (scrub) {
        if (scrub.scrollTrigger) scrub.scrollTrigger.kill();
        scrub.kill();
        scrub = null;
      }
      if (enterTrigger) enterTrigger.kill();
      enterTl.kill();
      endTl.kill();
      gsap.killTweensOf([num.mask, numDrum, descDrum].concat(tones, index ? [index.strip] : []).filter(Boolean));
      gsap.set([slot, pill, label, desc].concat(sides, closingLines).filter(Boolean), { clearProps: 'all' });
      statEls.forEach((li) => li.removeAttribute('aria-current'));
      if (tones[0]) tones[0].parentNode.remove();
      num.mask.remove();
      descItems.forEach((p) => p.remove());
      if (label) label.textContent = label.firstChild ? label.firstChild.textContent.trim() : '';
      ['--stpl-steps', '--stpl-step-h', '--stpl-peek'].forEach((v) => container.style.removeProperty(v));
    }

    const api = { refresh, kill };
    apiRef.current = api;

    return () => {
      apiRef.current = null;
      api.kill();
    };
  }, {
    scope: containerRef,
    dependencies: [stepHeight, duration, stagger, peek, tones],
    revertOnUpdate: true,
  });

  return (
    <section
      ref={containerRef}
      className={'stpl_wrap' + (className ? ' ' + className : '')}
      data-anm-stat-pill
    >
      <ol ref={statListRef} className="stpl_stats" data-anm-stpl-stats>
        <li
          ref={(el) => { statElRefs.current[0] = el; }}
          data-anm-stpl-stat
          data-value="25"
          data-tone="#f2f2ef"
        >Countries where Merid riders logged a route this season.</li>
        <li
          ref={(el) => { statElRefs.current[1] = el; }}
          data-anm-stpl-stat
          data-value="500"
          data-tone="#e5e5e0"
        >Kilometres of trail rebuilt with local clubs since the spring thaw.</li>
        <li
          ref={(el) => { statElRefs.current[2] = el; }}
          data-anm-stpl-stat
          data-value="250"
          data-tone="#d6d6cf"
        >Guides trained on the new mountain first-aid standard.</li>
        <li
          ref={(el) => { statElRefs.current[3] = el; }}
          data-anm-stpl-stat
          data-value="50"
          data-tone="#c6c6be"
        >Percent of every frame now built from recycled alloy.</li>
      </ol>

      <div ref={stageRef} className="stpl_stage" data-anm-stpl-stage>
        <div
          ref={(el) => { sideRefs.current[0] = el; }}
          className="stpl_side stpl_side_left"
          data-anm-stpl-side
        >
          <p ref={labelRef} className="stpl_label" data-anm-stpl-label>Impact</p>
        </div>
        <div ref={slotRef} className="stpl_pill_slot" data-anm-stpl-slot>
          <div ref={pillRef} className="stpl_pill" data-anm-stpl-pill />
        </div>
        <div
          ref={(el) => { sideRefs.current[1] = el; }}
          className="stpl_side stpl_side_right"
          data-anm-stpl-side
        >
          <div ref={descRef} className="stpl_desc" data-anm-stpl-desc />
        </div>
        <h2 className="stpl_closing" data-anm-stpl-closing>
          <span className="stpl_closing_line"><span
  ref={(el) => { closingLineRefs.current[0] = el; }}
  className="stpl_closing_inner"
  data-anm-stpl-closing-line
>Every number</span></span>
          <span className="stpl_closing_line stpl_closing_line_two"><span
  ref={(el) => { closingLineRefs.current[1] = el; }}
  className="stpl_closing_inner"
  data-anm-stpl-closing-line
>was earned outside.</span></span>
        </h2>
      </div>
    </section>
  );
});

export default StatPill;
