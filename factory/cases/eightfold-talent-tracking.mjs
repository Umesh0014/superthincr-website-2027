// Eightfold Talent Tracking (T3S): ATS desktop web app. Real screens from assets-src/eightfold-talent-tracking/
// (2880px-wide @2x captures of the shipped UI; ui-approval.png is 1x, ui-configuration.png is 4x).
import { stage, place, laptop, browser, card, screen, chip, cursorPath, keyframes, anim, url } from '../lib.mjs';

export const slug = 'eightfold-talent-tracking';
const A = 'assets-src/eightfold-talent-tracking/';
const S = {
  start: A + 'start-options.png', wizard: A + 'position-wizard.png', intake: A + 'intake-pending-approval.png',
  tpl: A + 'template-selection.png', dupRole: A + 'duplicate-from-role.png', dupModal: A + 'duplicate-modal.png',
  offer: A + 'offer-letter-variables.png', calc: A + 'calculated-variable.png',
  approvals: A + 'ui-approval-center.png', approvers1x: A + 'ui-approval.png', config: A + 'ui-configuration.png',
  comments: A + 'card-i31.png',
};
// Regions in source px
const R = {
  calcModal: { x: 407, y: 350, w: 2065, h: 1102 },
  testPanel: { x: 1800, y: 560, w: 600, h: 710 },
  dupModal: { x: 962, y: 350, w: 956, h: 1100 },
  startCards: { x: 770, y: 520, w: 1340, h: 1050 },
  approversCard: { x: 1250, y: 790, w: 1300, h: 660 },
  formula: { x: 425, y: 905, w: 1290, h: 135 },
  companies: { x: 1930, y: 900, w: 870, h: 300 },
  insights: { x: 1930, y: 640, w: 870, h: 220 },
  statusList: { x: 0, y: 560, w: 930, h: 1240 },
  stepper: { x: 60, y: 340, w: 2030, h: 185 },
  roleBtn: { x: 2290, y: 540, w: 520, h: 255 },
  configCard: { x: 1500, y: 1230, w: 2600, h: 2230 },
  tplList: { x: 40, y: 580, w: 910, h: 750 },
  tplPreview: { x: 1210, y: 600, w: 1410, h: 1040 },
  chain1x: { x: 150, y: 320, w: 1100, h: 510 },
  stepper1x: { x: 20, y: 185, w: 1400, h: 70 },
  comments: { x: 160, y: 168, w: 1174, h: 912 },
};
const BLUE = '#eaf1fb', GREY = '#f2f2ef';
const ACC = '#3b3bf5';

