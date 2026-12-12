// Eightfold TA dashboards: factory compositions.
// Real screens are rendered at 2x from the Claude Design canvas "TA manager dashboard 1/1" boards (assets-src/eightfold-ta-dashboards/).
// All screen sources are 2880 px wide (1440 CSS design width at 2x) unless noted; regions below are SOURCE pixels.
import { stage, place, browser, laptop, card, crop, screen, chip, label, cursorPath, window_, keyframes, anim, dims, url } from '../lib.mjs';
const S = 'assets-src/eightfold-ta-dashboards/';
const BLUE = '#eaf1fb', GREY = '#f2f2ef', DARK = '#0e0f12', ACCENT = '#3b3bf5';
export const slug = 'eightfold-ta-dashboards';

const F = {
  final: S + 'final-ta-overview.png', // TA manager overview with role tabs (V2)
  v1: S + 'v1-overview.png', // V1 overview (validated with customers)
  recruiter: S + 'recruiter-overview.png',
  position: S + 'position-page.png',
  iter3: S + 'iter3-overview.png', // insights + target cards + heatmaps (iteration round)
  legacy: S + 'legacy-insights-report.png', // 1960 wide, 1x-ish
  before: S + 'i43-ia-before.png', after: S + 'i44-ia-after.png',
  goals: S + 'goal-cards.png', tasks: S + 'tasks-banner.png',
};
const R = {
  finalTasks: [F.final, { x: 80, y: 538, w: 2720, h: 330 }],
  finalGoal: (i) => [F.final, { x: 80 + 690 * i, y: 1090, w: 650, h: 250 }],
  v1Kaiya: [F.v1, { x: 80, y: 1756, w: 1660, h: 228 }],
  v1Emerson: [F.v1, { x: 80, y: 2256, w: 1660, h: 228 }],
  v1Flags: [F.v1, { x: 80, y: 1640, w: 2000, h: 870 }],
  heatCard: [F.iter3, { x: 80, y: 2278, w: 800, h: 800 }],
  heatMap: [F.iter3, { x: 960, y: 2278, w: 1840, h: 800 }],
  tasksCollapsed: [F.tasks, { x: 40, y: 40, w: 2720, h: 112 }],
  tasksExpanded: [F.tasks, { x: 40, y: 276, w: 2720, h: 330 }],
  goal: (i, hover) => [F.goals, { x: 40 + 690 * i, y: hover ? 342 : 40, w: 650, h: 250 }],
};
const C = (k, w, o) => card(k[0], k[1], w, o);
const H = (k, w) => (k[1].h * w) / k[1].w;
const wrap = (style, inner) => `<div style="${style}">${inner}</div>`;
const drift = (d, amp, ax = 4, dl = 0) => ({ motion: 'm-drift', vars: { '--d': d + 's', '--amp': amp + 'px', '--ax': ax + 'px', '--dl': dl + 's' } });
const bob = (d, amp, dl = 0) => ({ motion: 'm-bob', vars: { '--d': d + 's', '--amp': amp + 'px', '--dl': dl + 's' } });
// small caption pill used as a section label inside a comp
const tag = (t, x, y, o = {}) => `<div class="abs" style="left:${x}px;top:${y}px;z-index:30;font:600 ${o.fs || 13}px/1 Inter,sans-serif;letter-spacing:.01em;color:${o.ink || 'rgba(16,17,20,.62)'};${o.style || ''}">${t}</div>`;

