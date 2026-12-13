// Relevel Courses: upskilling for candidates who missed the hiring-test cut-off.
// Raw screens: assets-src/relevel-courses/raw/<artboard id>.png, rendered at 3x (1080 wide) from the
// "Relevel: Mobile Web" canvas (artifact M9QwJD2ATKEDZirBwm9DcQ) with tools/relevel-courses/render.mjs.
// Instructor names were replaced with fictional ones at render time; photo slots (achievers, instructors,
// live class) are left empty on purpose (privacy). 178c = course landing page 178 with the empty
// "Top Achievers" photo strip spliced out.
import { stage, place, phone, card, crop, screen, chip, label, cursorPath, window_, keyframes, anim, hAt, dims, url } from '../lib.mjs';

export const slug = 'relevel-courses';
const R = 'assets-src/relevel-courses/raw/';
const LILAC = '#EFEBFA', PEACH = '#FBEDE3', ACC = '#4F44E0';
const TEAL_TOP = '#c9f3ee';

// phone with a raw screen; Android status bar (72 src px) hidden, iOS status drawn by the frame
const P = (id, o = {}) => phone(R + id + '.png', { skipTop: id.startsWith('178') ? 0 : 72, statusBg: id.startsWith('178') ? TEAL_TOP : '#fff', ...o });
const C = (id, r, w, o) => card(R + id + '.png', r, w, o);
const wrap = (style, inner, cls = '') => `<div class="${cls}" style="${style}">${inner}</div>`;
const col = (x, y, w, h, bg, r = 28) => `<div class="tint-col" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};border-radius:${r}px"></div>`;
const cap = (t, x, y, o = '') => `<div class="label" style="left:${x}px;top:${y}px;font-size:12px;color:rgba(16,17,20,.55);${o}"><b style="color:${ACC};font-weight:700;margin-right:6px">${t[0]}</b>${t[1]}</div>`;
// scroll offset (CSS px, negative) so that source row `y` sits at the top of a phone screen of width w
const sw = (w) => w - 2 * w * 0.039;
const off = (id, y, w) => -Math.round((y - (id.startsWith('178') ? 0 : 72)) * sw(w) / 1080);

