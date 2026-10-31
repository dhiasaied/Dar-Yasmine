# Dar Yasmine

**An interactive 3D luxury real-estate experience set in Sidi Bou Saïd, Tunisia.**

Dar Yasmine presents a contemporary Tunisian villa in real-time 3D. Visitors can follow a cinematic, scroll-driven tour or walk through the house freely, and they can repaint it live with a colour selector. The site is built with React, Vite, Three.js, React Three Fiber, Drei and GSAP.

---

## Table of Contents

- [Overview](#overview)
- [Project Objectives](#project-objectives)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [UI/UX Design](#uiux-design)
- [Project Architecture](#project-architecture)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Screenshots & Preview](#screenshots--preview)
- [Video Presentation](#video-presentation)
- [Performance & Optimization](#performance--optimization)
- [Responsive Design](#responsive-design)
- [Security](#security)
- [Future Improvements](#future-improvements)
- [Author](#author)
- [License](#license)

---

## Overview

Dar Yasmine is a single-page web experience that showcases a fictional clifftop villa above the Gulf of Tunis. The architecture combines Mediterranean and traditional Tunisian elements:

- whitewashed walls with cobalt louvred shutters and wrought-iron grilles
- a hand-studded door set in a horseshoe arch, under a white *qubba* dome
- a central courtyard (*wast ed-dar*) with an arcade and a zellige fountain
- a living pavilion with cedar beams, travertine floors, a Kairouan-style kilim and brass lanterns
- an infinity pool, a jasmine pergola and a view of the whitewashed village and the Gulf beyond

Every element of the scene is generated in code: geometry, materials and textures. The project contains no 3D model files, images or videos, so the scene renders as soon as the page loads.

---

## Project Objectives

| Objective | How it is addressed |
|---|---|
| Present a property as an immersive experience rather than a static gallery | A real-time 3D scene drives the entire page |
| Reflect an authentic Tunisian architectural identity | Horseshoe arches, studded doors, qubba dome, zellige, courtyard house layout |
| Let visitors explore at their own pace | A guided scroll tour plus a free Explore mode with three navigation styles |
| Make the property feel personal | A live colour studio that repaints the house and the interface together |
| Load instantly, with no preloader | Procedural assets only; non-essential detail mounts after the first frame |
| Work on desktop, tablet and mobile | Responsive layouts, adaptive resolution and touch-friendly navigation |

---

## Features

### Cinematic scroll tour
- Seven chapters: **Residence, Architecture, Courtyard, Interiors, Atelier, Terrace, Contact**.
- The camera follows Catmull-Rom spline paths and pauses on each chapter while the text is on screen.
- Lenis smooth scrolling is synchronised with GSAP ScrollTrigger.
- The camera reacts gently to pointer movement, and the opening shot drifts into place.
- A chapter progress rail and a counter support quick navigation.

### Explore mode
Three navigation styles, available from the **Explore 3D** button:

| Mode | Controls |
|---|---|
| **Orbit** | Drag to orbit, scroll or pinch to zoom |
| **Walk** | `W` `A` `S` `D` / arrow keys to move, `Shift` to run, click to lock the mouse for looking, `Esc` to stop |
| **Point & walk** | Click or tap the floor to glide there, drag to look around |

- Raycast collision detection stops walkers at walls, glass and the pool edge.
- Teleport shortcuts jump to the **Salon**, **Courtyard**, **Entrance** and **Pool deck**.
- Walk mode is hidden on touch devices, where Point & walk is the default.

### Points of interest
- 13 pulsing hotspots anchored in 3D space.
- Each hotspot appears only in its chapter. In Explore mode, hotspots appear by distance instead. Walls that block the line of sight hide them.
- Each hotspot opens a detail card. Some cards include swatches for recolouring that element in place.

### Colour studio
- Five curated palettes: **Sidi Bou Saïd, Sahara Dunes, Djerba Olive, Carthage Terracotta, Hammamet Nights**.
- Fine-tuning for four colour roles: *Shutters & doors*, *Upholstery*, *Whitewash* and *Ceramics*. Each role offers preset swatches and a free colour picker.
- The 3D materials tween to the new colours, and the kilim and zellige textures are repainted to match.
- The interface theme (accent, background and surface colours) follows the selected palette.

### Time of day
- Three lighting presets: **Day**, **Golden hour** (the default) and **Night**.
- Switching presets animates the sun position and colour, sky, fog, exposure, environment lighting, interior lamps, the glowing windows and the pool.
- Stars appear at night.

### Private viewing request
- The final chapter has a request form (name, email, preferred date) with a confirmation message.
- The form runs entirely in the browser; see [Security](#security).

---

## Technologies Used

| Technology | Version* | Role |
|---|---|---|
| [React](https://react.dev/) | 18.3.1 | UI component framework |
| [Vite](https://vitejs.dev/) | 5.4.21 | Development server and production bundler |
| [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) | 4.7.0 | React Fast Refresh and JSX support |
| [Three.js](https://threejs.org/) | 0.169.0 | WebGL 3D engine |
| [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | 8.18.0 | React renderer for Three.js |
| [Drei](https://github.com/pmndrs/drei) | 9.122.0 | `Sky`, `Stars`, `Environment`, `Lightformer`, `Html`, `OrbitControls`, `PerformanceMonitor` |
| [GSAP](https://gsap.com/) + ScrollTrigger | 3.15.0 | Camera, colour, lighting and UI animation; scroll tracking |
| [Lenis](https://github.com/darkroomengineering/lenis) | 1.3.27 | Smooth scrolling |
| [Zustand](https://github.com/pmndrs/zustand) | 4.5.7 | Lightweight global state |
| Google Fonts | — | *Cormorant Garamond* (display) and *Manrope* (text) |

<sub>* Versions currently resolved in `package-lock.json`. `package.json` declares compatible caret ranges.</sub>

The project uses modern JavaScript (ES modules, JSX) and plain CSS with custom properties. It does not use TypeScript, a CSS framework or a backend.

---

## UI/UX Design

- **Visual language:** quiet luxury. Glass panels with backdrop blur sit over the 3D scene, paired with an elegant serif display face and a clean sans-serif for body text.
- **Theming:** all interface colours are CSS custom properties (`--accent`, `--bg`, `--surface`, `--ink`, `--tile`), animated by GSAP when the palette changes.
- **Motion:** the hero title animates in letter by letter, chapter content reveals with a stagger, and drawers and cards ease in. A readability gradient keeps text legible over any part of the scene.
- **Guidance:** a scroll cue, a chapter counter, a progress rail and contextual hints (for example *"Click the floor to walk there · drag to look around"*) help visitors find their way.
- **Accessibility:**
  - controls are semantic `<button>`s with `aria-label`s, and segmented controls use radio roles
  - keyboard focus rings are visible, and `Esc` closes the colour studio
  - continuous animations are disabled when `prefers-reduced-motion` is set

---

## Project Architecture

The application has two layers that share one state store.

```
┌──────────────────────────── App.jsx ─────────────────────────────┐
│                                                                   │
│  DOM layer (React)                     3D layer (R3F <Canvas>)    │
│  ─────────────────                     ───────────────────────    │
│  Header · Section × 7                  Lighting (sky, sun, env)   │
│  ProgressRail · HotspotCard            Villa (structure, interior,│
│  ColorPanel · ExploreBar                 courtyard, terrace,      │
│                                          landscape)               │
│                                        Hotspots (Drei <Html>)     │
│                                        CameraRig  (tour mode)     │
│                                        ExploreControls (explore)  │
│                                                                   │
│          ▲                  zustand store                ▲        │
│          └──── section · mode · nav · time · palette ────┘        │
│                                                                   │
│  scrollState.progress (mutable, read every frame by CameraRig)    │
└───────────────────────────────────────────────────────────────────┘
```

Key design decisions:

- **Shared material library** (`three/materials.js`): every mesh references one of a few dozen shared materials. A palette change is therefore a set of GSAP colour tweens, not a React re-render.
- **Per-frame data outside React:** scroll progress and hotspot visibility update through mutable objects and direct DOM class toggles, so scrolling causes no re-renders.
- **Data-driven content:** chapters, camera poses, hotspots, viewpoints and palettes live in `src/data/`, separate from rendering code.
- **Parametric architecture:** `geometry.js` builds walls with round, rectangular or horseshoe openings from 2D shapes. Doors, shutters, grilles, frames and stone surrounds are generated from the same opening descriptors.

---

## Installation

### Prerequisites

| Requirement | Notes |
|---|---|
| **Node.js** | 18 or newer (required by Vite 5). The project was developed with Node.js 20. |
| **npm** | Included with Node.js |
| **Browser** | A modern browser with WebGL 2 support |

### Install dependencies

```bash
cd dar-yasmine
```

```bash
npm install
```

---

## Getting Started

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server with hot reloading (default: `http://localhost:5173`) |
| `npm run build` | Creates an optimised production build in `dist/` |
| `npm run preview` | Serves the production build locally for verification |

Start developing:

```bash
npm run dev
```

Build and preview the production version:

```bash
npm run build
```

```bash
npm run preview
```

The contents of `dist/` are static files and can be deployed to any static hosting service.

---

## Project Structure

```
dar-yasmine/
├── index.html                  # HTML entry, meta tags, Google Fonts
├── package.json                # Scripts and dependencies
├── vite.config.js              # Vite + React plugin, vendor chunk splitting
├── public/
│   └── favicon.svg             # Arch-shaped site icon
└── src/
    ├── main.jsx                # React root
    ├── App.jsx                 # Layout; palette → materials & CSS variables
    ├── store.js                # Zustand store, scroll state, scene refs
    ├── data/
    │   ├── sections.js         # Chapters, camera poses, hotspots, viewpoints
    │   └── palettes.js         # Palettes, swatches, colour-role labels
    ├── hooks/
    │   └── useSmoothScroll.js  # Lenis + ScrollTrigger, chapter tracking
    ├── components/
    │   ├── Header.jsx          # Brand, chapter nav, time of day, studio, explore
    │   ├── Section.jsx         # Chapter panels, hero, customizer, contact form
    │   ├── PalettePicker.jsx   # Palette grid and colour rows
    │   ├── ColorPanel.jsx      # Colour studio drawer
    │   ├── HotspotCard.jsx     # Point-of-interest detail card
    │   ├── ProgressRail.jsx    # Chapter dots and counter
    │   ├── ExploreBar.jsx      # Navigation modes, teleports, hints
    │   └── Icons.jsx           # Inline SVG icons
    ├── styles/
    │   └── global.css          # Theme tokens, layout, components, breakpoints
    └── three/
        ├── Experience.jsx      # <Canvas>, renderer settings, adaptive DPR
        ├── CameraRig.jsx       # Scroll-driven spline camera
        ├── ExploreControls.jsx # Orbit, walk and point-and-walk controllers
        ├── Lighting.jsx        # Sky, sun, environment, time-of-day presets
        ├── Hotspots.jsx        # 3D-anchored hotspots with occlusion
        ├── Villa.jsx           # Scene assembly and collider group
        ├── materials.js        # Shared materials, palette & water animation
        ├── textures.js         # Procedural canvas textures
        ├── geometry.js         # Wall/opening geometry, world-space UVs
        ├── parts/
        │   ├── Primitives.jsx  # Block, Wall, Door, Shutters, Grille, Dome, Vase…
        │   ├── Plants.jsx      # Olive, palm, cypress, agave, blossom clusters
        │   └── Deferred.jsx    # Mounts children after the first frames
        └── house/
            ├── Structure.jsx   # Wings, upper floor, courtyard, dome
            ├── Interior.jsx    # Living pavilion furnishings
            └── Outdoor.jsx     # Courtyard garden, terrace, pool, landscape
```

---

## Configuration

The project needs no environment variables. Customisation happens in a few dedicated files:

| File | What you can change |
|---|---|
| `src/data/sections.js` | Chapter copy, stats, camera poses (`cam` / `camMobile`), hotspots, Explore viewpoints |
| `src/data/palettes.js` | Palette presets, fine-tune swatches and colour-role labels |
| `src/three/Lighting.jsx` | Time-of-day presets (sun, sky, fog, exposure, lamp intensity) |
| `src/three/materials.js` | Base material properties (roughness, colours, water) |
| `src/styles/global.css` | Default theme tokens, typography, breakpoints |
| `vite.config.js` | Build target and vendor chunk splitting (`three`, `r3f`, `gsap`) |

For example, to add a palette, append an entry to `PALETTES`:

```js
{
  id: 'my-palette',
  name: 'My Palette',
  note: 'Short description',
  colors: { accent: '#2160a8', fabric: '#e8dfcf', plaster: '#f7f3ec', tile: '#d9a441' },
  ui: { bg: '#0b1320', surface: '#111c2d', ink: '#f4efe6' },
}
```

---

## Screenshots & Preview

The repository does not include screenshots yet. To preview the project, run it locally (see [Getting Started](#getting-started)).

To add screenshots, place them in a folder such as `docs/screenshots/` and reference them here:

```markdown
![Hero — golden hour](docs/screenshots/hero.png)
```

---

## Video Presentation

The repository does not include a video presentation yet. If one is recorded, add its link or an embedded thumbnail in this section.

---

## Performance & Optimization

| Technique | Benefit |
|---|---|
| **Fully procedural assets:** canvas textures and code-built geometry, with no model or image downloads | No loading screen; the scene renders on the first frame |
| **Deferred mounting:** interior furnishings and the distant village mount one to two frames after the first render | A faster first frame for the opening shot |
| **On-demand shadows:** `shadowMap.autoUpdate = false`, with the shadow map re-rendered only while the sun moves | Saves a full shadow pass on most frames |
| **Shared materials and geometries** | Fewer GPU programs and less memory |
| **Instancing** for village houses, blossoms, jasmine and door studs | Many objects drawn in few draw calls |
| **Merged geometry** for window grilles | Fewer draw calls |
| **Adaptive resolution:** Drei `PerformanceMonitor` raises or lowers the device pixel ratio | Smooth frame rate on weaker GPUs |
| **Mobile profile:** lower starting DPR and 1024 px shadow maps on mobile devices | Lighter GPU load on phones and tablets |
| **No per-frame React re-renders:** camera and hotspots read mutable state | Scrolling stays smooth |
| **Throttled raycasting:** hotspot occlusion is checked every 8 frames | Lower CPU cost |
| **Vendor chunk splitting** (`three`, `r3f`, `gsap`) | Better long-term browser caching |

---

## Responsive Design

- **Desktop (> 1180 px):** full chapter navigation in the header, a side progress rail and left-aligned glass panels.
- **Tablet (≤ 1180 px):** header navigation collapses; the progress rail and panels remain.
- **Mobile (≤ 760 px):**
  - panels become bottom sheets, and the time-of-day control moves below the header
  - palette presets scroll horizontally, and the contact form stacks into one column
  - the colour studio opens as a bottom drawer
- **Portrait camera framing:** on portrait screens the camera uses dedicated poses (`camMobile`) and a wider field of view. The projection centre also shifts upward, so the house stays visible above the text panels.
- **Touch input:** Point & walk is the default Explore mode, drag-to-look and tap-to-walk use pointer events, and pinch zoom works in Orbit mode.
- **Viewport units:** sections use `svh` units and safe-area insets for modern mobile browsers.

---

## Security

- **Client-only application:** there is no backend, database or authentication, and the project uses no API keys or secrets.
- **Contact form:** the viewing-request form only shows a confirmation message. It does not transmit or store any data. Connecting it to a real service would require server-side validation, spam protection and a privacy notice.
- **External resources:** the only third-party request at runtime is Google Fonts. All other assets are bundled or generated locally.
- **Dependencies:** review dependencies regularly with:

```bash
npm audit
```

---

## Future Improvements

- Connect the viewing-request form to a backend or email service.
- Add a virtual joystick so Walk mode works on touch devices.
- Persist the selected palette and time of day between visits.
- Add multilingual content (French and Arabic), with right-to-left layout support for Arabic.
- Add more explorable rooms, such as the upper-floor suites and the kitchen.
- Add optional post-processing (bloom, ambient occlusion) for high-end devices.
- Add WebXR support for viewing in VR headsets.
- Add screenshots and a video walkthrough to this README.

---

## Author

**Dhia Saied**

---

## License

This repository does not include a license file yet. Until one is added, all rights are reserved by the author. To allow reuse, add a `LICENSE` file (for example MIT) and update this section.
