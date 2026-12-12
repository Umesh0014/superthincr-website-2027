// Relevel design system ("Web Foundations") - factory compositions.
// Sources: assets-src/relevel-design-system/ (vector boards of the "Web Foundations" and "Relevel: Mobile Web" canvases,
// rendered at 2x-5x from their exact SVG branch) and assets-src/relevel-achievers/clean/ (mobile web screens).
import { stage, place, laptop, browser, phone, card, crop, cursorPath, window_, keyframes, anim, hAt, url } from '../lib.mjs';

export const slug = 'relevel-design-system';
const P = 'assets-src/relevel-design-system/';
const A = 'assets-src/relevel-achievers/clean/';
const LILAC = '#EFEBFA', GREY = '#F2F2EF', DARK = '#0E0F12', ACC = '#4F44E0';

// ---------- source regions (source pixels) ----------
const R = {
  accent: { x: 1690, y: 176, w: 1500, h: 1170 }, // ds-colours 2x: 12 accent swatches
  colours: { x: 60, y: 150, w: 3140, h: 1230 }, // ds-colours: whole palette
  main: { x: 60, y: 150, w: 1500, h: 1230 }, // main + borders
  typeTop: { x: 0, y: 120, w: 3576, h: 2300 }, // ds-type-scale 4x: super headers to h3
  wordmark: { x: 1072, y: 1180, w: 1504, h: 480 }, // gl-logos
  logomark: { x: 1072, y: 2024, w: 1504, h: 484 },
  grid: { x: 1072, y: 668, w: 1312, h: 552 }, // gl-grid
  hdrDesk: { x: 94, y: 98, w: 5464, h: 286 }, // ds-header-full 4x
  hdrMweb: { x: 94, y: 471, w: 1441, h: 224 },
  snack: (i) => ({ x: 80, y: [80, 408, 736, 1064, 1368][i], w: 1436, h: 224 }), // ds-snackbar-web 4x
  test: (i) => ({ x: 64, y: [64, 848, 1632][i], w: 1088, h: 716 }), // ds-test-cards 4x
  radio: (i) => ({ x: [260, 908, 1556][i], y: 400, w: 584, h: 224 }), // ds-controls 4x
  course: { x: 1181, y: 862, w: 737, h: 1040 }, // ds-course-cards 2x
  courseHover: { x: 1956, y: 862, w: 733, h: 1046 },
  courseEnrolled: { x: 2991, y: 862, w: 737, h: 926 },
  courseRow: { x: 1150, y: 830, w: 3700, h: 1100 },
  tags: { x: 5002, y: 844, w: 1470, h: 790 },
  courseMweb: { x: 1205, y: 2164, w: 709, h: 274 },
  modal: { x: 880, y: 1222, w: 1120, h: 476 }, // modal frames 2x
  modalTall: { x: 880, y: 1062, w: 1120, h: 636 },
};
const swatch = (sx, sy) => ({ x: sx, y: sy, w: 300, h: 352 }); // ds-colours swatch (2x)
const BTN = (t, s) => P + `ds-btn-${t}-${s}.png`; // 920x245 crops (5x)
const BTN_R = { x: 0, y: 0, w: 915, h: 240 };

// ---------- small helpers ----------
const wrap = (style, inner, cls = '') => `<div class="${cls}" style="${style}">${inner}</div>`;
const fade = (inP, outP, e = 2) => window_(inP, outP, { from: 'opacity:0', to: 'opacity:1', ease: e });
const pop = (inP, outP) => window_(inP, outP, { from: 'opacity:0;scale:.92;translate:0 10px', to: 'opacity:1;scale:1;translate:0 0', ease: 3 });
const tile = (x, y, w, h, inner, o = {}) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${o.r ?? 24}px;background:${o.bg || '#fff'};box-shadow:var(--hair),${o.sh || '0 1px 2px rgba(16,17,20,.04),0 12px 32px -12px rgba(16,17,20,.10)'};overflow:hidden">${inner}</div>`;
const cap = (t, x = 22, y = 18, c = 'rgba(16,17,20,.5)') => `<div class="abs" style="left:${x}px;top:${y}px;font:600 11px/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${c}">${t}</div>`;
const dashed = (x, y, w, h, c = 'rgba(79,68,224,.38)', r = 18) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border:1.5px dashed ${c};border-radius:${r}px"></div>`;
const ring = (k, loop, o = {}) => `<div class="abs" style="${anim(k, loop, 'cubic-bezier(.65,0,.35,1)')};border:2.5px solid ${o.c || ACC};border-radius:${o.r ?? 10}px;box-shadow:0 0 0 6px ${o.halo || 'rgba(79,68,224,.14)'};z-index:30"></div>`;
const pill = (text, o = {}) => `<div style="display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:999px;background:${o.bg || '#fff'};color:${o.ink || '#0b0b0c'};font:600 12px/1 Inter,sans-serif;box-shadow:var(--hair),var(--sh);white-space:nowrap">${o.dot ? `<span style="width:9px;height:9px;border-radius:3px;background:${o.dot}"></span>` : ''}${text}</div>`;