export const comps = () => {
  const out = [];

  // ---------- slot 0: hero background, calm flat dark (replaces the generated gradient) ----------
  out.push({ name: 'hero-bg', w: 2880, h: 1542, html: stage({ bg: DARK, dark: true, accent: ACCENT, lx: '72%', ly: '62%', lw: '46%', lh: '52%' }, '') });
  // ---------- slot 12: quote section background, same calm dark ----------
  out.push({ name: 'quote-bg', w: 2880, h: 1418, html: stage({ bg: DARK, dark: true, accent: ACCENT, lx: '50%', ly: '50%', lw: '50%', lh: '55%' }, '') });

  // ---------- slot 1: hero video. Final TA manager overview auto-scrolling in a browser + real modules floating out (1880x974) ----------
  {
    const L = 10;
    // the risk row steps out while the page scrolls to the recruiter table, then tucks back
    const k2 = keyframes({ 0: 'opacity:1;translate:0 0;scale:1', 30: 'opacity:1;translate:0 0;scale:1', 36: 'opacity:0;translate:-18px 8px;scale:.96', 62: 'opacity:0;translate:-18px 8px;scale:.96', 70: 'opacity:1;translate:0 0;scale:1', 100: 'opacity:1;translate:0 0;scale:1' });
    out.push({
      name: 'hero', w: 1880, h: 974, loop: L, posterAt: 0, css: k2.css,
      html: stage({ bg: DARK, dark: true, accent: ACCENT, lx: '55%', ly: '30%', lw: '60%', lh: '60%' },
        place({ x: 190, y: 44, z: 1 }, browser(F.final, { w: 600, h: 470, url: 'app.eightfold.ai/positions/overview', scroll: true, d: L + 's' })) +
        place({ x: 664, y: 150, z: 5 }, C(R.finalGoal(0), 236, { r: 12 }), drift(L, -7, 3)) +
        place({ x: 46, y: 318, z: 5 }, wrap(anim(k2, L), C(R.v1Kaiya, 400, { r: 12 })), drift(L / 2, -5, -3)))
    });
  }

  // ---------- slot 6: legacy Insights report, long page scrolling inside a browser (1556x1040) ----------
  {
    const L = 12;
    out.push({
      name: 'legacy', w: 1556, h: 1040, loop: L, posterAt: 0,
      html: stage({ bg: GREY, ly: '40%' },
        tag('Before: one long Insights report', 92, 40) +
        place({ x: 92, y: 70, z: 1 }, browser(F.legacy, { w: 594, h: 500, url: 'insights.eightfold.ai/pipeline-deepdive', scroll: true, d: L + 's' })) +
        place({ x: 520, y: 420, z: 4 }, chip('Filters first, 4 tables below', { x: 0, y: 0, color: '#c2504a', style: { position: 'relative' } }), bob(L / 2, -5)))
    });
  }

  // ---------- slot 7: V1 overview in a laptop + AI risk rows pulled out (3120x1800) ----------
  {
    const L = 10;
    const on = 'opacity:1;scale:1;translate:0 0', off = 'opacity:0;scale:.94;translate:-24px 16px';
    const kc = keyframes({ 0: on, 34: on, 40: off, 64: off, 72: on, 100: on });
    const kd = keyframes({ 0: on, 30: on, 36: off, 68: off, 76: on, 100: on });
    out.push({
      name: 'v1-overview', w: 3120, h: 1800, loop: L, posterAt: 1, css: kc.css + kd.css,
      html: stage({ bg: BLUE, lx: '42%', ly: '45%' },
        tag('V1 overview, validated with enterprise TA teams', 150, 66, { fs: 15 }) +
        place({ x: 150, y: 110, z: 1 }, laptop(F.v1, { w: 1040, scroll: true, d: L + 's' })) +
        place({ x: 880, y: 470, z: 5 }, wrap(anim(kc, L) + ';transform-origin:0 50%', C(R.v1Kaiya, 560, { r: 16, ring: true })), drift(L, -6, 3)) +
        place({ x: 940, y: 600, z: 6 }, wrap(anim(kd, L) + ';transform-origin:0 50%', C(R.v1Emerson, 560, { r: 16 })), drift(L / 2, -5, -3, -1)))
    });
  }

  // ---------- slot 9: information architecture before / after (3120x1800, still) ----------
  {
    const bw = 300, bh = (bw * 1919) / 857, aw = 300, ah = (aw * 1374) / 857;
    const arrow = `<svg width="120" height="24" viewBox="0 0 120 24"><path d="M2 12h108M100 3l11 9-11 9" fill="none" stroke="${ACCENT}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    out.push({
      name: 'ia', w: 3120, h: 1800,
      html: stage({ bg: GREY, ly: '50%' },
        tag('Before: report first', 400, 70, { fs: 15 }) +
        place({ x: 400, y: 100, z: 2 }, screen(F.before, { w: bw, r: 14 })) +
        place({ x: 730, y: (900 - 24) / 2 + 40 }, arrow) +
        tag('After: exceptions first', 880, 70 + (bh - ah) / 2, { fs: 15, ink: '#1f6b45' }) +
        place({ x: 880, y: 100 + (bh - ah) / 2, z: 2 }, screen(F.after, { w: aw, r: 14 })))
    });
  }

  // ---------- slot 10: one dashboard per role. Role switcher + browser crossfading real overviews (3120x1800) ----------
  {
    const L = 12, n = 3, seg = 100 / n;
    const roles = ['TA manager', 'Recruiter', 'Hiring manager'];
    const shots = [F.final, F.recruiter, F.position];
    const pillW = 170, pillGap = 6, pillX0 = 780 - (n * pillW + (n - 1) * pillGap) / 2 - 6, pillY = 70;
    let css = '';
    // screens: visible during their third, crossfade 3% of loop
    const scr = shots.map((s, i) => {
      const a = i * seg, b = (i + 1) * seg;
      const f = {};
      if (i === 0) { f[0] = 'opacity:1'; f[b - 3] = 'opacity:1'; f[b] = 'opacity:0'; f[100 - 3] = 'opacity:0'; f[100] = 'opacity:1'; }
      else { f[0] = 'opacity:0'; f[a - 3] = 'opacity:0'; f[a] = 'opacity:1'; f[b - 3 >= 100 ? 100 : b - 3] = 'opacity:1'; if (b < 100) { f[b] = 'opacity:0'; f[100] = 'opacity:0'; } else { f[100 - 3] = 'opacity:1'; f[100] = 'opacity:0'; } }
      const k = keyframes(f); css += k.css;
      return `<div class="abs" style="inset:0;${anim(k, L, 'linear')}"><img src="${url(s)}" style="width:100%;display:block"></div>`;
    }).join('');
    // active pill indicator slides between roles
    const ind = {}; shots.forEach((_, i) => { const a = i * seg; const x = i * (pillW + pillGap); ind[a === 0 ? 0 : a] = `translate:${x}px 0`; ind[Math.min(100, a + seg - 3.5)] = `translate:${x}px 0`; });
    ind[100] = 'translate:0 0';
    const ki = keyframes(ind); css += ki.css;
    const pills = `<div class="abs" style="left:${pillX0}px;top:${pillY}px;z-index:20;padding:6px;border-radius:999px;background:#fff;box-shadow:var(--hair),var(--sh);display:flex;gap:${pillGap}px">` +
      `<div class="abs" style="left:6px;top:6px;width:${pillW}px;height:40px;border-radius:999px;background:${ACCENT};${anim(ki, L, 'cubic-bezier(.6,0,.2,1)')}"></div>` +
      roles.map((r, i) => {
        const f = {}; const a = i * seg, b = a + seg;
        const on = 'color:#fff', off = 'color:rgba(16,17,20,.62)';
        if (i === 0) { f[0] = on; f[b - 3.5] = on; f[b - 1.5] = off; f[100 - 1.5] = off; f[100] = on; }
        else { f[0] = off; f[a - 1.5] = off; f[a] = on; f[Math.min(99, b - 3.5)] = on; f[Math.min(100, b - 1.5)] = off; f[100] = off; }
        const k = keyframes(f); css += k.css;
        return `<div style="position:relative;width:${pillW}px;height:40px;display:flex;align-items:center;justify-content:center;font:600 15px/1 Inter,sans-serif;${anim(k, L, 'linear')}">${r}</div>`;
      }).join('') + '</div>';
    const cx = (i) => pillX0 + 6 + i * (pillW + pillGap) + pillW / 2 + 8;
    const cp = cursorPath([[0, cx(0) + 40, 260], [26, cx(1), pillY + 26, true], [42, cx(1) + 60, 300], [60, cx(2), pillY + 26, true], [76, cx(2) + 40, 320], [93, cx(0), pillY + 26, true], [100, cx(0) + 40, 260]], L);
    css += cp.css;
    const bw = 1240, bx = 780 - bw / 2;
    out.push({
      name: 'roles', w: 3120, h: 1800, loop: L, posterAt: 0, css,
      html: stage({ bg: BLUE, ly: '55%' },
        pills +
        place({ x: bx, y: 150, z: 2 }, `<div class="browser" style="width:${bw}px;--bar:34px;--r:14px"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">app.eightfold.ai/positions/overview</div><div style="width:39px"></div></div><div class="view" style="height:800px">${scr}</div></div>`) +
        tag('Interviewers get theirs inside the interview flow', 780 - 190, 128, { fs: 13, style: 'width:380px;text-align:center' }) +
        cp.html)
    });
  }

  // ---------- slot 11: tasks due today + org goals (3120x1200). Tasks banner collapses/expands; cursor hovers each goal card ----------
  {
    const L = 10, X = 100, Wd = 1360;
    const tw = Wd, th = H(R.tasksExpanded, tw);
    const kExp = keyframes({ 0: 'opacity:1', 70: 'opacity:1', 73: 'opacity:0', 92: 'opacity:0', 95: 'opacity:1', 100: 'opacity:1' });
    const kCol = keyframes({ 0: 'opacity:0', 70: 'opacity:0', 73: 'opacity:1', 92: 'opacity:1', 95: 'opacity:0', 100: 'opacity:0' });
    const gw = 325, gap = (Wd - 4 * gw) / 3, gy = 352;
    let css = kExp.css + kCol.css;
    const goals = [0, 1, 2, 3].map((i) => {
      const a = 8 + i * 15, b = a + 13;
      const k = keyframes({ 0: 'opacity:0', [a]: 'opacity:0', [a + 2]: 'opacity:1', [b]: 'opacity:1', [b + 2]: 'opacity:0', 100: 'opacity:0' });
      const lift = keyframes({ 0: 'translate:0 0', [a]: 'translate:0 0', [a + 2]: 'translate:0 -8px', [b]: 'translate:0 -8px', [b + 2]: 'translate:0 0', 100: 'translate:0 0' });
      css += k.css + lift.css;
      return place({ x: X + i * (gw + gap), y: gy, z: 4 }, wrap(anim(lift, L), `<div style="position:relative">${C(R.goal(i, false), gw, { r: 10 })}<div class="abs" style="inset:0;${anim(k, L, 'linear')}">${C(R.goal(i, true), gw, { r: 10 })}</div></div>`));
    }).join('');
    const cxs = [0, 1, 2, 3].map((i) => X + i * (gw + gap) + 250);
    const chev = [X + tw - 34, 70 + 26];
    const cp = cursorPath([[0, cxs[0] - 40, 540], [10, cxs[0], gy + 60], [23, cxs[1], gy + 60], [38, cxs[2], gy + 60], [53, cxs[3], gy + 60], [66, chev[0], chev[1]], [71, chev[0], chev[1], true], [88, chev[0] - 40, chev[1] + 40], [93, chev[0], chev[1], true], [100, cxs[0] - 40, 540]], L);
    css += cp.css;
    out.push({
      name: 'goals-tasks', w: 3120, h: 1200, loop: L, posterAt: 0, css,
      html: stage({ bg: BLUE, ly: '45%' },
        place({ x: X, y: 70, z: 3 }, `<div style="position:relative;width:${tw}px;height:${th}px"><div class="abs" style="left:0;top:0;${anim(kExp, L, 'linear')}">${C(R.tasksExpanded, tw, { r: 18 })}</div><div class="abs" style="left:0;top:0;${anim(kCol, L, 'linear')}">${C(R.tasksCollapsed, tw, { r: 18 })}</div></div>`) +
        tag('Org level goals: value, goal, six-month trend, status', X, gy - 30, { fs: 14 }) +
        goals + cp.html)
    });
  }

  // ---------- slot 13: TA manager overview, bento of real modules (3120x1800) ----------
  {
    const L = 10, P = 56, G = 22;
    const tile = (x, y, w, h, inner, fill = '#fff') => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:26px;overflow:hidden;background:${fill};box-shadow:var(--hair),var(--sh)">${inner}</div>`;
    const bigW = 780, bigH = 900 - 2 * P;
    const rx = P + bigW + G, rw = 1560 - P - rx;
    const pw = Math.min(420, rw - 80); // panel shown at 0.83 of its design width (source 960 px wide)
    const panel = (src, w, top = 0) => `<div class="abs" style="left:50%;top:${top}px;translate:-50% 0;width:${w}px;border-radius:14px;overflow:hidden;box-shadow:var(--hair),var(--sh)"><img src="${url(src)}" style="width:100%;display:block"></div>`;
    const h1 = 420, h2 = bigH - h1 - G, sw = (rw - G) / 2;
    out.push({
      name: 'overview-bento', w: 3120, h: 1800, loop: L, posterAt: 0,
      html: stage({ bg: GREY, ly: '45%' },
        tile(P, P, bigW, bigH, `<div class="abs" style="left:28px;top:28px;right:0;bottom:0;border-radius:14px 0 0 0;overflow:hidden;box-shadow:var(--hair)"><img class="m-scroll" src="${url(F.final)}" style="width:${bigW + 300}px;--dist:-${Math.round(((bigW + 300) * 3852) / 2880 - (bigH - 28))}px;--d:${L}s"></div>`, '#e7e7e2') +
        tile(rx, P, rw, h1, `<div class="abs" style="left:28px;top:24px;font:600 14px/1 Inter,sans-serif;color:rgba(16,17,20,.6)">My tasks: overdue, due today, upcoming</div>` + place({ x: 0, y: 0 }, '') + `<div class="abs m-bob" style="left:0;right:0;top:56px;bottom:0;--d:${L / 2}s;--amp:-6px">${panel(S + 'panel-my-tasks.png', pw)}</div>`, '#e7e7e2') +
        tile(rx, P + h1 + G, sw, h2, `<div class="abs" style="left:22px;top:22px;font:600 13px/1.2 Inter,sans-serif;color:rgba(16,17,20,.6)">Every goal opens a panel</div><div class="abs m-bob" style="left:0;right:0;top:52px;bottom:0;--d:${L}s;--amp:-5px">${panel(S + 'panel-hired.png', sw - 40)}</div>`, '#e7e7e2') +
        tile(rx + sw + G, P + h1 + G, sw, h2, `<div class="abs" style="left:22px;top:22px;font:600 13px/1.2 Inter,sans-serif;color:rgba(16,17,20,.6)">AI copilot on risk flags</div><div class="abs m-bob" style="left:0;right:0;top:52px;bottom:0;--d:${L / 2}s;--amp:-5px;--dl:-1s">${panel(S + 'panel-copilot.png', sw - 40)}</div>`, '#e7e7e2'))
    });
  }

  // ---------- slot 14: AI risk flag. Recruiter rows close-up; cursor clicks the flag and Copilot slides in (1556x1200) ----------
  {
    const L = 10;
    const rw = 640, rh = H(R.v1Flags, rw);
    const rx = 40, ry = 150;
    // flag text position inside v1Flags crop: Kaiya flag row at source y 1756+? -> measured: flag pill ~ css (66..580, 207..228) of the 1440 view at 0.5 => source (132..1160, 1908..1960)
    const k = rw / R.v1Flags[1].w;
    const fx = rx + (1000 - 80) * k, fy = ry + (1934 - 1640) * k;
    const kp = window_(36, 92, { from: 'opacity:0;translate:60px 0', to: 'opacity:1;translate:0 0', ease: 5 });
    const kh = keyframes({ 0: 'opacity:0', 30: 'opacity:0', 33: 'opacity:1', 92: 'opacity:1', 95: 'opacity:0', 100: 'opacity:0' });
    const cp = cursorPath([[0, 560, 520], [26, fx, fy, true], [40, fx + 10, fy + 6], [70, fx + 30, fy + 40], [96, 560, 520], [100, 560, 520]], L);
    const pw = 300;
    out.push({
      name: 'ai-flag', w: 1556, h: 1200, loop: L, posterAt: 6, css: kp.css + kh.css + cp.css,
      html: stage({ bg: GREY, ly: '45%' },
        tag('My recruiters, ranked by risk', rx, ry - 34, { fs: 14 }) +
        place({ x: rx, y: ry, z: 2 }, C(R.v1Flags, rw, { r: 16 })) +
        `<div class="abs" style="left:${rx + 8}px;top:${ry + (1904 - 1640) * k}px;width:${(1170 - 80) * k}px;height:${60 * k + 6}px;border-radius:8px;box-shadow:0 0 0 2px ${ACCENT};z-index:3;${anim(kh, L, 'linear')}"></div>` +
        place({ x: 778 - pw - 30, y: 90, z: 6 }, wrap(anim(kp, L), `<div class="card" style="width:${pw}px;--r:16px"><img src="${url(S + "panel-copilot.png")}" style="width:100%;display:block"></div>`)) +
        cp.html)
    });
  }

  // ---------- slot 15: heatmap with the highlighted datum. Target card + recruiter heatmap, ring hops over at-risk cells (1556x1200) ----------
  {
    const L = 10;
    const cw = 318, cx = 46, cy = 140;
    const hw = 640, hx = 390, hy = 165, hk = hw / R.heatMap[1].w, hh = H(R.heatMap, hw);
    // at-risk cells (source px): columns start 1176 + 270.6*c, rows start 2278 + 127*r
    const cells = [[0, 3], [1, 4], [2, 2], [1, 4]];
    let css = '';
    const rings = cells.map(([c, r], i) => {
      const x = hx + (1176 + 270.6 * c - 960) * hk, y = hy + (2278 + 127 * r - 2278) * hk, w = 270.6 * hk, h = 127 * hk;
      const a = i * 25;
      const k = keyframes({ 0: i === 0 ? 'opacity:1;scale:1' : 'opacity:0;scale:1.25', ...(i === 0 ? { 20: 'opacity:1;scale:1', 24: 'opacity:0;scale:1.25', 97: 'opacity:0;scale:1.25', 100: 'opacity:1;scale:1' } : { [a - 1]: 'opacity:0;scale:1.25', [a + 3]: 'opacity:1;scale:1', [a + 20]: 'opacity:1;scale:1', [a + 24]: 'opacity:0;scale:1.25', 100: 'opacity:0;scale:1.25' }) });
      css += k.css;
      return `<div class="abs" style="left:${x - 3}px;top:${y - 3}px;width:${w + 6}px;height:${h + 6}px;border-radius:6px;box-shadow:0 0 0 2.5px #0b0b0c, 0 10px 24px -6px rgba(194,80,74,.55);z-index:6;${anim(k, L)}"></div>`;
    }).join('');
    out.push({
      name: 'heatmap', w: 1556, h: 1200, loop: L, posterAt: 0, css,
      html: stage({ bg: GREY, ly: '45%' },
        tag('Average time to fill, against target', cx, cy - 34, { fs: 14 }) +
        place({ x: cx, y: cy, z: 4 }, C(R.heatCard, cw, { r: 16 }), drift(L, -5, 2)) +
        place({ x: hx, y: hy, z: 2 }, C(R.heatMap, hw, { r: 16 })) + rings +
        place({ x: hx + 10, y: hy + hh + 24, z: 5 }, chip('Who is behind, month by month', { x: 0, y: 0, color: '#c2504a', style: { position: 'relative' } })))
    });
  }

  // ---------- slots 16-18: drill-down panels. Click a metric, scrim, panel slides in over the overview (3120x1800) ----------
  const drill = (name, panelSrc, target, caption) => {
    const L = 10;
    const bw = 1160, bx = 56, by = 70, vh = 900 - by + 40;
    const k = bw / 2880; // base image scale (css px per source px)
    const pw = 520, pd = dims(panelSrc), ph = (pw * pd.h) / pd.w;
    const px = 1560 - 56 - pw, py = 96;
    // panel visible at frame 0 (poster), leaves at 58-66%, cursor clicks target at 76%, panel back 78-86%
    const kp = keyframes({ 0: 'translate:0 0;opacity:1', 58: 'translate:0 0;opacity:1', 66: 'translate:110px 0;opacity:0', 78: 'translate:110px 0;opacity:0', 86: 'translate:0 0;opacity:1', 100: 'translate:0 0;opacity:1' });
    const ks = keyframes({ 0: 'opacity:1', 58: 'opacity:1', 66: 'opacity:0', 77: 'opacity:0', 84: 'opacity:1', 100: 'opacity:1' });
    const tx = bx + target[0] * k, ty = by + 30 + target[1] * k;
    const cp = cursorPath([[0, 1240, 720], [56, 1240, 720], [74, tx, ty, true], [86, tx + 20, ty + 30], [100, 1240, 720]], L);
    return {
      name, w: 3120, h: 1800, loop: L, posterAt: 2, css: kp.css + ks.css + cp.css,
      html: stage({ bg: BLUE, lx: '40%', ly: '50%' },
        place({ x: bx, y: by, z: 1 }, `<div class="browser" style="width:${bw}px;--bar:30px;--r:14px"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">app.eightfold.ai/positions/overview</div><div style="width:39px"></div></div><div class="view" style="height:${vh}px"><img src="${url(F.iter3)}" style="width:100%"><div class="abs" style="inset:0;background:rgba(14,15,18,.32);${anim(ks, L, 'linear')}"></div></div></div>`) +
        place({ x: px, y: py, z: 5 }, wrap(anim(kp, L, 'cubic-bezier(.2,.7,.2,1)'), `<div class="card" style="width:${pw}px;--r:18px"><img src="${url(panelSrc)}" style="width:100%;display:block"></div>`)) +
        (caption ? place({ x: px, y: Math.min(py + ph + 22, 846), z: 6 }, chip(caption, { x: 0, y: 0, color: '#c2504a', style: { position: 'relative' } })) : '') +
        cp.html)
    };
  };
  // targets in source px of iter3 (Time to Fill insight card, donut card, Interview to offer card)
  out.push(drill('drill-time', S + 'drill-panel-8.png', [1090, 520], 'Split by department, location and stage'));
  out.push(drill('drill-open', S + 'drill-panel-6.png', [480, 1700], null));
  out.push(drill('drill-offer', S + 'drill-panel-7.png', [1780, 520], 'Dashed line = target'));

  // ---------- slot 21: design system, goal cards in default and hover states (3120x1400, still) ----------
  {
    const gw = 325, gap = 22, X = 780 - (4 * gw + 3 * gap) / 2, gh = H(R.goal(0, false), gw);
    const row = (hover, y) => [0, 1, 2, 3].map((i) => place({ x: X + i * (gw + gap), y, z: 3 }, C(R.goal(i, hover), gw, { r: 10 }))).join('');
    out.push({
      name: 'ds-goals', w: 3120, h: 1400,
      html: stage({ bg: GREY, ly: '50%' },
        tag('Goal cards: value, goal, six-month trend, status', X, 150, { fs: 15, ink: 'rgba(16,17,20,.75)' }) +
        tag('Default', X, 200) + row(false, 226) +
        tag('Hover: the card takes its metric colour', X, 226 + gh + 44) + row(true, 226 + gh + 70))
    });
  }

  // grain without blend mode: mix-blend-mode over composited (animated) layers paints rectangular patches
  const fix = '.stage .grain{mix-blend-mode:normal!important;opacity:.022!important}.stage.dark .grain{opacity:.03!important;filter:invert(1)}.stage{--sh:0 1px 2px rgba(16,17,20,.06),0 10px 24px -8px rgba(16,17,20,.12),0 28px 56px -20px rgba(16,17,20,.16);--sh-lg:0 1px 2px rgba(16,17,20,.06),0 14px 32px -10px rgba(16,17,20,.16),0 36px 64px -24px rgba(16,17,20,.22)}';
  for (const c of out) c.css = (c.css || '') + fix;
  return out;
};
