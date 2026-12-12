# Superthincr visual factory

Turns real product screens into Arounda-grade device mockups, screen compositions and seamless motion loops for the case pages.

**Stack (chosen 12 Dec 2026)**
- Layout: plain HTML/CSS compositions (`kit.css` + builders in `lib.mjs`): iPhone 15 Pro-style phone, MacBook-style laptop, minimal browser window, frameless screens, zoomed crop cards, chips, cursor with click ripples. No stock mockup images, so there is no licence risk and every frame is pixel-sharp at 2x.
- Backgrounds: flat product tints, one soft radial light, 3-4% SVG grain, optional dot grid or giant faded word. No generated multi-stop gradient panels (the owner rejected those).
- Motion: CSS keyframes (or GSAP timelines) that are periodic in the loop length. `render.mjs` seeks every animation with the Web Animations API frame by frame (deterministic, like Remotion, without React), screenshots with Playwright and encodes H.264 MP4 + VP9 WebM + WebP poster with ffmpeg.
- Pages: `cs-works-pages.mjs` reads `factory/cases/<slug>.slots.json` and puts the factory outputs into the case's image slots (videos autoplay muted loops via the existing `videos` mechanism).

**Why not Remotion / Rive / Lottie / mockup SaaS:** Remotion renders the same way (headless Chromium + ffmpeg) but adds React and a company licence clause; our loops are layout-heavy, not timeline-heavy, so CSS + WAAPI seeking is faster to author. Rive and Lottie need hand authoring in their editors and cannot show real screenshots crisply. Mockup SaaS (Shots, Rotato, Mockuuups) is manual and not scriptable. GSAP is installed (`factory/node_modules/gsap`) for anything that needs a real timeline: render.mjs also seeks `gsap.globalTimeline`.

## Files
- `kit.css` tokens, devices, motion primitives (`m-bob`, `m-drift`, `m-sway`, `m-breathe`, `m-scroll`, `m-marquee-x/y`, `m-pulse`).
- `lib.mjs` builders: `stage`, `place`, `screen`, `browser`, `laptop`, `phone`, `crop`, `card`, `chip`, `label`, `keyframes`, `window_`, `cursorPath`, `anim`, `dims`, `hAt`.
- `render.mjs` renderer. `page-shot.mjs` builds one case page privately and screenshots it.
- `cases/<slug>.mjs` compositions for a case; `cases/<slug>.slots.json` which slot shows what.
- `cases/_demo.mjs` worked example.

## Composition rules
- A comp is `{ name, w, h, html, css?, loop?, fps?, posterAt?, still? }`. `w,h` = output pixels of the slot. Lay out in CSS px at `w/2 x h/2`.
- `loop` (seconds) makes it a video. Every animation's duration must divide `loop`, so frame 0 == last frame. Prefer frame 0 = fully composed state (the poster), with continuous motion: auto-scrolling long screens (`scroll: true`), bobbing/drifting cards, callouts that pop in and out with `window_(in%, out%)`, a cursor that clicks (`cursorPath`). Set `posterAt` to a moment where everything is visible.
- Typical loop 8-10 s at 24 fps. A 3120x1800 hero renders as a 1920-wide video (~1-2 MB).
- Run: `node factory/render.mjs factory/cases/<slug>.mjs --preview [--only a,b] [--still]` then look at `/tmp/factory-preview/<slug>-<name>.jpg` and `-strip.jpg`.

## Visual rules (from the reference board, /mnt/project-files/mockups/reference-board/summary.md)
- Show the real UI, large. Each image makes one point.
- One flat tint family per case (Eightfold: `#F2F2EF` warm grey or `#EAF1FB` pale blue; Relevel: `#EFEBFA` lilac, `#FBEDE3` peach for score moments, at most one dark `#0E0F12`).
- Shadows from `--sh` / `--sh-lg`; screens radius 14-20 px (CSS), hairline border.
- Patterns: isolated widget close-up, screen + zoomed callout, edge-bleed crop, layered windows, floating card cluster, bento of real modules, phone with orbiting chips, phone trio/pair, tilted card / isometric field, node flow.