const FIX = '.browser .bar .dots{position:static;inset:auto;opacity:1;background:none;-webkit-mask-image:none;mask-image:none}';
export const comps = () => {
  const out = [];

  // =====================================================================
  // 1) HERO (slot 1, 1798x824): one system, three platforms. Laptop with the
  //    guideline site, app + mobile web phones, real components floating.
  // =====================================================================
  {
    const L = 10;
    const tOn = fade(22, 72, 3);
    out.push({
      name: 'hero', w: 1798, h: 824, loop: L, posterAt: 0,
      css: tOn.css,
      html: stage({ bg: LILAC, ly: '42%', lw: '55%', lh: '60%' },
        place({ x: 214, y: 26, w: 472 }, laptop(P + 'gl-typography.png', { w: 472, scroll: -430, d: L + 's' })) +
        place({ x: 92, y: 112, z: 6 }, `<div class="m-bob" style="--d:${L}s;--amp:-5px">` + phone(A + '140.png', { w: 128, scroll: true, d: L + 's', dl: '-2s', variant: 'light-ti' }) + '</div>') +
        place({ x: 666, y: 80, z: 6 }, `<div class="m-bob" style="--d:${L}s;--amp:-6px;--dl:-5s">` + phone(P + 'mw-jobs.png', { w: 140, scroll: true, d: L + 's', dl: '-4s', skipTop: 0 }) + '</div>') +
        // floating real components
        place({ x: 250, y: 330, z: 8 }, `<div class="m-drift" style="--d:${L}s;--amp:-6px;--ax:4px">` + card(BTN('brand', 'default'), BTN_R, 124, { r: 9 }) + '</div>') +
        place({ x: 404, y: 326, z: 8 }, `<div class="m-drift" style="--d:${L}s;--amp:-5px;--ax:-5px;--dl:-3s">` + crop(P + 'ds-snackbar-web.png', R.snack(4), 228) + '</div>') +
        place({ x: 734, y: 24, z: 9 }, `<div class="m-bob" style="--d:5s;--amp:-4px">` + card(P + 'ds-controls.png', R.radio(2), 118, { r: 10 }) + '</div>') +
        place({ x: 150, y: 52, z: 9 }, `<div class="m-bob" style="--d:5s;--amp:-4px;--dl:-2s;position:relative;width:74px;height:20px">` +
          `<div class="abs" style="inset:0">${crop(P + 'ds-toggle-off.png', { x: 0, y: 0, w: 384, h: 104 }, 74, { r: 4 })}</div>` +
          `<div class="abs" style="inset:0;${anim(tOn, L, 'linear')}">${crop(P + 'ds-toggle-on.png', { x: 0, y: 0, w: 384, h: 104 }, 74, { r: 4 })}</div></div>`)
      ),
    });
  }

  // =====================================================================
  // 5) Colour tokens close-up (1029x792): accent swatches, ring tours tokens.
  // =====================================================================
  {
    const L = 8, W = 420, s = W / R.accent.w, X = 47, Y = 34;
    const sw = [[2102, 210, 'Purple'], [1722, 594, 'Green dark'], [2862, 210, 'Orange'], [2482, 978, 'Red light']];
    const pos = (sx, sy) => ({ l: X + (sx - R.accent.x) * s, t: Y + (sy - R.accent.y) * s });
    const f = {}; const n = sw.length;
    sw.forEach(([sx, sy], i) => { const p = pos(sx, sy); const a = (i * 100) / n, b = a + 100 / n - 6; f[a] = f[b] = `left:${p.l - 5}px;top:${p.t - 5}px;width:${300 * s + 10}px;height:${352 * s + 10}px`; });
    f[100] = f[0];
    const kr = keyframes(f);
    let chips = '', css = kr.css;
    sw.forEach(([sx, sy, name], i) => {
      const a = (i * 100) / n; const k = pop(a + 3, a + 100 / n - 5); css += k.css; const p = pos(sx, sy);
      chips += `<div class="abs" style="left:${p.l + 300 * s / 2 - 50}px;top:${p.t + 352 * s / 2 - 16}px;z-index:31;width:100px;display:flex;justify-content:center;${anim(k, L)}">${pill(name, { dot: 'currentColor' })}</div>`;
    });
    // first chip must be visible at frame 0
    out.push({
      name: 'tokens', w: 1030, h: 792, loop: L, posterAt: 1,
      css,
      html: stage({ bg: LILAC },
        place({ x: X, y: Y, w: W }, card(P + 'ds-colours.png', R.accent, W, { r: 18 })) + ring(kr, L) + chips),
    });
  }

  // =====================================================================
  // 6) Snackbars in states (1029x792, the one dark moment): stack re-queues.
  // =====================================================================
  {
    const L = 8, W = 360, h = (224 * W) / 1436, gap = 12, X = (514 - W) / 2, Y0 = (396 - (5 * h + 4 * gap)) / 2;
    let css = '', rows = '';
    for (let i = 0; i < 5; i++) {
      // window_ expects in<out; build manually: visible 0..(64+3i), out, back in at 84+2.6i
      const o = 64 + i * 3, inn = 82 + i * 2.6;
      const kk = keyframes({ 0: 'opacity:1;translate:0 0', [o]: 'opacity:1;translate:0 0', [o + 3]: 'opacity:0;translate:-24px 0', [inn]: 'opacity:0;translate:28px 0', [inn + 4]: 'opacity:1;translate:0 0', 100: 'opacity:1;translate:0 0' });
      css += kk.css;
      rows += `<div class="abs" style="left:${X}px;top:${Y0 + i * (h + gap)}px;${anim(kk, L)}">${crop(P + 'ds-snackbar-web.png', R.snack(i), W)}</div>`;
    }
    out.push({
      name: 'snackbars', w: 1030, h: 792, loop: L, posterAt: 0, css,
      html: stage({ dark: true, accent: ACC, ly: '50%', lw: '60%', lh: '60%' },
        dashed(X - 22, Y0 - 22, W + 44, 5 * h + 4 * gap + 44, 'rgba(255,255,255,.22)', 20) + rows),
    });
  }

  // =====================================================================
  // 7) The guideline site (3120x1800): cursor navigates the real doc pages.
  // =====================================================================
  {
    const L = 12, BW = 1240, BH = 800, BX = 160, BY = 50, s = BW / 2880, top = BY + 30;
    const pages = ['gl-getting-started', 'gl-logos', 'gl-typography', 'gl-colours'];
    const nav = (px, py) => [BX + px * s, top + py * s];
    let css = '', layers = '';
    const seg = 100 / pages.length;
    pages.forEach((p, i) => {
      const a = i * seg + 0.6, b = a + seg;
      let k;
      if (i === 0) k = keyframes({ 0: 'opacity:1', [seg + 0.6]: 'opacity:1', [seg + 2]: 'opacity:0', [99.2]: 'opacity:0', 100: 'opacity:1' });
      else k = keyframes({ 0: 'opacity:0', [a]: 'opacity:0', [a + 1.4]: 'opacity:1', [Math.min(100, b)]: 'opacity:1', [Math.min(100, b + 1.4)]: i === pages.length - 1 ? 'opacity:1' : 'opacity:0', 100: i === pages.length - 1 ? 'opacity:1' : 'opacity:0' });
      css += k.css;
      // slow drift down the page while it is shown
      const full = hAt(P + p + '.png', BW), vh = BH - 30, dist = Math.min(0, -(full - vh));
      const dd = Math.max(dist, -240); const ks = keyframes({ 0: 'translate:0 0', [a + seg * 0.12]: 'translate:0 0', [a + seg * 0.42]: `translate:0 ${dd}px`, [a + seg * 0.55]: `translate:0 ${dd}px`, [a + seg * 0.8]: 'translate:0 0', 100: 'translate:0 0' });
      css += ks.css;
      layers += `<div class="abs" style="inset:0;background:#fcfcfc;${anim(k, L, 'linear')}"><img src="${url(P + p + ".png")}" style="width:100%;${anim(ks, L, 'cubic-bezier(.55,.05,.35,1)')}"></div>`;
    });
    // nav items (y centres in source px): Brand identity 563 (getting started), Typography 655, Colour pallete 740, Introduction 328
    const [bx, by] = nav(470, 563), [tx, ty] = nav(430, 662), [cx, cy] = nav(440, 747), [ix, iy] = nav(450, 330);
    const cp = cursorPath([[0, 980, 640], [14, bx, by], [23, bx, by, true], [30, 900, 560], [40, tx, ty], [48, tx, ty, true], [56, 880, 600], [66, cx, cy], [73, cx, cy, true], [82, 900, 620], [92, ix, iy], [98, ix, iy, true], [100, 980, 640]], L);
    // page switches right after the clicks: 25,50,75 -> pages switch at seg boundaries (25/50/75) ~ clicks at 23/48/73/98
    out.push({
      name: 'guidelines', w: 3120, h: 1800, loop: L, posterAt: 0, css: css + cp.css,
      html: stage({ bg: LILAC, ly: '40%' },
        place({ x: BX, y: BY, w: BW }, `<div class="browser" style="width:${BW}px;--bar:30px;--r:14px"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">relevel.com/design</div><div style="width:39px"></div></div><div class="view" style="height:${BH - 30}px">${layers}</div></div>`) + cp.html),
    });
  }

  // =====================================================================
  // 9) Foundations bento (3120x1800): type, colour, logo, grid + phone in use.
  // =====================================================================
  {
    const L = 10;
    const tA = tile(60, 60, 700, 470, cap('Typography') + place({ x: 30, y: 52 }, crop(P + 'ds-type-scale.png', R.typeTop, 600)));
    const bW = 380, bs = bW / R.accent.w;
    const sw = [[2102, 210], [1722, 210], [2862, 594], [2482, 210]];
    const f = {}; sw.forEach(([sx, sy], i) => { const a = i * 25, b = a + 19; const st = `left:${20 + (sx - R.accent.x) * bs - 4}px;top:${112 + (sy - R.accent.y) * bs - 4}px;width:${300 * bs + 8}px;height:${352 * bs + 8}px`; f[a] = f[b] = st; }); f[100] = f[0];
    const kr = keyframes(f);
    const tB = tile(780, 60, 420, 470, cap('Colour') + `<div class="abs" style="left:20px;top:112px">${crop(P + 'ds-colours.png', R.accent, bW)}</div>` + ring(kr, L, { r: 8 }));
    const tD = tile(60, 550, 700, 290, cap('Logo') + place({ x: 30, y: 52 }, crop(P + 'gl-logos.png', R.wordmark, 640)));
    const tE = tile(780, 550, 420, 290, cap('Grid') + place({ x: 20, y: 70 }, crop(P + 'gl-grid.png', R.grid, 380)));
    const tC = tile(1220, 60, 280, 780, cap('In use', 22, 18) + place({ x: 22, y: 50 }, `<div style="width:236px;height:760px;border-radius:30px;overflow:hidden;box-shadow:var(--hair),var(--sh)">` + `<div style="height:100%;overflow:hidden"><img src="${url(P + "mw-jobs.png")}" class="m-scroll" style="width:100%;--dist:${-(hAt(P + 'mw-jobs.png', 236) - 760)}px;--d:${L}s"></div></div>`), { bg: '#E4DDF7' });
    out.push({ name: 'foundations', w: 3120, h: 1800, loop: L, posterAt: 0, css: kr.css, html: stage({ bg: LILAC, light: false }, tA + tB + tC + tD + tE) });
  }

  // =====================================================================
  // 11) Header strip (3120x458): desktop + mWeb header, cursor over nav.
  // =====================================================================
  {
    const L = 8, dW = 900, dH = (R.hdrDesk.h * dW) / R.hdrDesk.w, dX = 150, dY = (229 - dH) / 2;
    const mW = 340, mH = (R.hdrMweb.h * mW) / R.hdrMweb.w, mX = 1090, mY = (229 - mH) / 2;
    const k = dW / R.hdrDesk.w; // nav x positions in 4x source: Courses ~3970, Login ~4480, Register ~4890
    const px = (sx) => dX + (sx - R.hdrDesk.x) * k, py = dY + dH / 2;
    const cp = cursorPath([[0, 700, 190], [18, px(4080), py + 4], [30, px(4080), py + 4], [45, px(4490), py + 4], [56, px(4490), py + 4], [70, px(4890), py + 4, true], [84, px(4890), py + 4], [100, 700, 190]], L);
    out.push({
      name: 'header', w: 3120, h: 458, loop: L, posterAt: 0, css: cp.css,
      html: stage({ bg: LILAC, light: false },
        dashed(dX - 18, dY - 16, dW + 36, dH + 32) + dashed(mX - 18, mY - 16, mW + 36, mH + 32) +
        place({ x: dX, y: dY }, card(P + 'ds-header-full.png', R.hdrDesk, dW, { r: 10 })) +
        place({ x: mX, y: mY }, card(P + 'ds-header-full.png', R.hdrMweb, mW, { r: 10 })) + cp.html),
    });
  }

  // =====================================================================
  // 12) Buttons (2992x1800): live button cycles states; matrix highlights cell.
  // =====================================================================
  {
    const L = 9, MX = 500, MW = 940, crp = { x: 30, y: 90, w: 3520, h: 1960 }, ms = MW / crp.w, MH = crp.h * ms, MY = (900 - MH) / 2;
    const cols = { primary: 428, brand: 1448, alert: 2468 };
    const types = ['brand', 'primary', 'alert'];
    const BX = 70, BY = 420, BWd = 360, BHt = (240 * BWd) / 915;
    let css = '', big = '', chips = '';
    const ringF = {};
    types.forEach((t, i) => {
      const a = (i * 100) / 3, b = a + 100 / 3;
      const hovIn = a + 8, hovOut = a + 24;
      // default layer visible over [a,b]
      const kd = i === 0 ? keyframes({ 0: 'opacity:1', [b - 0.5]: 'opacity:1', [b + 0.8]: 'opacity:0', [99.2]: 'opacity:0', 100: 'opacity:1' }) : fade(a, b - 0.5, 1.2);
      const kh = fade(hovIn, hovOut, 1.5);
      css += kd.css + kh.css;
      big += `<div class="abs" style="inset:0;${anim(kd, L, 'linear')}">${crop(BTN(t, 'default'), BTN_R, BWd, { r: 9 })}</div><div class="abs" style="inset:0;${anim(kh, L, 'linear')}">${crop(BTN(t, 'hover'), BTN_R, BWd, { r: 9 })}</div>`;
      const cx = MX + (cols[t] - crp.x) * ms, cyD = MY + (276 - crp.y) * ms, cyH = MY + (412 - crp.y) * ms, w = 366 * ms, h = 96 * ms;
      const sD = `left:${cx - 4}px;top:${cyD - 4}px;width:${w + 8}px;height:${h + 8}px`, sH = `left:${cx - 4}px;top:${cyH - 4}px;width:${w + 8}px;height:${h + 8}px`;
      ringF[a] = sD; ringF[hovIn - 0.5] = sD; ringF[hovIn + 1.5] = sH; ringF[hovOut - 0.5] = sH; ringF[hovOut + 1.5] = sD; ringF[b - 2] = sD;
      const kc = window_(a + 0.5, b - 1.5, { from: 'opacity:0;translate:0 6px', to: 'opacity:1;translate:0 0', ease: 1.5 });
      const ks = fade(hovIn, hovOut, 1.5);
      css += kc.css + ks.css;
      const name = t[0].toUpperCase() + t.slice(1);
      chips += `<div class="abs" style="left:${BX}px;top:${BY - 56}px;${anim(kc, L)}">${pill(name + ' button', { dot: { brand: ACC, primary: '#3C4852', alert: '#EB5757' }[t] })}</div>`;
      chips += `<div class="abs" style="left:${BX + 150}px;top:${BY - 56}px;${anim(ks, L, 'linear')}">${pill('Hover', { bg: ACC, ink: '#fff' })}</div>`;
    });
    if (!ringF[0]) ringF[0] = ringF[Object.keys(ringF).sort((x, y) => x - y)[0]];
    ringF[100] = ringF[0];
    const kr = keyframes(ringF); css += kr.css;
    const pts = [];
    types.forEach((t, i) => { const a = (i * 100) / 3; pts.push([a + 4, BX + 250, BY + 140], [a + 9, BX + 220, BY + 30], [a + 16, BX + 230, BY + 34, true], [a + 24, BX + 236, BY + 30]); });
    const cp = cursorPath([[0, BX + 250, BY + 150], ...pts, [100, BX + 250, BY + 150]], L);
    out.push({
      name: 'buttons', w: 2992, h: 1800, loop: L, posterAt: 0.6, css: css + cp.css,
      html: stage({ bg: LILAC, lx: '22%', ly: '50%', lw: '40%', lh: '50%' },
        place({ x: MX, y: MY }, card(P + 'ds-buttons.png', crp, MW, { r: 18 })) + ring(kr, L, { r: 8 }) +
        dashed(BX - 30, BY - 90, BWd + 60, BHt + 150) +
        `<div class="abs" style="left:${BX}px;top:${BY}px;width:${BWd}px;height:${BHt}px;border-radius:14px;box-shadow:0 18px 40px -14px rgba(79,68,224,.35)">${big}</div>` + chips + cp.html),
    });
  }

  // =====================================================================
  // 13) Test cards (1492x1200): three real states stepped, drifting depths.
  // =====================================================================
  {
    const L = 8, W = 380, h = (716 * W) / 1088;
    const pos = [[70, 36], [196, 172], [322, 308]];
    const cards = pos.map(([x, y], i) => place({ x, y, z: 3 + i }, `<div class="m-drift" style="--d:${L}s;--amp:${-5 - i * 2}px;--ax:${3 + i}px;--dl:${-i * 2.2}s">` + card(P + 'ds-test-cards.png', R.test(i), W, { r: 14 }) + '</div>')).join('');
    out.push({ name: 'testcards', w: 1492, h: 1200, loop: L, posterAt: 0, html: stage({ bg: LILAC }, cards) });
  }

  // =====================================================================
  // 14) Controls (1494x1200): cursor walks radio states, flips the toggle.
  // =====================================================================
  {
    const L = 8, W = 470, s = W / 2416, X = 50, Y = 82;
    const cc = (i) => [X + (R.radio(i).x + 292) * s, Y + (400 + 112) * s];
    const TX = 560, TY1 = 230, TY2 = 330, TW = 130, th = (104 * TW) / 384;
    const on = fade(62, 96, 2);
    const cp = cursorPath([[0, 300, 520], [10, ...cc(0)], [22, ...cc(0)], [32, ...cc(1)], [42, ...cc(1)], [52, ...cc(2)], [56, ...cc(2), true], [62, TX + TW * 0.25, TY2 + th / 2, true], [74, TX + TW * 0.3, TY2 + th / 2 + 4], [100, 300, 520]], L);
    out.push({
      name: 'controls', w: 1494, h: 1200, loop: L, posterAt: 0, css: on.css + cp.css,
      html: stage({ bg: LILAC },
        place({ x: X, y: Y }, card(P + 'ds-controls.png', { x: 0, y: 0, w: 2416, h: 2248 }, W, { r: 18 })) +
        dashed(TX - 22, TY1 - 26, TW + 44, TY2 - TY1 + th + 52) +
        place({ x: TX, y: TY1 }, crop(P + 'ds-toggle-off.png', { x: 0, y: 0, w: 384, h: 104 }, TW, { r: 6 })) +
        place({ x: TX, y: TY2 }, crop(P + 'ds-toggle-on.png', { x: 0, y: 0, w: 384, h: 104 }, TW, { r: 6 })) +
        place({ x: TX, y: TY2 }, `<div style="${anim(on, L, 'linear')}">${crop(P + 'ds-toggle-off.png', { x: 0, y: 0, w: 384, h: 104 }, TW, { r: 6 })}</div>`) +
        cp.html),
    });
  }

  // =====================================================================
  // 15) Tone of voice (3120x1800): phone trio, real short CTA labels step out.
  // =====================================================================
  {
    const L = 10, PW = 290, sw = PW - 2 * PW * 0.039, k = sw / 720, top = PW * 0.135;
    const xs = [235, 635, 1035], ys = [150, 118, 150];
    const shots = [['mw-verified', { x: 230, y: 850, w: 262, h: 96 }], ['mw-round', { x: 48, y: 1524, w: 624, h: 96 }], ['mw-date-sheet', { x: 366, y: 1260, w: 306, h: 96 }]];
    let css = '', html = '';
    shots.forEach(([src, r], i) => {
      // round has a tall screen: scroll so its "Start Round" CTA comes into view
      const scroll = src === 'mw-round' ? true : undefined;
      html += place({ x: xs[i], y: ys[i], z: 2 }, `<div class="m-bob" style="--d:${L}s;--amp:-5px;--dl:${-i * 1.7}s">` + phone(P + src + '.png', { w: PW, scroll, d: L + 's' }) + '</div>');
      // chip: CTA at 1.35x, stepping out to the side of the phone
      const cw = r.w * k * 1.35;
      const inside = { x: xs[i] + PW * 0.039 + r.x * k, y: ys[i] + PW * 0.039 + top + r.y * k };
      const cx = i === 0 ? xs[i] - cw * 0.45 : i === 2 ? xs[i] + PW - cw * 0.55 : xs[i] + PW / 2 - cw / 2;
      const cy = i === 1 ? ys[i] + 560 : inside.y - 10;
      const o = 80 + i * 2.5, inn = 88 + i * 2.5;
      const kk = keyframes({ 0: 'opacity:1;scale:1', [o]: 'opacity:1;scale:1', [o + 2.5]: 'opacity:0;scale:.9', [inn]: 'opacity:0;scale:.9', [inn + 3]: 'opacity:1;scale:1', 100: 'opacity:1;scale:1' });
      css += kk.css;
      html += place({ x: cx, y: cy, z: 10 }, `<div style="${anim(kk, L)}"><div class="m-drift" style="--d:${L}s;--amp:-5px;--ax:${i % 2 ? -4 : 4}px;--dl:${-i * 2}s">` + card(P + src + '.png', r, cw, { r: 999, style: { 'box-shadow': '0 1px 2px rgba(16,17,20,.06),0 24px 48px -12px rgba(79,68,224,.45)' } }) + '</div></div>');
    });
    out.push({ name: 'tone', w: 3120, h: 1800, loop: L, posterAt: 0, css, html: stage({ bg: LILAC, ly: '55%' }, html) });
  }

  // =====================================================================
  // 16) Modals (3120x1800): Relevel web page; modal variants open in turn.
  // =====================================================================
  {
    const L = 10, BW = 1180, BH = 780, BX = 190, BY = 60, vH = BH - 30;
    const hdrH = (R.hdrDesk.h * BW) / R.hdrDesk.w;
    const cw = 228, ch = (R.course.h * cw) / R.course.w, gx = 22, gx0 = (BW - (4 * cw + 3 * gx)) / 2;
    const kinds = [R.course, R.courseEnrolled, R.course, R.courseEnrolled];
    const rowHtml = (y) => kinds.map((r, i) => `<div class="abs" style="left:${gx0 + i * (cw + gx)}px;top:${y}px">${card(P + 'ds-course-cards.png', r, cw, { r: 8, style: { 'box-shadow': 'var(--hair),0 8px 20px -10px rgba(16,17,20,.18)' } })}</div>`).join('');
    const page = `<div class="abs" style="inset:0;background:#fafafb">${crop(P + 'ds-header-full.png', R.hdrDesk, BW)}<div style="height:1px;background:rgba(16,17,20,.06)"></div>${rowHtml(hdrH + 44)}${rowHtml(hdrH + 44 + ch + 26)}</div>`;
    const seq = [['ds-modal-default', R.modal, 8, 28], ['ds-modal-submit', R.modal, 31, 51], ['ds-modal-done', R.modalTall, 54, 74], ['ds-modal-destructive', R.modal, 77, 95]];
    const ov = keyframes({ 0: 'opacity:0', 6: 'opacity:0', 9: 'opacity:1', 95: 'opacity:1', 98: 'opacity:0', 100: 'opacity:0' });
    let css = ov.css, mods = '';
    const MW = 470;
    const btn = []; // cursor click targets (approx: primary button bottom-right of modal)
    seq.forEach(([src, r, a, b]) => {
      const k = window_(a, b, { from: 'opacity:0;scale:.94;translate:0 14px', to: 'opacity:1;scale:1;translate:0 0', ease: 2.5 });
      css += k.css;
      const mh = (r.h * MW) / r.w, mx = (BW - MW) / 2, my = 30 + (vH - mh) / 2;
      mods += `<div class="abs" style="left:${mx}px;top:${my}px;${anim(k, L)}"><div style="border-radius:8px;overflow:hidden;box-shadow:0 30px 80px -20px rgba(16,17,20,.45)">${crop(P + src + '.png', r, MW)}</div></div>`;
      btn.push([b - 4, BX + mx + MW * 0.62, BY + 30 + my + mh * 0.8]);
    });
    const pts = [[0, 1000, 700], [5, 640, 500, true]];
    btn.forEach(([p, x, y]) => { pts.push([p - 8, x + 30, y + 40], [p, x, y, true]); });
    pts.push([100, 1000, 700]);
    const cp = cursorPath(pts, L);
    out.push({
      name: 'modals', w: 3120, h: 1800, loop: L, posterAt: 1.6, css: css + cp.css,
      html: stage({ bg: LILAC, ly: '40%' },
        place({ x: BX, y: BY, w: BW }, `<div class="browser" style="width:${BW}px;--bar:30px;--r:14px"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">relevel.com/courses</div><div style="width:39px"></div></div><div class="view" style="height:${vH}px">${page}<div class="abs" style="inset:0;background:rgba(60,72,82,.55);${anim(ov, L, 'linear')}"></div>${mods.replace(/top:(\d+(\.\d+)?)px/g, (m, v) => `top:${(+v - 30).toFixed(1)}px`)}</div></div>`) + cp.html),
    });
  }

  // =====================================================================
  // 17) Cards share one base (3120x1200): course, test, topic cards + tags.
  // =====================================================================
  {
    const L = 8, CW = 232, CH = (R.course.h * CW) / R.course.w, Y = (600 - CH) / 2;
    const hv = fade(18, 52, 3);
    const cp = cursorPath([[0, 300, 560], [14, 190, 330], [18, 190, 330], [52, 200, 340], [60, 600, 480], [74, 640, 470], [100, 300, 560]], L);
    const tw = 330, th = (716 * tw) / 1088;
    const html = stage({ bg: LILAC, light: false },
      dashed(50, Y - 24, 2 * CW + 64, CH + 48) +
      place({ x: 70, y: Y }, `<div style="position:relative">${card(P + 'ds-course-cards.png', R.course, CW, { r: 10 })}<div class="abs" style="inset:0;${anim(hv, L, 'linear')}">${card(P + 'ds-course-cards.png', R.courseHover, CW, { r: 10 })}</div></div>`) +
      place({ x: 70 + CW + 24, y: Y }, card(P + 'ds-course-cards.png', R.courseEnrolled, CW, { r: 10 })) +
      place({ x: 620, y: Y }, `<div class="m-bob" style="--d:${L}s;--amp:-5px">` + card(P + 'ds-test-cards.png', R.test(0), tw, { r: 12 }) + '</div>') +
      place({ x: 620, y: Y + th + 20 }, `<div class="m-bob" style="--d:${L}s;--amp:-4px;--dl:-3s">` + card(P + 'ds-topic-card.png', { x: 0, y: 0, w: 1088, h: 364 }, tw, { r: 10 }) + '</div>') +
      place({ x: 1000, y: Y }, `<div class="m-bob" style="--d:${L}s;--amp:-6px;--dl:-1.5s">` + card(P + 'ds-course-cards.png', R.tags, 480, { r: 12 }) + '</div>') +
      place({ x: 1000, y: Y + (R.tags.h * 480) / R.tags.w + 20 }, `<div class="m-bob" style="--d:${L}s;--amp:-4px;--dl:-5s">` + card(P + 'ds-course-cards.png', R.courseMweb, 300, { r: 12 }) + '</div>') +
      cp.html);
    out.push({ name: 'cards', w: 3120, h: 1200, loop: L, posterAt: 0, css: hv.css + cp.css, html });
  }

  // =====================================================================
  // 18) Type scale close-up (1557x1200, still) + 23 mobile version.
  // =====================================================================
  out.push({ name: 'typescale', w: 1558, h: 1200, html: stage({ bg: GREY }, place({ x: 69, y: 70 }, tile(0, 0, 640, 460, place({ x: 28, y: 28 }, crop(P + 'ds-type-scale.png', R.typeTop, 584)), { r: 22 }))) });
  out.push({ name: 'typescale-m', w: 686, h: 532, html: stage({ bg: GREY }, place({ x: 22, y: 22 }, tile(0, 0, 299, 222, place({ x: 14, y: 16 }, crop(P + 'ds-type-scale.png', R.typeTop, 271)), { r: 14 }))) });

  // =====================================================================
  // 19) Typography guideline page scrolling in a browser (1557x1200) + 24 still.
  // =====================================================================
  out.push({ name: 'typepage', w: 1558, h: 1200, loop: 10, posterAt: 0, html: stage({ bg: GREY }, place({ x: 49, y: 42 }, browser(P + 'gl-typography.png', { w: 680, h: 516, url: 'relevel.com/design/typography', scroll: true, d: '10s' }))) });
  out.push({ name: 'typepage-m', w: 686, h: 484, html: stage({ bg: GREY }, place({ x: 18, y: 18 }, browser(P + 'gl-typography.png', { w: 307, h: 206, url: 'relevel.com/design', bar: 22 }))) });

  // =====================================================================
  // 20) Colour palette (3120x1400): ring + token chip tour the 18 tokens.
  // =====================================================================
  {
    const L = 10, W = 1300, s = W / R.colours.w, X = 130, Y = (700 - R.colours.h * s) / 2;
    const sw = [[2102, 210, 'Purple'], [1722, 210, 'Green'], [2862, 594, 'Orange dark'], [96, 214, 'Primary'], [96, 904, 'Border medium']];
    const n = sw.length, f = {}; let css = '', chips = '';
    sw.forEach(([sx, sy, name], i) => {
      const l = X + (sx - R.colours.x) * s, t = Y + (sy - R.colours.y) * s, a = (i * 100) / n, b = a + 100 / n - 5;
      f[a] = f[b] = `left:${l - 6}px;top:${t - 6}px;width:${300 * s + 12}px;height:${352 * s + 12}px`;
      const k = pop(a + 2.5, b + 1); css += k.css;
      chips += `<div class="abs" style="left:${l + 300 * s / 2 - 70}px;top:${t + 352 * s / 2 - 15}px;width:140px;display:flex;justify-content:center;z-index:31;${anim(k, L)}">${pill(name, { bg: '#0b0b0c', ink: '#fff' })}</div>`;
    });
    f[100] = f[0]; const kr = keyframes(f); css += kr.css;
    out.push({ name: 'palette', w: 3120, h: 1400, posterAt: 1, // still: the page's video tag drops the slot's w-node id (grid span)
      loop: L, still: true, css, html: stage({ bg: GREY }, place({ x: X, y: Y }, card(P + 'ds-colours.png', R.colours, W, { r: 20 })) + ring(kr, L, { r: 12 }) + chips) });
  }
  // 25) mobile tall colours (686x1728, still)
  {
    const W = 299;
    const hM = (R.main.h * W) / R.main.w, hA = (R.accent.h * W) / R.accent.w, sm = 208, hS = (1672 * sm) / 1468;
    out.push({
      name: 'palette-m', w: 686, h: 1728,
      html: stage({ bg: GREY },
        place({ x: 22, y: 30 }, card(P + 'ds-colours.png', R.main, W, { r: 14 })) +
        place({ x: 22, y: 30 + hM + 20 }, card(P + 'ds-colours.png', R.accent, W, { r: 14 })) +
        place({ x: (343 - sm) / 2, y: 30 + hM + 20 + hA + 24 }, crop(P + 'ds-snackbar-mweb.png', { x: 0, y: 0, w: 1468, h: 1672 }, sm))),
    });
  }
  out.forEach((c) => { c.css = FIX + (c.css || ''); });
  return out;
};
