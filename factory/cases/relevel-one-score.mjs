// Relevel: One score (test-based hiring). Real mobile-web screens from the "Relevel: Mobile Web" canvas,
// rendered at 3x by /tmp/rlos/render.mjs (names/emails/phones swapped, people photos blurred) into assets-src/relevel-one-score/.
// Tints: lilac #EFEBFA, peach #FBEDE3 for score moments, accent #4F44E0.
import { stage, place, phone, card, crop, chip, keyframes, window_, cursorPath, anim, hAt, url } from '../lib.mjs';

export const slug = 'relevel-one-score';
const A = 'assets-src/relevel-one-score/';
const S = (id) => A + id + '.png';
const LILAC = '#EFEBFA', PEACH = '#FBEDE3', ACC = '#4F44E0', GREEN = '#12B76A';
const SB = 72; // Android status bar height in source px (hidden; the phone frame draws its own)

// Source regions (px in the 1080-wide renders)
const R = {
  scoreBox: { x: 60, y: 697, w: 960, h: 542 },      // 112: 970/1000 + percentile
  skills: { x: 60, y: 2040, w: 960, h: 800 },       // 112: skills and areas of knowledge
  createProfile: { x: 60, y: 1300, w: 960, h: 552 },// 112: Create profile card
  notQual: { x: 60, y: 700, w: 960, h: 512 },       // 114: 200/1000 not qualified
  course: { x: 60, y: 1478, w: 960, h: 534 },       // 114: take the course card
  dates: { x: 60, y: 980, w: 960, h: 436 },         // 64: date grid
  times: { x: 60, y: 1730, w: 700, h: 142 },        // 64: time chips
  stepper: { x: 40, y: 760, w: 1000, h: 200 },      // 121: book -> test -> profile -> interviews
  round: { x: 60, y: 1500, w: 960, h: 596 },        // 121: Prove your aptitude round card
  track: { x: 72, y: 888, w: 936, h: 806 },         // 36: Business Development Test card
  badge: { x: 60, y: 622, w: 960, h: 232 },         // 144: Relevel score badge
  mock: { x: 60, y: 810, w: 960, h: 910 },          // 119: mini mock score
  stars: { x: 40, y: 1110, w: 720, h: 140 },        // 134: rating stars
};

// visible at 0 (poster), pops out between a..b (in %), back in after b
let _d = 0;
function dip(a, b, { from = 'opacity:0;translate:0 10px;scale:.94', to = 'opacity:1;translate:0 0;scale:1', e = 4 } = {}) {
  return keyframes({ 0: to, [a]: to, [a + e]: from, [b - e]: from, [b]: to, 100: to }, 'dip' + ++_d);
}
const av = (k, loop, easing = 'cubic-bezier(.2,.7,.2,1)') => `${k.name} ${loop}s ${easing} infinite`;
const wrap = (k, loop, inner, extra = '') => `<div style="${anim(k, loop)};${extra}">${inner}</div>`;
const bob = (inner, d, amp = -6, dl = 0) => `<div class="m-bob" style="--d:${d}s;--amp:${amp}px;--dl:${dl}s">${inner}</div>`;
const P = (id, o = {}) => phone(S(id), { skipTop: id === 144 || id === 145 ? 0 : SB, ...o });
const glassChip = (text, x, y, k, loop, o = {}) => chip(text, { x, y, glass: o.glass ?? false, color: o.color, dot: o.dot, style: { animation: k ? av(k, loop) : undefined, 'font-size': o.fs, ...(o.style || {}) } });
const caption = (t, x, y, w) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;text-align:center;font:600 13px/1 Inter;color:rgba(16,17,20,.55);letter-spacing:.01em">${t}</div>`;

