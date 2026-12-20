# All Designs Master Pack

Unified reference + production-ready code library containing **73 coded motion components** (**22 preserved Annnimate Starter Pack components** + **51 frame-by-frame decoded MP4 components**) alongside all **53 original reference MP4s**.

## Folder Structure

```text
all-designs-master-pack/
├── index.html                           # Offline interactive gallery & launcher for all 73 designs
├── MANIFEST.json                        # Machine-readable catalog (MP4 -> code folder -> plugins)
├── SKILL.md                             # Motion-engineering skill guide for implementing & building new designs
├── README.md                            # This guide
├── vendor/                              # Offline local GSAP 3 + plugins + Three.js + procedural demo assets
├── references/                          # All 53 original reference MP4 videos
│   ├── annnimate/                       # 18 Annnimate reference MP4s
│   ├── osmo/                            # 25 Osmo reference MP4s
│   └── custom/                          # 10 Custom reference MP4s
└── coded-designs/                       # Separate folder containing all 73 coded designs
    ├── annnimate-starter-pack/          # 22 official starter-pack components (preserved intact: HTML/CSS/JS/JSX/Vue)
    ├── decoded-annnimate/               # 16 decoded Annnimate components (HTML/CSS/JS/JSX + offline demo.html)
    ├── decoded-osmo/                    # 25 decoded Osmo components (HTML/CSS/JS/JSX + offline demo.html)
    └── decoded-custom/                  # 10 decoded Custom components (HTML/CSS/JS/JSX + offline demo.html)
```

## Quick Start

### 1. Browse & Preview Offline
Unzip the archive and open **`index.html`** directly in any modern browser (Chrome, Safari, Firefox, Edge). Every decoded component's `demo.html` loads local libraries from `vendor/` and procedural canvas imagery from `vendor/demo-assets.js`, so everything works 100% offline with zero broken images or CDN failures.

### 2. Use in Vanilla HTML / CSS / JS
Copy `{slug}.html`, `{slug}.css`, and `{slug}.js` from any component folder into your project, include GSAP 3 (and any required plugin listed in `MANIFEST.json`), and mount the markup. Each script auto-initializes on `DOMContentLoaded` and exposes `window.init<ComponentName>(root)` returning `{ destroy() }`.

### 3. Use in React / Next.js
Copy `{slug}.jsx` and `{slug}.css` into your components directory, install `gsap` (and `three` if the component uses WebGL), and import the component:
```jsx
import CurvedScrollReel from './curved-scroll-reel';
```

### 4. Preserved Official Overlap
- `references/annnimate/annnimate-diagonal-gallery.mp4` is byte-identical to `coded-designs/annnimate-starter-pack/diagonal-gallery/preview.mp4`.
- `references/annnimate/annnimate-floating-navbar.mp4` matches `coded-designs/annnimate-starter-pack/floating-navbar/`.
"# Genome-Designs" 
