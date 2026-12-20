---
name: motion-designs-master-pack
description: Implement any of the 73 GSAP/WebGL motion components from the All Designs Master Pack (22 Annnimate Starter Pack + 51 decoded Annnimate/Osmo/Custom components) or build new editorial motion components using the exact same architecture, easing grammar, and visual audit loop.
---

# Motion Designs Master Pack — Engineering Skill

Use this skill whenever implementing a component from `coded-designs/` into a website/app, adapting its visuals or content, or creating a brand-new interactive motion component in the same Annnimate / Osmo design language.

## 1. Core Architecture & Conventions (Learned from Annnimate Starter Pack)

Every component follows a strict, framework-agnostic architecture so it drops cleanly into Webflow, plain HTML, React/Next.js, or Vue:

1. **Declarative `data-anm-*` Hooks**
   - Never bind JS behavior to presentation CSS classes alone; attach semantic `data-anm-<component>` root attributes and `data-anm-<part>` child hooks.
   - Expose tunable parameters via `data-anm-*` attributes read through a safe `getConfig(el, attr, defaultValue)` helper.
2. **Lifecycle & Clean Teardown**
   - Wrap Vanilla scripts in `'use strict'; (function (global) { ... })(window);`.
   - Export `init<ComponentName>(root)` returning `{ destroy() }` that kills `ScrollTrigger` instances, `gsap.killTweensOf(...)`, `requestAnimationFrame` loops, and event listeners.
   - React `.jsx` wrappers start with `'use client'`, use `forwardRef` + `useImperativeHandle`, import `./{slug}.css`, and initialize/teardown inside `useEffect` (or `useGSAP`).
3. **Accessibility & Responsive Guardrails**
   - Always check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` before running continuous motion, parallax, or aggressive scroll scrubs — fall back to clean instant state transitions.
   - Support viewport disable breakpoints via `isDisabled(el)` when touch/small screens require simplified linear layouts.
4. **GPU-Composited Properties Only**
   - Animate `transform` (`translate3d`, `scale`, `rotate`, `rotateX/Y`), `opacity`, `clip-path`, and SVG `stroke-dashoffset` / `startOffset` / `textPath`.
   - Avoid animating `top`, `left`, `width`, `height`, or `box-shadow` inside per-frame scroll scrubs.

## 2. Motion Archetypes in This Pack

Reference `MANIFEST.json` to pick the closest existing pattern before writing from scratch:

| Archetype | Reference Components in `coded-designs/` | Primary Mechanics |
| :--- | :--- | :--- |
| **Scroll-Pinned 3D / Arc / Radial Galleries** | `curved-scroll-reel`, `semicircle-arc-gallery`, `orbit-gallery`, `radial-gallery`, `spiral-gallery`, `3d-cards-tornado`, `globe-gallery`, `infinite-dome-grid` | `position: sticky; height: 100vh` inside `260vh–480vh` trigger + `ScrollTrigger` `scrub: true` driving polar/cylindrical/spherical transforms |
| **Sticky Stacking & Editorial Reveals** | `zoom-out-bento-grid`, `curtain-reveal-footer`, `stacking-sticky-cards-bounce`, `sticky-steps-basic`, `scaling-media-on-scroll-sticky`, `timeline-steps`, `card-file-hero` | Pinned viewport container + non-linear progress curves (`Math.pow`, `CustomEase`) + staggered typography reveals |
| **Interactive Carousels & Drag Sliders** | `arched-portrait-slider`, `concave-card-carousel`, `edge-carousel`, `mask-slider`, `liquid-glass-carousel`, `parallax-image-slider-smooothy`, `spatial-cards-slider-gsap` | Spring-damped target interpolation (`current += (target - current) * 0.1`), wheel/pointer drag, per-card distance-from-center curvature |
| **Navigation, Menus & Micro-UI** | `floating-mega-navbar`, `liquid-glass-navbar`, `preview-menu`, `dock-footer`, `folder-tabs`, `multi-step-form-receipt`, `wavy-accordion`, `number-odometer` | `backdrop-filter` glass morphing, spring tab pills, receipt print/fold motion, `1em` clipped tabular-num digit strips |
| **Canvas / Shader / Optical Effects** | `scroll-mesh-bend`, `horizon-gradient`, `glass-effect-background`, `glass-lens-zoom`, `film-grain-effect`, `image-glitch-effect`, `pixelated-scroll-transition`, `image-sequence-on-scroll`, `progressive-edge-blur-scroll` | Procedural 2D Canvas or Three.js shaders, multi-layer feathered `backdrop-filter` masks, deterministic scroll-indexed frames |
| **Kinetic Type & SVG Path** | `text-on-path`, `year-dial`, `orb-process`, `logo-stack-loader`, `curved-wipe-page-transition` | SVG `<textPath>` `startOffset` scrub, radial dial rotation, SVG path morphing wipes |

## 3. Implementing a Component from This Pack

1. Look up the component slug in `MANIFEST.json` to inspect its `code_dir`, `plugins`, and `reference_mp4`.
2. Copy `{{slug}}.html`, `{{slug}}.css`, and `{{slug}}.js` (or `{{slug}}.jsx` + `{{slug}}.css` for React).
3. Replace placeholder imagery (`data-demo-img` / `vendor/demo-assets.js` hooks) with real production `<img>` `src` URLs or local assets; preserve `aspect-ratio` and `object-fit: cover`.
4. Swap typography variables and surface tokens (`--bg`, `--ink`, `--accent`) to match the host brand while keeping contrast ratios ≥ 4.5:1 for body text and ≥ 3:1 for display headlines.
5. Verify cleanup (`destroy()`) on route changes in SPAs.

## 4. Building New Components (Frame-Accurate Decode & Audit Loop)

When creating a new motion component from a reference video or storyboard:

1. **Deconstruct Motion First**: Extract 12 evenly spaced keyframes (`ffmpeg`) to measure exact layout geometry, background/ink hex tones, card aspect ratios, easing profile (exponential snap vs. damped scrub), and start/mid/end states.
2. **Build Standalone Offline Demo**: Create `{{slug}}.html`, `{{slug}}.css`, `{{slug}}.js`, `{{slug}}.jsx`, and `demo.html` using local GSAP/Three vendor scripts so the animation can be inspected deterministically without external network dependencies.
3. **Run Headless Visual + Runtime Audit**:
   - Render `demo.html` in headless Chromium (via CDP) at desktop (`1280×720`) and check for **zero** uncaught JS exceptions.
   - For scroll-driven components, programmatically scroll to `0%`, `35%`, and `85%` and capture screenshots to verify mid-motion framing, contrast, and text legibility.
   - For timed animations (odometers, loaders, transitions), wait past completion duration before capturing the settled state.
4. **Fix & Re-Verify**: Inspect every rendered screenshot; fix any clipping, flex-shrink collapse, off-screen SVG paths, or low-contrast overlays, then re-capture to confirm before shipping.