/** visible at frame 0, hidden between outP..inP, pops back in at inP (periodic). */
function blink(outP, inP, { from = 'opacity:0;translate:0 14px;scale:.94', to = 'opacity:1;translate:0 0;scale:1', ease = 4 } = {}) {
  return keyframes({ 0: to, [outP]: to, [outP + ease]: from, [inP]: from, [inP + ease]: to, 100: to });
}
/** accent outline box that hops between rectangles [[pct, x, y, w, h]] (absolute CSS px). */
function hopRing(stops, loop, { radius = 12, hide = [] } = {}) {
  const f = {};
  stops.forEach(([p, x, y, w, h, o = 1]) => { f[p] = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${o}`; });
  const k = keyframes(f);
  return { css: k.css + `.hop-${k.name}{position:absolute;z-index:30;border-radius:${radius}px;box-shadow:0 0 0 2px ${ACC},0 0 0 7px rgba(59,59,245,.14);pointer-events:none}`,
    html: `<div class="hop-${k.name}" style="animation:${k.name} ${loop}s cubic-bezier(.65,0,.35,1) infinite"></div>` };
}
const wrap = (k, loop, inner, origin = '50% 50%') => `<div style="${anim(k, loop)};transform-origin:${origin}">${inner}</div>`;

const baseCss = `
.stage{z-index:0}.stage>.grain{z-index:-1}
.bez{position:relative;background:#141519;border-radius:22px;padding:11px;box-shadow:inset 0 0 0 1.5px #34353b,inset 0 0 0 4px #0c0c0e,0 40px 90px -20px rgba(0,0,0,.7)}
.bez .scr{position:relative;overflow:hidden;border-radius:11px;background:#fff}
.bez .scr img{position:absolute;left:0;top:0;width:100%}
.gray img{filter:grayscale(1) contrast(.92) brightness(1.02)}
.bleed{border-radius:18px 0 0 0!important}
.cap{position:absolute;font:600 12px/1 Inter,system-ui,sans-serif;letter-spacing:.01em;color:rgba(16,17,20,.62);display:flex;align-items:center;gap:7px}
.cap b{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:var(--hair);font-size:10px;color:${ACC}}
.stepchip{position:absolute;display:flex;align-items:center;gap:9px;padding:9px 14px 9px 9px;border-radius:999px;background:rgba(20,21,26,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.12);color:#fff;font:600 13px/1 Inter,system-ui,sans-serif;white-space:nowrap}
.stepchip i{font-style:normal;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:${ACC};font-size:11px}
`;

export const comps = () => {
  const out = [];

  // ---------- HERO (overlay video in the dark hero, 900x413 CSS box) ----------
  {
    const L = 10, n = 4, f = 3;
    const shots = [S.start, S.wizard, S.approvals, S.calc];
    const labels = ['Start a position', 'Fill the intake form', 'Route it for approval', 'Build the offer letter'];
    let css = baseCss, scr = '', chips = '';
    const seq = (i, on, off) => {
      const a = i * 25, b = a + 25;
      if (i === 0) return { 0: on, [b - f]: on, [b]: off, [100 - f]: off, 100: on };
      if (i === n - 1) return { 0: off, [a - f]: off, [a]: on, [100 - f]: on, 100: off };
      return { 0: off, [a - f]: off, [a]: on, [b - f]: on, [b]: off, 100: off };
    };
    shots.forEach((src, i) => {
      const k = keyframes(seq(i, 'opacity:1', 'opacity:0'));
      const kc = keyframes(seq(i, 'opacity:1;translate:0 0', 'opacity:0;translate:0 8px'));
      css += k.css + kc.css;
      scr += `<img src="${url(src)}" style="animation:${k.name} ${L}s linear infinite">`;
      chips += `<div class="stepchip" style="left:118px;top:342px;z-index:40;animation:${kc.name} ${L}s cubic-bezier(.2,.7,.2,1) infinite"><i>${i + 1}</i>${labels[i]}</div>`;
    });
    // lid: x 80, screen width 880 CSS (=1760 device px, below the 2880 source)
    const ox = 80 + 11, oy = 30 + 11, k = 880 / 2880;
    const P = (x, y) => [ox + x * k, oy + y * k];
    const c1 = P(1830, 1133), c2 = P(1150, 430), c3 = P(1590, 606), c4 = P(1460, 963);
    const cp = cursorPath([[0, 760, 300], [16, c1[0], c1[1], true], [23, c1[0], c1[1]], [41, c2[0], c2[1], true], [48, c2[0], c2[1]], [66, c3[0], c3[1], true], [73, c3[0], c3[1]], [91, c4[0], c4[1], true], [96, c4[0], c4[1]], [100, 760, 300]], L);
    css += cp.css + `.bez .scr{height:600px}`;
    out.push({
      name: 'hero', w: 1800, h: 826, loop: L, posterAt: 0, css,
      html: stage({ bg: '#000', dark: true, light: false, grain: false },
        place({ x: 80, y: 30, w: 902 }, `<div class="bez"><div class="scr" style="background:#fff">${scr}</div></div>`) + chips + cp.html),
    });
  }

  // ---------- I5 about: three ways to start (589x401) ----------
  {
    const L = 8, w = 470, k = w / R.startCards.w, x0 = 60, y0 = 24;
    const P = (x, y) => [x0 + (x - R.startCards.x) * k, y0 + (y - R.startCards.y) * k];
    const b1 = P(1830, 1133), b2 = P(1840, 885);
    const row = (y1, y2) => [x0 + (790 - R.startCards.x) * k, y0 + (y1 - R.startCards.y) * k, (2010 - 790) * k, (y2 - y1) * k];
    const r1 = row(1028, 1238), r2 = row(780, 992);
    const cp = cursorPath([[0, 520, 370], [20, b1[0], b1[1], true], [45, b1[0], b1[1]], [62, b2[0], b2[1], true], [86, b2[0], b2[1]], [100, 520, 370]], L);
    const ring = hopRing([[0, ...r1, 0], [19, ...r1, 0], [22, ...r1, 1], [44, ...r1, 1], [50, ...r2, 0], [61, ...r2, 0], [64, ...r2, 1], [86, ...r2, 1], [92, ...r1, 0], [100, ...r1, 0]], L, { radius: 9 });
    out.push({
      name: 'i5-start', w: 1178, h: 802, loop: L, posterAt: 4, css: baseCss + cp.css + ring.css,
      html: stage({ bg: BLUE }, place({ x: x0, y: y0 }, card(S.start, R.startCards, w, { r: 16 })) + ring.html + cp.html),
    });
  }

  // ---------- I6 about: calculated variable + zoomed formula row (1200x818) ----------
  {
    const L = 8, w = 820, k = w / R.calcModal.w, x0 = 190, y0 = 160;
    const cw = 660, ck = cw / R.formula.w, cx = 110, cy = 562;
    const addVar = [cx + (1460 - R.formula.x) * ck, cy + (963 - R.formula.y) * ck];
    const addBtn = [x0 + (2350 - R.calcModal.x) * k, y0 + (1330 - R.calcModal.y) * k];
    const kc = blink(38, 54, { from: 'opacity:0;scale:.62;translate:120px -150px', to: 'opacity:1;scale:1;translate:0 0' });
    const cp = cursorPath([[0, 860, 720], [20, addVar[0], addVar[1], true], [34, addVar[0], addVar[1]], [62, addBtn[0], addBtn[1], true], [78, addBtn[0], addBtn[1]], [100, 860, 720]], L);
    out.push({
      name: 'i6-calc', w: 2400, h: 1636, loop: L, posterAt: 0, css: baseCss + kc.css + cp.css,
      html: stage({ bg: BLUE },
        place({ x: x0, y: y0 }, card(S.calc, R.calcModal, w, { r: 18 })) +
        place({ x: cx, y: cy, z: 5 }, wrap(kc, L, card(S.calc, R.formula, cw, { r: 16, ring: true }), '30% 0%')) + cp.html),
    });
  }

  // ---------- I7 about: laptop + pulled-out insight cards (1200x692) ----------
  {
    const L = 8, lw = 860, lx = 170, ly = 88;
    const lcdW = lw * 0.85 - lw * 0.029, k = lcdW / 2880, ox = lx + lw * 0.075 + lw * 0.0145, oy = ly + lw * 0.0145;
    const P = (x, y) => [ox + x * k, oy + y * k];
    const s2 = P(540, 432), ct = P(1580, 790);
    const cp = cursorPath([[0, 640, 560], [22, s2[0], s2[1], true], [40, s2[0], s2[1]], [62, ct[0], ct[1], true], [80, ct[0], ct[1]], [100, 640, 560]], L);
    out.push({
      name: 'i7-laptop', w: 2400, h: 1386, loop: L, posterAt: 0, css: baseCss + cp.css,
      html: stage({ bg: BLUE, ly: '42%' },
        place({ x: lx, y: ly, w: lw }, laptop(S.intake, { w: lw })) +
        place({ x: 52, y: 380, z: 6 }, `<div class="m-drift" style="--d:8s;--amp:-8px;--ax:4px">${card(S.wizard, R.companies, 290, { r: 16 })}</div>`) +
        place({ x: 846, y: 206, z: 6 }, `<div class="m-drift" style="--d:8s;--dl:-4s;--amp:-10px;--ax:-5px">${card(S.approvals, R.approversCard, 320, { r: 16 })}</div>`) + cp.html),
    });
  }

  // ---------- I24 wireframing: stepped greyscale screens (1170x675, still) ----------
  out.push({
    name: 'i24-wire', w: 2340, h: 1350, css: baseCss,
    html: stage({ bg: GREY },
      place({ x: 70, y: 52 }, `<div class="gray">${screen(S.tpl, { w: 500, r: 14 })}</div>`) +
      place({ x: 335, y: 172, z: 2 }, `<div class="gray">${screen(S.wizard, { w: 500, r: 14 })}</div>`) +
      place({ x: 600, y: 292, z: 3 }, `<div class="gray">${screen(S.offer, { w: 500, r: 14 })}</div>`)),
  });

  // ---------- I29 web app: layered windows (approvals base + duplicate modal + admin config) (1200x722) ----------
  {
    const L = 10, bw = 820, k = bw / 2880, bx = 64, by = 56;
    const P = (x, y) => [bx + x * k, by + 30 + y * k];
    const tab = P(540, 432), item = P(2200, 432);
    const km = blink(52, 66, { from: 'opacity:0;translate:28px 0;scale:.97', to: 'opacity:1;translate:0 0;scale:1' });
    const cp = cursorPath([[0, 600, 640], [20, tab[0], tab[1], true], [34, tab[0], tab[1]], [58, item[0], item[1], true], [72, item[0], item[1]], [100, 600, 640]], L);
    out.push({
      name: 'i29-layers', w: 2400, h: 1446, loop: L, posterAt: 0, css: baseCss + km.css + cp.css,
      html: stage({ bg: BLUE, lx: '45%' },
        place({ x: bx, y: by }, browser(S.intake, { w: bw, h: 560 })) +
        place({ x: 852, y: 44, z: 2 }, `<div class="m-drift" style="--d:10s;--amp:-7px;--ax:3px">${card(S.config, R.configCard, 286, { r: 16 })}</div>`) +
        place({ x: 690, y: 380, z: 4 }, wrap(km, L, card(S.approvals, R.approversCard, 440, { r: 18 }), '100% 50%')) + cp.html),
    });
  }

  // ---------- I30 approvers card (746x600, still) ----------
  {
    const w = 580, h = w * R.approversCard.h / R.approversCard.w;
    out.push({
      name: 'i30-approvers', w: 1494, h: 1202, css: baseCss,
      html: stage({ bg: BLUE }, place({ x: (746 - w) / 2, y: (600 - h) / 2 - 8 }, card(S.approvals, R.approversCard, w, { r: 20 })) +
        chip('Approves in sequence', { x: 452, y: 418, color: ACC })),
    });
  }
  // ---------- I31 comments card (746x600, still) ----------
  {
    const w = 540, h = w * R.comments.h / R.comments.w;
    out.push({
      name: 'i31-comments', w: 1494, h: 1202, css: baseCss,
      html: stage({ bg: BLUE }, place({ x: (747 - w) / 2, y: (600 - h) / 2 }, card(S.comments, R.comments, w, { r: 20 }))),
    });
  }

  // ---------- I33 position creation: laptop start options -> duplicate modal pops out (1200x692) ----------
  {
    const L = 10, lw = 820, lx = 74, ly = 104;
    const lcdW = lw * 0.85 - lw * 0.029, k = lcdW / 2880, ox = lx + lw * 0.075 + lw * 0.0145, oy = ly + lw * 0.0145;
    const btn = [ox + 1830 * k, oy + 1133 * k];
    const mw = 340, mk = mw / R.dupModal.w, mx = 770, my = 118;
    const mbtn = [mx + (1700 - R.dupModal.x) * mk, my + (1330 - R.dupModal.y) * mk];
    const km = blink(32, 60, { from: 'opacity:0;scale:.6;translate:-200px 120px', to: 'opacity:1;scale:1;translate:0 0' });
    const cp = cursorPath([[0, 980, 640], [16, mbtn[0], mbtn[1], true], [30, mbtn[0], mbtn[1]], [50, btn[0], btn[1], true], [60, btn[0], btn[1]], [84, 980, 640], [100, 980, 640]], L);
    out.push({
      name: 'i33-start', w: 2400, h: 1386, loop: L, posterAt: 0, css: baseCss + km.css + cp.css,
      html: stage({ bg: BLUE, lx: '40%' },
        place({ x: lx, y: ly, w: lw }, laptop(S.start, { w: lw })) +
        place({ x: mx, y: my, z: 5 }, wrap(km, L, card(S.dupModal, R.dupModal, mw, { r: 18 }), '0% 80%')) + cp.html),
    });
  }

  // ---------- I34 template list + preview (778x600, still) ----------
  out.push({
    name: 'i34-templates', w: 1558, h: 1200, css: baseCss,
    html: stage({ bg: BLUE },
      place({ x: 50, y: 62 }, card(S.tpl, R.tplList, 380, { r: 16 })) +
      place({ x: 290, y: 214, z: 3 }, card(S.tpl, R.tplPreview, 440, { r: 18 }))),
  });

  // ---------- I35 duplicate modal: sweep through what gets copied, then confirm (779x600) ----------
  {
    const L = 8, w = 400, k = w / R.dupModal.w, x0 = 190, y0 = 70;
    const rows = [664, 742, 820, 897, 975, 1053, 1131, 1209].map((y) => y0 + (y - R.dupModal.y) * k);
    const bx = x0 + 6, bw = 250, bh = 30;
    const f = {}; rows.forEach((y, i) => { const p = 2 + i * 7.5; f[p] = `top:${y - bh / 2}px;opacity:1`; f[p + 5] = `top:${y - bh / 2}px;opacity:1`; });
    f[0] = `top:${rows[0] - bh / 2}px;opacity:1`; f[64] = `top:${rows[7] - bh / 2}px;opacity:0`; f[96] = `top:${rows[0] - bh / 2}px;opacity:0`; f[100] = `top:${rows[0] - bh / 2}px;opacity:1`;
    const kb = keyframes(f);
    const btn = [x0 + (1660 - R.dupModal.x) * k, y0 + (1330 - R.dupModal.y) * k];
    const cp = cursorPath([[0, 660, 560], [60, 660, 560], [74, btn[0], btn[1], true], [88, btn[0], btn[1]], [100, 660, 560]], L);
    out.push({
      name: 'i35-duplicate', w: 1558, h: 1200, loop: L, posterAt: 0, css: baseCss + kb.css + cp.css +
        `.sweep{position:absolute;left:${bx}px;width:${bw}px;height:${bh}px;border-radius:8px;background:rgba(59,59,245,.08);box-shadow:0 0 0 1.5px rgba(59,59,245,.45);z-index:10;animation:${kb.name} ${L}s cubic-bezier(.65,0,.35,1) infinite}`,
      html: stage({ bg: BLUE }, place({ x: x0, y: y0 }, card(S.dupModal, R.dupModal, w, { r: 20 })) + '<div class="sweep"></div>' + cp.html),
    });
  }

  // ---------- I36 three ways to start: carousel, the front window rotates every 3 s (1200x692) ----------
  {
    const L = 9, w = 600, h = w * 1800 / 2880 + 30, cyc = h / 2 + 150;
    const trio = [[S.tpl, 'From a template'], [S.dupRole, 'Duplicate a past role'], [S.wizard, 'Build it from scratch']];
    // slot 0 = front/centre, 1 = right, 2 = left
    const pos = [
      `left:${600 - w / 2}px;top:${cyc - h / 2}px;scale:1;z-index:3;filter:blur(0px);opacity:1`,
      `left:${1140 - w / 2 - w * 0.37}px;top:${cyc - h / 2 + 10}px;scale:.74;z-index:1;filter:blur(.6px);opacity:.9`,
      `left:${60 - w / 2 + w * 0.37}px;top:${cyc - h / 2 + 10}px;scale:.74;z-index:1;filter:blur(.6px);opacity:.9`,
    ];
    let css = baseCss, html = '';
    const ph = 100 / 3, hold = ph - 7;
    trio.forEach(([src, lab], i) => {
      const f = {};
      for (let p = 0; p < 3; p++) { const sl = (i - p + 3) % 3; f[+(p * ph).toFixed(2)] = pos[sl]; f[+(p * ph + hold).toFixed(2)] = pos[sl]; }
      f[100] = pos[i % 3];
      const kk = keyframes(f);
      const lf = {}; for (let p = 0; p < 3; p++) { const on = (i - p + 3) % 3 === 0; const v = on ? 'opacity:1;translate:0 0' : 'opacity:0;translate:0 8px'; lf[+(p * ph).toFixed(2) + (p ? 2 : 0)] = v; lf[+(p * ph + hold).toFixed(2)] = v; }
      lf[0] = i === 0 ? 'opacity:1;translate:0 0' : 'opacity:0;translate:0 8px'; lf[100] = lf[0];
      const kl = keyframes(lf);
      css += kk.css + kl.css;
      html += `<div class="abs" style="width:${w}px;animation:${kk.name} ${L}s cubic-bezier(.65,0,.35,1) infinite">${browser(src, { w })}</div>`;
      html += `<div class="cap" style="left:${600 - 90}px;width:180px;justify-content:center;top:${cyc - h / 2 - 34}px;animation:${kl.name} ${L}s ease infinite"><b>${i + 1}</b>${lab}</div>`;
    });
    out.push({ name: 'i36-trio', w: 2400, h: 1386, loop: L, posterAt: 0, css, html: stage({ bg: BLUE }, html) });
  }

  // ---------- I37 wizard + zoomed stepper callout (five optional steps) (1200x692) ----------
  {
    const L = 8, sw = 900, sx = 60, sy = 54;
    const cw = 820, ck = cw / R.stepper.w, cx = 322, cy = 478;
    const xs = [125, 535, 990, 1395, 1825].map((x) => cx + (x - R.stepper.x) * ck), yy = cy + (432 - R.stepper.y) * ck, d = 50;
    const f = {}; xs.forEach((x, i) => { const p = i * 20; f[p] = `left:${x - d / 2}px`; f[p + 14] = `left:${x - d / 2}px`; }); f[100] = `left:${xs[0] - d / 2}px`;
    const kr = keyframes(f);
    out.push({
      name: 'i37-steps', w: 2400, h: 1386, loop: L, posterAt: 0,
      css: baseCss + kr.css + `.stepring{position:absolute;z-index:30;top:${yy - d / 2}px;width:${d}px;height:${d}px;border-radius:50%;box-shadow:0 0 0 2px ${ACC},0 0 0 8px rgba(59,59,245,.14);animation:${kr.name} ${L}s cubic-bezier(.65,0,.35,1) infinite}`,
      html: stage({ bg: BLUE, lx: '35%', ly: '35%' },
        place({ x: sx, y: sy }, screen(S.wizard, { w: sw, r: 16 })) +
        place({ x: cx, y: cy, z: 5 }, card(S.wizard, R.stepper, cw, { r: 18, ring: true })) + '<div class="stepring"></div>'),
    });
  }

  // ---------- I39 approval center: edge-bleed, cursor walks the queue (1200x692) ----------
  {
    const L = 9, w = 1150, k = w / 2880, x0 = 110, y0 = 88;
    const box = (y1, y2) => [x0 + 40 * k, y0 + y1 * k, 890 * k, (y2 - y1) * k];
    const b1 = box(590, 800), b2 = box(900, 1110), b3 = box(1205, 1470);
    const ring = hopRing([[0, ...b1], [28, ...b1], [33, ...b2], [61, ...b2], [66, ...b3], [94, ...b3], [100, ...b1]], L, { radius: 10 });
    const c = (b) => [b[0] + b[2] * 0.55, b[1] + b[3] * 0.55];
    const [p1, p2, p3] = [c(b1), c(b2), c(b3)];
    const cp = cursorPath([[0, p1[0], p1[1]], [27, p2[0] + 30, p2[1] + 10], [31, p2[0], p2[1], true], [60, p3[0] + 30, p3[1] + 10], [64, p3[0], p3[1], true], [93, p1[0] + 30, p1[1] + 10], [97, p1[0], p1[1], true], [100, p1[0], p1[1]]], L);
    out.push({
      name: 'i39-approvals', w: 2400, h: 1386, loop: L, posterAt: 0, css: baseCss + ring.css + cp.css,
      html: stage({ bg: GREY, lx: '30%' }, place({ x: x0, y: y0 }, `<div class="screen bleed" style="width:${w}px">${`<img src="${url(S.approvals)}">`}</div>`) + ring.html + cp.html),
    });
  }

  // ---------- I40 status list + pulled-out status badges (778x600, still) ----------
  {
    const w = 330, k = w / R.statusList.w, x0 = 150, y0 = 72;
    const badge = (bx1, by1, bx2, by2, y) => place({ x: 436, y, z: 4 }, card(S.approvals, { x: bx1, y: by1, w: bx2 - bx1, h: by2 - by1 }, (bx2 - bx1) * 0.5 + 0, { r: 10 }));
    out.push({
      name: 'i40-status', w: 1558, h: 1200, css: baseCss,
      html: stage({ bg: GREY },
        place({ x: x0, y: y0 }, card(S.approvals, R.statusList, w, { r: 18 })) +
        badge(140, 920, 420, 990, 180) + badge(140, 1255, 310, 1320, 298) + badge(140, 1585, 390, 1650, 414)),
    });
  }

  // ---------- I41 approver chain (1x source, shown 1:1) + stepper (779x600, still) ----------
  out.push({
    name: 'i41-chain', w: 1558, h: 1200, css: baseCss,
    html: stage({ bg: GREY },
      place({ x: 60, y: 126, z: 2 }, card(S.approvers1x, R.stepper1x, 660, { r: 14 })) +
      place({ x: 115, y: 214 }, card(S.approvers1x, R.chain1x, 550, { r: 18 }))),
  });

  // ---------- I42 offer letter + calculated variable modal (1200x692) ----------
  {
    const L = 10, bw = 840, k = bw / 2880, bx = 60, by = 48;
    const P = (x, y) => [bx + x * k, by + 30 + y * k];
    const vars = P(2180, 770);
    const km = blink(42, 64, { from: 'opacity:0;translate:0 24px;scale:.96', to: 'opacity:1;translate:0 0;scale:1' });
    const cp = cursorPath([[0, 640, 660], [26, 640, 660], [58, vars[0], vars[1], true], [70, vars[0], vars[1]], [100, 640, 660]], L);
    out.push({
      name: 'i42-offer', w: 2400, h: 1386, loop: L, posterAt: 0, css: baseCss + km.css + cp.css,
      html: stage({ bg: GREY, lx: '40%' },
        place({ x: bx, y: by }, browser(S.offer, { w: bw })) +
        place({ x: 610, y: 352, z: 4 }, wrap(km, L, card(S.calc, R.calcModal, 530, { r: 18 }), '80% 0%')) + cp.html),
    });
  }

  // ---------- I43 comment in place: approval center + comments card pops after the Comments tab (1200x692) ----------
  {
    const L = 9, bw = 820, k = bw / 2880, bx = 60, by = 56;
    const P = (x, y) => [bx + x * k, by + 30 + y * k];
    const tab = P(2160, 606), item = P(300, 1000);
    const kc = blink(30, 56, { from: 'opacity:0;translate:30px 0;scale:.96', to: 'opacity:1;translate:0 0;scale:1' });
    const cp = cursorPath([[0, 640, 640], [16, item[0], item[1], true], [36, item[0], item[1]], [52, tab[0], tab[1], true], [64, tab[0], tab[1]], [88, 640, 640], [100, 640, 640]], L);
    out.push({
      name: 'i43-comments', w: 2400, h: 1386, loop: L, posterAt: 0, css: baseCss + kc.css + cp.css,
      html: stage({ bg: GREY, lx: '40%' },
        place({ x: bx, y: by }, browser(S.approvals, { w: bw })) +
        place({ x: 726, y: 236, z: 5 }, wrap(kc, L, card(S.comments, R.comments, 410, { r: 20 }), '0% 30%')) + cp.html),
    });
  }
  return out;
};