export const comps = () => {
  const out = [];

  // ---------- slot 0: hero background, flat dark violet (replaces the template image) ----------
  out.push({ name: 'hero-bg', w: 3360, h: 1800, html: stage({ bg: '#100d26', dark: true, accent: '#6b5cff', lx: '12%', ly: '92%', lw: '42%', lh: '48%' }, '') });

  // ---------- slot 10 (Wireframing section): the existing wireframe board, now labelled as wireframes ----------
  out.push({
    name: 'states', w: 3120, h: 1800,
    html: `<div class="stage" style="--bg:#efedf9"><img src="${url('assets-src/relevel-courses/states-wireframes.webp')}" style="position:absolute;inset:0;width:100%;height:100%">` +
      chip('Wireframes', { x: 52, y: 462, color: '#8a8a94' }) + chip('Final design', { x: 868, y: 118, color: ACC }) + '</div>'
  });

  // ---------- 1. HERO 2010x824: phone trio in tint columns, course -> learn -> practise (0890) ----------
  {
    const L = 10, W = 1005, H = 412;
    const cw = 246, gap = 22, x0 = (W - (3 * cw + 2 * gap)) / 2, pw = 198;
    const cols = [0, 1, 2].map((i) => x0 + i * (cw + gap));
    const tints = ['#E5DEF8', '#F6E4D6', '#E5DEF8'];
    const cp = cursorPath([[0, 150, 330], [30, 120, 300, true], [60, 120, 300], [80, 160, 360], [100, 150, 330]], L);
    const sel = window_(31, 82, { from: 'opacity:0', to: 'opacity:1', ease: 2 });
    out.push({
      name: 'hero', w: 2010, h: 824, loop: L, posterAt: 4,
      css: cp.css + sel.css,
      html: stage({ bg: LILAC, ly: '30%', accent: ACC },
        cols.map((x, i) => col(x, 22, cw, 460, tints[i])).join('') +
        cap(['01', 'Choose a course'], cols[0] + 22, 40) + cap(['02', 'See the plan'], cols[1] + 22, 40) + cap(['03', 'Practise, then retake'], cols[2] + 22, 40) +
        place({ x: cols[0] + (cw - pw) / 2, y: 72 }, wrap('--d:10s;--amp:-5px', P('171', { w: pw }), 'm-bob')) +
        place({ x: cols[1] + (cw - pw) / 2, y: 62 }, P('178c', { w: pw, scroll: off('178c', 1560, pw), d: '10s', dl: '-6s' })) +
        place({ x: cols[2] + (cw - pw) / 2, y: 72 }, `<div class="m-bob" style="--d:10s;--amp:-5px;position:relative">` + P('166', { w: pw }) +
          `<div style="position:absolute;left:${7.7 + 8}px;top:${26.7 + Math.round((1495 - 72) * sw(pw) / 1080)}px;width:${sw(pw) - 16}px;height:${Math.round(400 * sw(pw) / 1080)}px;border-radius:8px;box-shadow:0 0 0 2px ${ACC}55;${anim(sel, L)}"></div>` +
          `<div style="position:absolute;inset:0">${cp.html}</div></div>`))
    });
  }

  // ---------- 5. g1 1552x1040 "Missed the cut?": result phone + score and course callouts (pattern 2) ----------
  {
    const L = 8, pw = 250;
    const k1 = window_(6, 94, { from: 'opacity:0;translate:-30px 0;scale:.94', to: 'opacity:1;translate:0 0;scale:1' });
    const k2 = window_(22, 94, { from: 'opacity:0;translate:-30px 10px;scale:.94', to: 'opacity:1;translate:0 0;scale:1' });
    const cp = cursorPath([[0, 690, 500], [40, 690, 500], [56, 470, 470, true], [80, 470, 470], [100, 690, 500]], L);
    out.push({
      name: 'missed', w: 1552, h: 1040, loop: L, posterAt: 4.4,
      css: k1.css + k2.css + cp.css,
      html: stage({ bg: PEACH, lx: '35%', ly: '40%', accent: ACC },
        place({ x: 70, y: 46 }, wrap('--d:8s;--amp:-6px', P('173', { w: pw }), 'm-bob')) +
        place({ x: 300, y: 92, z: 5 }, wrap(anim(k1, L) + ';transform-origin:0 50%', C('173', { x: 60, y: 700, w: 960, h: 545 }, 380, { r: 18 }))) +
        place({ x: 350, y: 300, z: 6 }, wrap(anim(k2, L) + ';transform-origin:0 50%', C('173', { x: 60, y: 1335, w: 960, h: 545 }, 380, { r: 22, ring: true }))) +
        cp.html)
    });
  }

  // ---------- 6. g2 1552x1040 scholarship: the coupon bottom sheet IN CONTEXT over the dimmed payment page ----------
  // Tap "Apply Coupon" -> scrim + sheet slide up -> tap RELEVEL50 -> sheet closes, total drops (189 -> 190).
  {
    const L = 10, pw = 224, px = 120, py = 18;
    const pad = pw * 0.039, scrW = pw - 2 * pad, k = scrW / 1080, topPx = pw * 0.135;
    const scrH = pw * 852 / 393 - 2 * pad;
    const shTop0 = 390, shH = 1640 * k, shY = scrH - shH;           // sheet = 191 rows 390..2030
    const urlBottom = topPx + (240 - 72) * k;                        // browser URL bar stays undimmed
    const sx = (x) => px + pad + x, sy = (y) => py + pad + y;
    const tapPage = [sx(82), sy(topPx + (1147 - 72) * k)];
    const tapSheet = [sx(808 * k), sy(shY + (1064 - shTop0) * k)];
    const kScrim = keyframes({ 0: 'opacity:0', 15: 'opacity:0', 20: 'opacity:1', 48: 'opacity:1', 53: 'opacity:0', 100: 'opacity:0' });
    const kSheet = keyframes({ 0: `translate:0 ${shH + 4}px`, 15: `translate:0 ${shH + 4}px`, 22: 'translate:0 0', 48: 'translate:0 0', 54: `translate:0 ${shH + 4}px`, 100: `translate:0 ${shH + 4}px` });
    const kAfter = keyframes({ 0: 'opacity:0', 50: 'opacity:0', 53: 'opacity:1', 92: 'opacity:1', 96: 'opacity:0', 100: 'opacity:0' });
    const kBefore = keyframes({ 0: 'opacity:1', 50: 'opacity:1', 53: 'opacity:0', 92: 'opacity:0', 96: 'opacity:1', 100: 'opacity:1' });
    const kCoupon = window_(24, 50, { from: 'opacity:0;translate:-24px 0;scale:.95', to: 'opacity:1;translate:0 0;scale:1' });
    const kChip = window_(56, 92, { from: 'opacity:0;scale:.9;translate:0 8px', to: 'opacity:1;scale:1;translate:0 0' });
    const cp = cursorPath([[0, 330, 470], [10, tapPage[0] + 4, tapPage[1] - 2, true], [14, tapPage[0] + 4, tapPage[1] - 2], [36, tapSheet[0], tapSheet[1] - 2], [44, tapSheet[0], tapSheet[1] - 2, true], [60, 330, 470], [100, 330, 470]], L);
    const extra =
      `<div style="position:absolute;left:0;right:0;top:${topPx}px;bottom:0;overflow:hidden;${anim(kAfter, L, 'linear')}"><img src="${url(R + '190.png')}" style="width:100%;margin-top:${-72 * k}px"></div>` +
      `<div style="position:absolute;left:0;right:0;top:${urlBottom}px;bottom:0;background:rgba(0,0,0,.36);${anim(kScrim, L, 'linear')}"></div>` +
      `<div style="position:absolute;left:0;top:${shY}px;width:${scrW}px;height:${shH}px;border-radius:${14}px ${14}px 0 0;overflow:hidden;box-shadow:0 -8px 24px rgba(0,0,0,.12);${anim(kSheet, L, 'cubic-bezier(.3,.7,.2,1)')}">${crop(R + '191.png', { x: 0, y: shTop0, w: 1080, h: 1640 }, scrW)}</div>`;
    out.push({
      name: 'scholarship', w: 1552, h: 1040, loop: L, posterAt: 3.4,
      css: kScrim.css + kSheet.css + kAfter.css + kBefore.css + kCoupon.css + kChip.css + cp.css,
      html: stage({ bg: LILAC, lx: '30%', accent: ACC },
        place({ x: px, y: py, z: 2 }, P('189', { w: pw, extra })) +
        place({ x: 408, y: 96, z: 5 }, wrap(anim(kCoupon, L) + ';transform-origin:0 50%', C('191', { x: 60, y: 930, w: 960, h: 520 }, 320, { r: 18, ring: true }))) +
        place({ x: 392, y: 330, w: 340, z: 4 }, `<div style="position:relative;height:62px">` +
          wrap(`position:absolute;inset:0;${anim(kBefore, L, 'linear')}`, C('189', { x: 90, y: 1700, w: 930, h: 165 }, 340, { r: 14 })) +
          wrap(`position:absolute;inset:0;${anim(kAfter, L, 'linear')}`, C('190', { x: 90, y: 1900, w: 930, h: 165 }, 340, { r: 14, ring: true })) + '</div>') +
        wrap(anim(kChip, L) + ';position:absolute;left:470px;top:282px;z-index:20', chip('Scholarship applied: 50% off', { x: 0, y: 0, color: '#1F8877', style: { position: 'relative' } })) +
        cp.html)
    });
  }

  // ---------- 7. g3 3120x1800: the course page in three acts (phones flat-on, slow scroll) ----------
  {
    const L = 10, pw = 360, gap = 70, x0 = (1560 - (3 * pw + 2 * gap)) / 2;
    const acts = [['01', 'Fee, start date and length up front', 0], ['02', 'What you will learn', 1560], ['03', 'Course plan, level by level', 9960]];
    out.push({
      name: 'course-page', w: 3120, h: 1800, loop: L, posterAt: 0,
      html: stage({ bg: LILAC, ly: '35%', accent: ACC },
        acts.map(([n, t, y], i) => {
          const x = x0 + i * (pw + gap);
          const o = off('178c', y, pw);
          const k = keyframes({ 0: `translate:0 ${o}px`, 15: `translate:0 ${o}px`, 50: `translate:0 ${o - 150}px`, 65: `translate:0 ${o - 150}px`, 100: `translate:0 ${o}px` }, 'cp' + i);
          return `<style>${k.css}</style>` + cap([n, t], x + 8, 62, 'font-size:16px') +
            place({ x, y: 96 }, P('178c', { w: pw, statusBg: i ? '#fff' : TEAL_TOP, extra: `<style>.cp${i} .content>img{animation:cp${i} ${L}s cubic-bezier(.55,.05,.35,1) infinite;animation-delay:${-i * 1.2}s}</style>` }), { cls: 'cp' + i });
        }).join(''))
    });
  }

  // ---------- 9. flow 3120x1512: result -> offer -> course -> pay -> learn -> retake (node flow with live step) ----------
  {
    const L = 9, n = 6, pw = 210, gap = 34, x0 = (1560 - (n * pw + (n - 1) * gap)) / 2, y = 196;
    const steps = [['173', 'Result and course offer'], ['171', 'Choose a course'], ['178c', 'Course page'], ['190', 'Pay, with scholarship'], ['119', 'Learn and practise'], ['164', 'Retake']];
    const seg = 100 / n;
    let css = '';
    const items = steps.map(([id, t], i) => {
      const a = i * seg, b = (i + 1) * seg;
      const k = keyframes({ 0: i ? 'translate:0 0' : 'translate:0 -14px', [Math.max(0.01, a - 0.01)]: i ? 'translate:0 0' : 'translate:0 -14px', [a + 3]: 'translate:0 -14px', [b - 1]: 'translate:0 -14px', [Math.min(99.99, b + 2)]: 'translate:0 0', 100: i ? 'translate:0 0' : 'translate:0 0' }, 'fs' + i);
      const g = keyframes({ 0: i ? 'opacity:0' : 'opacity:1', [Math.max(0.01, a - 0.01)]: i ? 'opacity:0' : 'opacity:1', [a + 3]: 'opacity:1', [b - 1]: 'opacity:1', [Math.min(99.99, b + 2)]: 'opacity:0', 100: 'opacity:0' }, 'fg' + i);
      css += k.css + g.css;
      const x = x0 + i * (pw + gap);
      return `<div class="label" style="left:${x + 4}px;top:${y - 46}px;font-size:14px"><b style="color:${ACC};margin-right:6px">0${i + 1}</b>${t}</div>` +
        `<div class="abs" style="left:${x - 8}px;top:${y - 18}px;width:${pw + 16}px;height:${pw * 2.168 + 36}px;border-radius:40px;background:#fff;opacity:0;box-shadow:0 0 0 2px ${ACC}33;animation:fg${i} ${L}s ease-in-out infinite"></div>` +
        place({ x, y }, wrap(`animation:fs${i} ${L}s cubic-bezier(.2,.7,.2,1) infinite`, P(id, { w: pw })));
    }).join('');
    const bar = keyframes({ 0: 'scale:0.02 1;opacity:1', 92: 'scale:1 1;opacity:1', 97: 'scale:1 1;opacity:0', 100: 'scale:0.02 1;opacity:0' }, 'fbar');
    css += bar.css;
    const lineY = y - 70;
    out.push({
      name: 'flow', w: 3120, h: 1512, loop: L, posterAt: 4, css,
      html: stage({ bg: LILAC, ly: '50%', accent: ACC },
        `<div class="abs" style="left:${x0}px;top:${lineY}px;width:${n * pw + (n - 1) * gap}px;height:3px;border-radius:3px;background:rgba(79,68,224,.14)"></div>` +
        `<div class="abs" style="left:${x0}px;top:${lineY}px;width:${n * pw + (n - 1) * gap}px;height:3px;border-radius:3px;background:${ACC};transform-origin:0 50%;animation:fbar ${L}s linear infinite"></div>` +
        items)
    });
  }

  // ---------- 12. web 2340x1350: course page + callouts for outcomes, length, price (pattern 2) ----------
  {
    const L = 9, pw = 290;
    const k1 = window_(4, 96, { from: 'opacity:0;translate:-24px 0;scale:.95', to: 'opacity:1;translate:0 0;scale:1' });
    const k2 = window_(18, 96, { from: 'opacity:0;translate:-24px 0;scale:.95', to: 'opacity:1;translate:0 0;scale:1' });
    const k3 = window_(32, 96, { from: 'opacity:0;translate:-24px 0;scale:.95', to: 'opacity:1;translate:0 0;scale:1' });
    out.push({
      name: 'course-callouts', w: 2340, h: 1350, crf: 25, loop: L, posterAt: 5,
      css: k1.css + k2.css + k3.css,
      html: stage({ bg: LILAC, lx: '30%', accent: ACC },
        place({ x: 150, y: 50 }, P('178c', { w: pw, scroll: off('178c', 1560, pw), d: '9s', dl: '-8s' })) +
        place({ x: 400, y: 110, z: 5 }, wrap(anim(k1, L) + ';transform-origin:0 50%', C('178c', { x: 40, y: 540, w: 1010, h: 300 }, 560, { r: 20, style: { background: '#d6f6f2' } }))) +
        place({ x: 450, y: 290, z: 6 }, wrap(anim(k2, L) + ';transform-origin:0 50%', C('178c', { x: 40, y: 12490, w: 1010, h: 480 }, 420, { r: 20 }))) +
        place({ x: 830, y: 420, z: 7 }, wrap(anim(k3, L) + ';transform-origin:0 50%', C('178c', { x: 60, y: 13030, w: 960, h: 700 }, 310, { r: 20, ring: true }))))
    });
  }

  // ---------- 13. split 3120x1200: listing and course page, tilted top-crops (0915/0916) ----------
  {
    const L = 10, pw = 380;
    out.push({
      name: 'split', w: 3120, h: 1200, still: true, loop: L, posterAt: 0,
      html: stage({ bg: LILAC, accent: ACC },
        chip('Course listing', { x: 70, y: 48, color: ACC, glass: true }) + chip('Course page', { x: 850, y: 48, color: '#1FB5A5', glass: true }) +
        place({ x: 300, y: 110, rot: -14 }, wrap('--d:10s;--amp:-8px', P('171', { w: pw }), 'm-bob')) +
        place({ x: 1060, y: 110, rot: -14 }, wrap('--d:10s;--amp:-8px;--dl:-5s', P('178c', { w: pw }), 'm-bob')))
    });
  }

  // ---------- 14. wall 3120x1800: tilted field of every screen, columns drifting (pattern 9) ----------
  {
    const L = 12, cw = 210, ch = 455, g = 26;
    const ids = ['173', '171', '178c', '190', '119', '166', '133', '191', '116', '172', '134', '164', '189', '136', '117', '175', '138', '114', '174', '178c'];
    const ncol = 8, per = 2;
    const pitch = ch + g, period = per * pitch;
    let css = keyframes({ 0: 'translate:0 0', 100: `translate:0 ${-period}px` }, 'wup').css + keyframes({ 0: `translate:0 ${-period}px`, 100: 'translate:0 0' }, 'wdn').css;
    const cols = Array.from({ length: ncol }, (_, c) => {
      const list = Array.from({ length: per }, (_, r) => ids[(c * per + r) % ids.length]);
      const cards = [...list, ...list, ...list, ...list].map((id) => {
        const src = R + id + '.png', d = dims(src), top = id.startsWith('178') ? 0 : 72;
        const w = d.w, h = Math.min(d.h - top, Math.round(w * ch / cw));
        return `<div style="margin-bottom:${g}px;border-radius:18px;overflow:hidden;box-shadow:var(--hair),0 10px 30px -12px rgba(16,17,20,.18);background:#fff">${crop(src, { x: 0, y: top, w, h }, cw)}</div>`;
      }).join('');
      return `<div class="abs" style="left:${c * (cw + g)}px;top:${c % 2 ? -period * 0.5 : -period}px;animation:${c % 2 ? 'wdn' : 'wup'} ${L}s linear infinite">${cards}</div>`;
    }).join('');
    out.push({
      name: 'wall', w: 3120, h: 1800, loop: L, posterAt: 0, css, maxVideoW: 1440, crf: 27,
      html: stage({ bg: LILAC, light: false, accent: ACC },
        `<div class="abs" style="left:50%;top:50%;width:${ncol * (cw + g)}px;height:1400px;transform:translate(-50%,-50%) rotateX(42deg) rotateZ(-28deg) scale(1.05);transform-style:preserve-3d">${cols}</div>` +
        `<div class="abs" style="inset:0;background:radial-gradient(70% 60% at 50% 50%,transparent 55%,${LILAC}cc)"></div>`)
    });
  }

  // ---------- 16. banner 3120x458: marquee of real modules ----------
  {
    const L = 18, h = 150;
    const mods = [['173', { x: 60, y: 700, w: 960, h: 545 }], ['178c', { x: 40, y: 540, w: 1010, h: 300 }], ['119', { x: 60, y: 810, w: 960, h: 900 }], ['191', { x: 60, y: 940, w: 960, h: 500 }], ['166', { x: 60, y: 360, w: 960, h: 630 }], ['178c', { x: 40, y: 12490, w: 1010, h: 480 }], ['173', { x: 60, y: 1335, w: 960, h: 545 }], ['134', { x: 30, y: 700, w: 900, h: 580 }]];
    let tot = 0;
    const one = mods.map(([id, r]) => { const w = Math.round(r.w * h / r.h); tot += w + 24; return `<div style="flex:none;margin-right:24px">${C(id, r, w, { r: 16 })}</div>`; }).join('');
    const k = keyframes({ 0: 'translate:0 0', 100: `translate:${-tot}px 0` }, 'bmq');
    out.push({
      name: 'banner', w: 3120, h: 458, loop: L, posterAt: 0, css: k.css,
      html: stage({ bg: LILAC, light: false, accent: ACC },
        `<div class="abs" style="left:0;top:${(229 - h) / 2}px;display:flex;animation:bmq ${L}s linear infinite">${one}${one}${one}</div>`)
    });
  }

  // ---------- 17. m_dark 1552x1200 "Not qualified": phone with orbiting chips (0888) ----------
  {
    const L = 8, pw = 250;
    const w = (a, b) => window_(a, b, { from: 'opacity:0;scale:.9', to: 'opacity:1;scale:1' });
    const k1 = w(4, 94), k2 = w(12, 94), k3 = w(20, 94);
    out.push({
      name: 'not-qualified', w: 1552, h: 1200, loop: L, posterAt: 4,
      css: k1.css + k2.css + k3.css,
      html: stage({ bg: PEACH, accent: ACC },
        place({ x: 263, y: 64, rot: -6 }, wrap('--d:8s;--amp:-7px', P('173', { w: pw }), 'm-bob')) +
        place({ x: 40, y: 210, z: 5 }, wrap(anim(k1, L) + ';--d:8s;--amp:-5px', C('173', { x: 40, y: 740, w: 500, h: 520 }, 200, { r: 22 }), 'm-drift')) +
        place({ x: 520, y: 150, z: 5 }, wrap(anim(k2, L), C('173', { x: 560, y: 820, w: 440, h: 200 }, 200, { r: 18 }))) +
        place({ x: 440, y: 380, z: 6 }, wrap(anim(k3, L), C('173', { x: 60, y: 1335, w: 960, h: 545 }, 300, { r: 20, ring: true }))))
    });
  }

  // ---------- 18. m_light 1552x1200 course landing: checklist stepping out of the phone (0730) ----------
  {
    const L = 8, pw = 270;
    const rows = [13210, 13288, 13366, 13444];
    const ks = rows.map((_, i) => window_(6 + i * 9, 92, { from: 'opacity:0;translate:40px 0;scale:.92', to: 'opacity:1;translate:0 0;scale:1' }));
    out.push({
      name: 'checklist', w: 1552, h: 1200, crf: 25, loop: L, posterAt: 5,
      css: ks.map((k) => k.css).join(''),
      html: stage({ bg: LILAC, lx: '60%', accent: ACC },
        place({ x: 430, y: 60, rot: -5 }, wrap('--d:8s;--amp:-6px', P('178c', { w: pw, skipTop: 12980, statusBg: '#fff' }), 'm-bob')) +
        rows.map((y, i) => place({ x: 40 + i * 18, y: 170 + i * 74, z: 10 + i }, wrap(anim(ks[i], L) + ';transform-origin:100% 50%',
          `<div style="background:rgba(255,255,255,.92);border-radius:999px;padding:8px 22px 8px 14px;box-shadow:var(--hair),var(--sh-lg)">${crop(R + '178c.png', { x: 120, y: y - 36, w: 640, h: 72 }, 320 + i * 12)}</div>`))).join(''))
    });
  }

  // ---------- 19. grid 3120x1800: bento of real practice and course modules (pattern 6) ----------
  {
    const L = 9, pad = 60, gp = 22, W = 1560, H = 900;
    const tile = (x, y, w, h, inner, bg = '#fff', extra = '') => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:28px;background:${bg};overflow:hidden;box-shadow:var(--hair),0 20px 50px -28px rgba(16,17,20,.25);${extra}">${inner}</div>`;
    const aw = 470, rx = pad + aw + gp, rw = W - pad - rx, th = (H - 2 * pad - gp) / 2;
    const bw = (rw - gp) * 0.5, cw2 = rw - gp - bw;
    const dw = (rw - gp) * 0.58, ew = rw - gp - dw;
    const ks = [0, 1, 2, 3].map((i) => window_(0, 100, {}));
    const pop = (i) => keyframes({ 0: 'translate:0 0', [20 + i * 15]: 'translate:0 0', [28 + i * 15]: 'translate:0 -6px', [40 + i * 15]: 'translate:0 0', 100: 'translate:0 0' }, 'bp' + i);
    const pk = [0, 1, 2, 3].map(pop);
    const pw = 330;
    out.push({
      name: 'bento', w: 3120, h: 1800, still: true, loop: L, posterAt: 0, css: pk.map((k) => k.css).join(''),
      html: stage({ bg: LILAC, light: false, accent: ACC },
        tile(pad, pad, aw, H - 2 * pad, place({ x: (aw - pw) / 2, y: 50 }, P('119', { w: pw, scroll: off('119', 1700, pw), d: '9s', dl: '-1s' })) + `<div class="label" style="left:28px;top:22px;font-size:13px">Practice</div>`, '#E3DCF7') +
        tile(rx, pad, bw, th, `<div class="abs" style="left:50%;top:50%;transform:translate(-50%,-48%);${anim(pk[0], L)}">${C('119', { x: 60, y: 810, w: 960, h: 900 }, 300, { r: 22 })}</div>`, '#F6E7DB') +
        tile(rx + bw + gp, pad, cw2, th, `<div class="abs" style="left:50%;top:50%;transform:translate(-50%,-50%);${anim(pk[1], L)}">${C('178c', { x: 30, y: 12490, w: 1020, h: 480 }, cw2 - 60, { r: 20 })}</div>`, '#fff', `background:#F7FBFA`) +
        tile(rx, pad + th + gp, dw, th, `<div class="abs" style="left:50%;top:50%;transform:translate(-50%,-50%);${anim(pk[2], L)}">${C('166', { x: 60, y: 360, w: 960, h: 640 }, Math.min(dw - 80, 520), { r: 20 })}</div>`, '#fff', 'background:#F4F2FB') +
        tile(rx + dw + gp, pad + th + gp, ew, th, `<div style="padding:34px 32px;color:#fff;${anim(pk[3], L)}"><div style="font-size:13px;font-weight:600;opacity:.7;letter-spacing:.04em">PER COURSE</div><div style="font-size:112px;font-weight:700;letter-spacing:-.04em;line-height:1;margin-top:26px">6<span style="font-size:30px;font-weight:600;letter-spacing:0;margin-left:10px">months</span></div><div style="font-size:15px;line-height:1.45;opacity:.85;margin-top:22px">Live classes, weekly mocks and mentor sessions, then the retake.</div></div>`, ACC))
    });
  }

  // ---------- 20. learn 2340x1350: tilted lesson plan top-crop + "today's plan" widget (0915 + 0731) ----------
  {
    const L = 10, pw = 420;
    const kw = window_(6, 94, { from: 'opacity:0;translate:0 16px;scale:.96', to: 'opacity:1;translate:0 0;scale:1' });
    const kc = window_(20, 94, { from: 'opacity:0;scale:.9', to: 'opacity:1;scale:1' });
    out.push({
      name: 'learn', w: 2340, h: 1350, crf: 25, loop: L, posterAt: 5,
      css: kw.css + kc.css,
      html: stage({ bg: LILAC, lx: '70%', accent: ACC },
        place({ x: 90, y: 120, rot: -14 }, P('178c', { w: pw, statusBg: '#fff', skipTop: 9900, scroll: -160, d: '10s' })) +
        place({ x: 640, y: 120, z: 5 }, wrap(anim(kw, L), C('178c', { x: 60, y: 10060, w: 960, h: 760 }, 420, { r: 26 }))) +
        place({ x: 600, y: 470, z: 6 }, wrap(anim(kc, L), C('178c', { x: 30, y: 12490, w: 1020, h: 480 }, 360, { r: 20, ring: true }))))
    });
  }

  // ---------- 21. practice 2340x1377: phone trio in tint columns, practice -> results -> quiz (0890) ----------
  {
    const L = 8, W = 1170, cw = 330, gap = 26, x0 = (W - (3 * cw + 2 * gap)) / 2, pw = 262;
    const xs = [0, 1, 2].map((i) => x0 + i * (cw + gap));
    out.push({
      name: 'practice', w: 2340, h: 1378, crf: 25, loop: L, posterAt: 0,
      html: stage({ bg: LILAC, accent: ACC },
        xs.map((x, i) => col(x, 34, cw, 760, ['#F6E6D8', '#E5DEF8', '#E5DEF8'][i])).join('') +
        cap(['01', 'Practice tests'], xs[0] + 26, 54, 'font-size:14px') + cap(['02', 'Every mock score'], xs[1] + 26, 54, 'font-size:14px') + cap(['03', 'Questions like the real test'], xs[2] + 26, 54, 'font-size:14px') +
        place({ x: xs[0] + (cw - pw) / 2, y: 96 }, P('119', { w: pw, scroll: off('119', 1750, pw), d: '8s' })) +
        place({ x: xs[1] + (cw - pw) / 2, y: 96 }, wrap('--d:8s;--amp:-6px', P('116', { w: pw }), 'm-bob')) +
        place({ x: xs[2] + (cw - pw) / 2, y: 96 }, wrap('--d:8s;--amp:-6px;--dl:-4s', P('166', { w: pw }), 'm-bob')))
    });
  }

  // ---------- 22. feedback 3120x1200: four-step feedback form, top-crops in a row ----------
  {
    const L = 8, pw = 268, gap = 62, n = 4, x0 = (1560 - (n * pw + (n - 1) * gap)) / 2;
    const ids = [['133', 'Start'], ['134', 'Rate the day'], ['136', 'What went well'], ['138', 'Done']];
    const ks = ids.map((_, i) => keyframes({ 0: 'translate:0 0', [i * 25]: 'translate:0 0', [i * 25 + 8]: 'translate:0 -12px', [i * 25 + 20]: 'translate:0 -12px', [Math.min(99.9, i * 25 + 28)]: 'translate:0 0', 100: 'translate:0 0' }, 'fb' + i));
    const kc = window_(30, 48, { from: 'opacity:0;scale:.9', to: 'opacity:1;scale:1' });
    out.push({
      name: 'feedback', w: 3120, h: 1200, loop: L, posterAt: 2.8, css: ks.map((k) => k.css).join('') + kc.css,
      html: stage({ bg: LILAC, accent: ACC },
        ids.map(([id, t], i) => {
          const x = x0 + i * (pw + gap);
          return cap([`0${i + 1}`, t], x + 8, 48, 'font-size:15px') + place({ x, y: 90 }, wrap(`animation:fb${i} ${L}s cubic-bezier(.2,.7,.2,1) infinite`, P(id, { w: pw })));
        }).join('') +
        place({ x: x0 + pw + gap + pw - 70, y: 352, z: 20 }, wrap(anim(kc, L), chip('<span style="color:#f5a524;letter-spacing:2px">★★★★★</span>', { x: 0, y: 0, dot: false }))))
    });
  }

  // ---------- 23. pay 3120x1800: payment page + coupons stepping out + total drop ----------
  {
    const L = 9, pw = 380;
    const kA = keyframes({ 0: 'opacity:1', 44: 'opacity:1', 52: 'opacity:0', 92: 'opacity:0', 100: 'opacity:1' });
    const kB = keyframes({ 0: 'opacity:0', 44: 'opacity:0', 52: 'opacity:1', 92: 'opacity:1', 100: 'opacity:0' });
    const k1 = window_(4, 96, { from: 'opacity:0;translate:30px 0;scale:.94', to: 'opacity:1;translate:0 0;scale:1' });
    const k2 = window_(14, 96, { from: 'opacity:0;translate:30px 0;scale:.94', to: 'opacity:1;translate:0 0;scale:1' });
    const cp = cursorPath([[0, 600, 470], [28, 490, 280], [40, 465, 255, true], [70, 465, 255], [100, 600, 470]], L);
    out.push({
      name: 'pay', w: 3120, h: 1800, loop: L, posterAt: 6,
      css: kA.css + kB.css + k1.css + k2.css + cp.css,
      html: stage({ bg: LILAC, accent: ACC },
        place({ x: 590, y: 64 }, `<div style="position:relative">` + wrap(anim(kA, L), P('189', { w: pw })) + wrap(`position:absolute;inset:0;${anim(kB, L)}`, P('190', { w: pw })) + '</div>') +
        place({ x: 130, y: 200, z: 5 }, wrap(anim(k1, L) + ';transform-origin:100% 50%', C('191', { x: 60, y: 940, w: 960, h: 500 }, 430, { r: 22, ring: true }))) +
        place({ x: 180, y: 450, z: 4 }, wrap(anim(k2, L) + ';transform-origin:100% 50%', C('191', { x: 60, y: 1540, w: 960, h: 420 }, 380, { r: 20 }))) +
        wrap(anim(kB, L) + ';position:absolute;left:1120px;top:350px;z-index:20', chip('Scholarship: −₹20,000', { x: 0, y: 0, color: '#1F8877' })) + place({ x: 1000, y: 400, w: 440, z: 6 }, `<div style="position:relative;height:80px">` +
          wrap(`position:absolute;inset:0;${anim(kA, L)}`, C('189', { x: 90, y: 1700, w: 930, h: 165 }, 440, { r: 16 })) +
          wrap(`position:absolute;inset:0;${anim(kB, L)}`, C('190', { x: 90, y: 1900, w: 930, h: 165 }, 440, { r: 16, ring: true })) + '</div>') +
        cp.html)
    });
  }

  // Make frame 0 the composed poster: shift every animation by posterAt (keeps per-element --dl offsets).
  for (const c of out) {
    if (c.loop && c.posterAt) {
      c.css = (c.css || '') + `.stage *{animation-delay:calc(var(--dl, 0s) - ${c.posterAt}s) !important}`;
      c.posterAt = 0;
    }
  }
  return out;
};