export const comps = () => {
  const out = [];

  // ---------- 1. Hero card (1962x824): book a slot -> take the test -> score, phones bleed bottom, chips orbit ----------
  {
    const L = 10;
    const k1 = dip(40, 58), k2 = dip(48, 66), k3 = dip(56, 74);
    out.push({
      name: 'hero', w: 1962, h: 824, loop: L, crf: 23,
      css: k1.css + k2.css + k3.css,
      html: stage({ bg: LILAC, ly: '30%', lw: '55%', lh: '70%' },
        place({ x: 196, y: 74 }, bob(P(64, { w: 190, scroll: -60, d: L + 's' }), 5, -5)) +
        place({ x: 396, y: 44 }, bob(P(121, { w: 190, scroll: -420, d: L + 's', dl: '-1s' }), 5, -5, -1.6)) +
        place({ x: 596, y: 74 }, bob(P(112, { w: 190, scroll: -380, d: L + 's', dl: '-2s' }), 5, -5, -3.2)) +
        glassChip('Slot booked · 10:00 AM', 48, 150, k1, L, { color: ACC }) +
        place({ x: 752, y: 112, z: 10 }, wrap(k2, L, card(S(112), R.scoreBox, 206, { r: 14 }))) +
        glassChip('Profile live for recruiters', 730, 250, k3, L, { color: GREEN }) +
        glassChip('Round 1 · Prove your aptitude', 70, 300, k2, L, { color: '#f5a524' }))
    });
  }

  // ---------- 5. Choose a track (1552x1200): phone scrolls the tracks, the chosen track card pops out ----------
  {
    const L = 8; const k = dip(60, 80), k2 = dip(66, 86);
    out.push({
      name: 'track', w: 1552, h: 1200, loop: L, css: k.css + k2.css,
      html: stage({ bg: LILAC, lx: '40%', ly: '40%' },
        place({ x: 120, y: 64 }, bob(P(36, { w: 260, scroll: -520, d: L + 's' }), 8, -6)) +
        place({ x: 360, y: 168, z: 5 }, wrap(k, L, card(S(36), R.track, 330, { r: 18, ring: true }), 'transform-origin:10% 40%')) +
        glassChip('One free test per job track', 418, 480, k2, L, { color: ACC }))
    });
  }

  // ---------- 6. Score ring close-up (1552x1200, peach) ----------
  {
    const L = 8; const k1 = dip(55, 75), k2 = dip(62, 82);
    out.push({
      name: 'score', w: 1552, h: 1200, loop: L, css: k1.css + k2.css,
      html: stage({ bg: PEACH, ly: '46%', lw: '50%', lh: '45%' },
        place({ x: 118, y: 150 }, bob(card(S(112), R.scoreBox, 540, { r: 22 }), 8, -6)) +
        glassChip('Cut-off · 500 / 1000', 96, 112, k1, L, { color: '#f5a524', fs: '14px' }) +
        glassChip('Profile goes to 800+ hiring partners', 400, 452, k2, L, { color: GREEN, fs: '14px' }))
    });
  }

  // ---------- 7. Slot booking (2340x1350): phone + zoomed date/time callouts, cursor picks a slot ----------
  {
    const L = 10; const kk = 480 / 960; // callout scale
    const cx = 600, cy = 150, tx = 600, ty = 412;
    // Sat 19 cell in the date crop, 10:00 AM chip in the time crop
    const sat = { x: cx + (396 - 60) * kk, y: cy + (1225 - 980) * kk, w: 288 * kk, h: 190 * kk };
    const am = { x: tx + (60 - 60) * kk, y: ty + (1736 - 1730) * kk, w: 342 * kk, h: 134 * kk };
    const cp = cursorPath([[0, 980, 560], [14, 980, 560], [28, sat.x + sat.w / 2, sat.y + sat.h / 2, true], [44, sat.x + sat.w / 2, sat.y + sat.h / 2], [58, am.x + am.w * .55, am.y + am.h / 2, true], [74, am.x + am.w * .55, am.y + am.h / 2], [92, 980, 560], [100, 980, 560]], L);
    const hs = keyframes({ 0: 'opacity:1', 8: 'opacity:1', 12: 'opacity:0', 28: 'opacity:0', 30: 'opacity:1', 100: 'opacity:1' });
    const toast = dip(6, 64);
    const box = (r) => `<div class="abs" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;border-radius:8px;border:2.5px solid ${ACC};background:rgba(79,68,224,.12);z-index:12;animation:${av(hs, L, 'linear')}"></div>`;
    out.push({
      name: 'slot', w: 2340, h: 1350, loop: L, css: cp.css + hs.css + toast.css,
      html: stage({ bg: LILAC, lx: '35%', ly: '45%' },
        place({ x: 210, y: 46 }, bob(P(64, { w: 300 }), 10, -6)) +
        place({ x: cx, y: cy, z: 6 }, card(S(64), R.dates, 480, { r: 18 })) +
        place({ x: tx, y: ty, z: 6 }, card(S(64), R.times, 700 * kk, { r: 16 })) +
        box(sat) +
        glassChip('Slot booked · Sat 19, 10:00 AM', 600, 520, toast, L, { color: GREEN, fs: '14px' }) +
        cp.html)
    });
  }

  // ---------- 9/10. Test flow (2340x1350): node flow lights up step by step, phone shows each step ----------
  {
    const L = 12;
    const steps = [ // id, label, center x,y, lit at %
      ['A', 'Choose a track', 520, 112, 10], ['B', 'Book a slot', 735, 112, 24], ['C', 'Take the test', 950, 112, 38],
      ['D', 'Score out of 1000', 950, 236, 52], ['E', '500+ · Qualified', 1010, 360, 64], ['F', 'Profile to 800+ recruiters', 1010, 476, 74], ['I', '~5 interviews', 1010, 592, 84],
      ['G', 'Below 500', 760, 360, -1], ['H', 'Course to crack the test', 760, 476, -1], ['J', 'Retake', 760, 592, -1]];
    const pos = Object.fromEntries(steps.map((s) => [s[0], s]));
    const edges = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'E'], ['E', 'F'], ['F', 'I'], ['D', 'G'], ['G', 'H'], ['H', 'J']];
    let css = '', svg = '', nodes = '';
    const litK = (p) => keyframes({ 0: 'opacity:1', 6: 'opacity:1', 8.5: 'opacity:0', [p - 0.01]: 'opacity:0', [p + 2]: 'opacity:1', 100: 'opacity:1' });
    for (const [a, b] of edges) {
      const A1 = pos[a], B1 = pos[b];
      const mid = (A1[3] + B1[3]) / 2;
      const d = A1[2] === B1[2] || A1[3] === B1[3] ? `M${A1[2]} ${A1[3]} L${B1[2]} ${B1[3]}` : `M${A1[2]} ${A1[3]} L${A1[2]} ${mid} L${B1[2]} ${mid} L${B1[2]} ${B1[3]}`;
      svg += `<path d="${d}" stroke="rgba(16,17,20,.16)" stroke-width="1.5" fill="none" stroke-dasharray="${B1[4] < 0 ? '4 4' : '0'}"/>`;
      if (B1[4] > 0) { const k = litK(B1[4] - 1); css += k.css; svg += `<path d="${d}" stroke="${ACC}" stroke-width="2.5" fill="none" style="animation:${av(k, L, 'linear')}"/>`; }
    }
    for (const [id, t, x, y, p] of steps) {
      const base = `position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);white-space:nowrap;padding:11px 18px;border-radius:999px;font:600 14px/1 Inter;`;
      nodes += `<div style="${base}background:#fff;color:${p < 0 ? 'rgba(16,17,20,.55)' : '#0b0b0c'};box-shadow:var(--hair),var(--sh);z-index:3">${t}</div>`;
      if (p > 0) { const k = litK(p); css += k.css; nodes += `<div style="${base}background:${ACC};color:#fff;box-shadow:0 8px 24px -6px rgba(79,68,224,.55);z-index:4;animation:${av(k, L, 'linear')}">${t}</div>`; }
    }
    // phone with crossfading screens per step
    const pw = 270, top = pw * 0.135, sw = pw - 2 * pw * 0.039, kpx = sw / 1080;
    const seq = [[36, 10, 24], [64, 24, 38], [121, 38, 52], [112, 52, 66]];
    let layers = '';
    for (const [id, a, b] of seq) {
      const k = keyframes({ 0: 'opacity:0', [a - 1.5]: 'opacity:0', [a]: 'opacity:1', [b]: 'opacity:1', [b + 1.5]: 'opacity:0', 100: 'opacity:0' }); css += k.css;
      layers += `<div class="content" style="--top:${top}px;z-index:2;background:#fff;animation:${av(k, L, 'linear')}"><img src="${url(S(id))}" style="margin-top:${-SB * kpx}px"></div>`;
    }
    const tag = (t, x, y) => `<div class="abs" style="left:${x}px;top:${y}px;font:600 12px/1 Inter;letter-spacing:.04em;text-transform:uppercase;color:rgba(16,17,20,.45)">${t}</div>`;
    out.push({
      name: 'flow', w: 2340, h: 1350, loop: L, css,
      html: stage({ bg: LILAC, lx: '28%', ly: '50%', lw: '45%' },
        place({ x: 92, y: 58 }, P(144, { w: pw, extra: layers })) +
        `<svg class="abs" style="left:0;top:0;z-index:2" width="1170" height="675">${svg}</svg>` + nodes +
        tag('Qualified', 1070, 312) + tag('Not yet', 660, 312))
    });
  }

  // ---------- 11. Wireframing / hardest steps (3120x1800): three tilted phones, top-crop edge-bleed ----------
  {
    const L = 10;
    const ph = (id, x, y, o) => place({ x, y, rot: -12, origin: '50% 0' }, P(id, { w: 450, ...o }));
    out.push({
      name: 'steps', w: 3120, h: 1800, loop: L, crf: 23,
      html: stage({ bg: LILAC, ly: '35%', lw: '70%', lh: '60%' },
        ph(64, 90, 290, { scroll: -90, d: L + 's' }) +
        ph(121, 545, 200, { scroll: -900, d: L + 's', dl: '-1s' }) +
        ph(112, 1000, 290, { scroll: -820, d: L + 's', dl: '-2s' }) +
        chip('1 · Slot booking', { x: 90, y: 170, color: ACC, style: { 'font-size': '22px', padding: '15px 24px', gap: '10px' } }) +
        chip('2 · The live test', { x: 560, y: 80, color: '#f5a524', style: { 'font-size': '22px', padding: '15px 24px', gap: '10px' } }) +
        chip('3 · Qualified or not', { x: 1010, y: 170, color: GREEN, style: { 'font-size': '22px', padding: '15px 24px', gap: '10px' } }))
    });
  }

  // ---------- 14. Test day (1552x1200): phone + chips from the same screen ----------
  {
    const L = 8; const k1 = dip(50, 70), k2 = dip(58, 78), k3 = dip(64, 84);
    out.push({
      name: 'testday', w: 1552, h: 1200, loop: L, css: k1.css + k2.css + k3.css,
      html: stage({ bg: LILAC, ly: '42%' },
        place({ x: 258, y: 58 }, bob(P(121, { w: 260, scroll: -560, d: L + 's' }), 8, -6)) +
        place({ x: 40, y: 170, z: 6 }, wrap(k1, L, card(S(121), R.stepper, 330, { r: 16 }))) +
        place({ x: 440, y: 330, z: 6 }, wrap(k2, L, card(S(121), R.round, 300, { r: 16 }))) +
        glassChip('Phase I · 350 marks', 506, 130, k3, L, { color: ACC }))
    });
  }

  // ---------- 15. Practice (1552x1200): mini mock score close-up + cursor ----------
  {
    const L = 8; const w = 400, k = w / 960, x0 = 188, y0 = 110;
    const btn = { x: x0 + (540 - 60) * k, y: y0 + (1602 - 810) * k };
    const cp = cursorPath([[0, 640, 520], [20, 640, 520], [45, btn.x + 20, btn.y, true], [70, btn.x + 20, btn.y], [100, 640, 520]], L);
    const kc = dip(8, 40);
    out.push({
      name: 'practice', w: 1552, h: 1200, loop: L, css: cp.css + kc.css,
      html: stage({ bg: LILAC, ly: '45%' },
        place({ x: x0, y: y0 }, card(S(119), R.mock, w, { r: 24 })) +
        glassChip('Mini mock before the real test', 470, 86, kc, L, { color: '#f5a524' }) + cp.html)
    });
  }

  // ---------- 16. Isometric field of all mobile screens (2340x1350), slow marquee ----------
  {
    const L = 20; const ids = [112, 36, 64, 121, 144, 149, 119, 114, 134, 164, 60, 116, 65, 120, 146, 115];
    const cw = 150, gap = 18, ch = 325; // each tile shows the top of the screen
    const tile = (id) => `<div style="width:${cw}px;height:${ch}px;margin-bottom:${gap}px;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(16,17,20,.06),0 10px 24px -12px rgba(16,17,20,.18)"><img src="${url(S(id))}" style="width:100%;margin-top:${-SB * cw / 1080}px"></div>`;
    const set = ch + gap;
    let cols = '';
    const NC = 12;
    for (let c = 0; c < NC; c++) {
      const list = [0, 1, 2, 3].map((r) => ids[(c * 3 + r * 5) % ids.length]);
      const col = [...list, ...list, ...list].map(tile).join('');
      cols += `<div class="m-marquee-y" style="flex:none;--d:${L}s;--dist:${-set * 4}px;${c % 2 ? 'animation-direction:reverse;' : ''}">${col}</div>`;
    }
    out.push({
      name: 'field', w: 2340, h: 1350, loop: L, crf: 31, maxVideoW: 1440,
      html: stage({ bg: LILAC, light: false },
        `<div class="abs" style="left:50%;top:50%;width:${NC * (cw + gap)}px;height:${set * 12}px;display:flex;gap:${gap}px;transform:translate(-50%,-50%) rotateX(50deg) rotateZ(-36deg)">${cols}</div>` +
        `<div class="abs" style="inset:0;background:radial-gradient(70% 70% at 50% 50%,transparent 55%,rgba(239,235,250,.85));z-index:5"></div>`)
    });
  }

  // ---------- 17. Test feedback (2340x1350): phone pair + star rating callout, cursor rates ----------
  {
    const L = 10; const w = 420, k = w / R.stars.w, x0 = 650, y0 = 318;
    const starX = [112, 264, 418, 570, 724].map((sx) => x0 + (sx - R.stars.x) * k), sy = y0 + (1185 - R.stars.y) * k;
    const sz = 92 * k;
    const cp = cursorPath([[0, 1000, 560], [52, 1000, 560], [66, starX[3] + 4, sy, true], [80, starX[3] + 4, sy], [100, 1000, 560]], L);
    let css = cp.css, stars = '';
    starX.slice(0, 4).forEach((x, i) => {
      const kf = keyframes({ 0: 'opacity:1;scale:1', 44: 'opacity:1;scale:1', 48: 'opacity:0;scale:.6', [66 + i * 1.2]: 'opacity:0;scale:.6', [68 + i * 1.2]: 'opacity:1;scale:1.15', [70 + i * 1.2]: 'opacity:1;scale:1', 100: 'opacity:1;scale:1' }); css += kf.css;
      stars += `<svg class="abs" viewBox="0 0 24 24" style="left:${x - sz / 2}px;top:${sy - sz / 2}px;width:${sz}px;height:${sz}px;z-index:8;animation:${av(kf, L, 'linear')}"><path d="M12 2.6l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.4l6.6-.8z" fill="${ACC}" stroke="${ACC}" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
    });
    const toast = keyframes({ 0: 'opacity:1;translate:0 0', 44: 'opacity:1;translate:0 0', 48: 'opacity:0;translate:0 8px', 72: 'opacity:0;translate:0 8px', 76: 'opacity:1;translate:0 0', 100: 'opacity:1;translate:0 0' }); css += toast.css;
    out.push({
      name: 'feedback', w: 2340, h: 1350, loop: L, css,
      html: stage({ bg: LILAC, lx: '40%' },
        place({ x: 140, y: 60 }, bob(P(134, { w: 270 }), 10, -5)) +
        place({ x: 420, y: 96 }, bob(P(137, { w: 270 }), 10, -5, -2.5)) +
        place({ x: x0, y: y0, z: 6 }, card(S(134), R.stars, w, { r: 18 })) + stars +
        glassChip('Rated 4 / 5 · thanks for the feedback', 690, 430, toast, L, { color: GREEN, fs: '14px' }) + cp.html)
    });
  }

  // ---------- 18. Results (2340x1350, peach): qualified vs not, each with its next step ----------
  {
    const L = 10; const k1 = dip(52, 72), k2 = dip(60, 80);
    out.push({
      name: 'results', w: 2340, h: 1350, loop: L, css: k1.css + k2.css,
      html: stage({ bg: PEACH, ly: '40%', lw: '70%' },
        place({ x: 300, y: 56 }, bob(P(112, { w: 270, scroll: -300, d: L + 's' }), 10, -5)) +
        place({ x: 600, y: 56 }, bob(P(114, { w: 270, scroll: -300, d: L + 's', dl: '-0.5s' }), 10, -5, -2.5)) +
        place({ x: 60, y: 330, z: 6 }, wrap(k1, L, card(S(112), R.createProfile, 300, { r: 16 }))) +
        place({ x: 810, y: 330, z: 6 }, wrap(k2, L, card(S(114), R.course, 300, { r: 16 }))) +
        chip('500+ → profile to recruiters', { x: 70, y: 260, color: GREEN, style: { 'font-size': '14px' } }) +
        chip('Below 500 → course and retake', { x: 820, y: 260, color: '#f04438', style: { 'font-size': '14px' } }))
    });
  }

  // ---------- 19. Trio of score states in tint columns (2340x1350) ----------
  {
    const L = 10; const pw = 250, gap = 60, x0 = (1170 - 3 * pw - 2 * gap) / 2;
    const cols = ['#E4DDF7', '#F6E1D3', '#E4DDF7'];
    const items = [[112, 'Qualified · 970', -330], [114, 'Not qualified · 200', -330], [119, 'Practice · mock 180/200', -180]];
    let html = '';
    items.forEach(([id, cap, sc], i) => {
      const x = x0 + i * (pw + gap);
      html += `<div class="tint-col" style="left:${x - 22}px;top:40px;width:${pw + 44}px;height:700px;background:${cols[i]}"></div>`;
      html += caption(cap, x, 66, pw);
      html += place({ x, y: i === 1 ? 92 : 112 }, P(id, { w: pw, scroll: sc, d: L + 's', dl: -i * 0.8 + 's' }));
    });
    out.push({ name: 'trio', w: 2340, h: 1350, loop: L, html: stage({ bg: LILAC, ly: '40%' }, html) });
  }

  // ---------- 20. Recruiter profile (2340x1377): profile phone + score badge + skills breakdown ----------
  {
    const L = 10; const k1 = dip(50, 70), k2 = dip(58, 78);
    out.push({
      name: 'profile', w: 2340, h: 1376, loop: L, css: k1.css + k2.css,
      html: stage({ bg: LILAC, lx: '45%' },
        place({ x: 430, y: 60 }, bob(P(144, { w: 280, scroll: -400, d: L + 's' }), 10, -6)) +
        place({ x: 110, y: 170, z: 6 }, wrap(k1, L, card(S(144), R.badge, 380, { r: 16, ring: true }))) +
        place({ x: 650, y: 300, z: 6 }, wrap(k2, L, card(S(112), R.skills, 400, { r: 18 }))) +
        chip('Score first, CV second', { x: 120, y: 300, color: ACC, style: { 'font-size': '14px' } }))
    });
  }

  // ---------- 21. Hiring partners (2340x900): companies phone + marquee of the real company tiles ----------
  {
    const L = 20; const tw = 132, th = tw * 516 / 450, g = 16;
    const rows = [0, 1].map((r) => {
      const tiles = [0, 1, 2, 3, 4, 5].map((i) => { const n = r * 6 + i; const col = n % 2, row = Math.floor(n / 2); return { x: col ? 570 : 60, y: 720 + row * 576, w: 450, h: 516 }; });
      const one = tiles.map((t) => `<div style="flex:none;margin-right:${g}px;border-radius:16px;overflow:hidden;box-shadow:var(--hair),var(--sh)">${crop(S(149), t, tw)}</div>`).join('');
      const setW = 6 * (tw + g);
      return `<div class="m-marquee-x" style="--d:${L}s;--dist:${-setW}px;display:flex;${r ? `animation-direction:reverse;margin-left:${-setW}px;` : ''}margin-bottom:${g}px">${one + one + one}</div>`;
    }).join('');
    out.push({
      name: 'partners', w: 2340, h: 900, loop: L, crf: 24,
      html: stage({ bg: LILAC, lx: '20%' },
        place({ x: 96, y: 40 }, P(149, { w: 230, scroll: true, d: L + 's' })) +
        `<div class="abs" style="left:390px;top:46px;right:0;overflow:hidden;padding:12px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)">${rows}</div>`)
    });
  }

  // ---------- 0 / 12. Section backgrounds: flat dark with one soft accent light (hero text is white) ----------
  out.push({ name: 'bg-hero', w: 3360, h: 1800, html: stage({ dark: true, accent: ACC, lx: '70%', ly: '55%', lw: '45%', lh: '55%' }, '') });
  out.push({ name: 'bg-quote', w: 3360, h: 1654, html: stage({ dark: true, accent: ACC, lx: '50%', ly: '60%', lw: '40%', lh: '50%' }, '') });

  return out;
};
