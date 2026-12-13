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
  out.push({ name: 'hero-bg', w: 2880, h: 1542, html: stage({ bg: '#0a0e1f', dark: true, accent: '#3b6cf5', lx: '16%', ly: '92%', lw: '44%', lh: '46%' }, '') });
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

  // ---------- side panels in context ----------
  // Eightfold side panels are 480 x 900 CSS (source 960 x 1800) and dock to the right edge of a 1440 x 900 viewport over a dimmed page.
  // dockView draws that viewport at scale s inside a browser: page (optionally scrolling), scrim, docked panel(s).
  const VW = 1440, VH = 900, SCRIM = 'rgba(16,17,20,.42)';
  const dockView = ({ bw, page, pageY, panels, scrim, bar = 32, vh }) => {
    const s = bw / VW;
    const viewH = vh ?? VH * s;
    const pg = typeof pageY === 'number'
      ? `<img src="${url(page)}" style="position:absolute;left:0;top:${-pageY * s}px;width:${bw}px;max-width:none">`
      : `<img src="${url(page)}" style="position:absolute;left:0;top:0;width:${bw}px;max-width:none;${pageY.style}">`;
    const sc = scrim ? `<div class="abs" style="inset:0;background:${SCRIM};${scrim}"></div>` : '';
    const pn = panels.map(([src, style]) => `<div class="abs" style="right:0;top:0;width:${480 * s}px;height:${VH * s}px;filter:drop-shadow(-10px 0 28px rgba(16,17,20,.22));${style}"><img src="${url(src)}" style="width:100%;display:block"></div>`).join('');
    return `<div class="browser" style="width:${bw}px;--bar:${bar}px;--r:14px"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">app.eightfold.ai/positions/overview</div><div style="width:39px"></div></div><div class="view" style="height:${viewH}px;background:#fff">${pg}${sc}${pn}</div></div>`;
  };
  const slideK = (o) => keyframes(o.reduce((a, [p, open]) => ({ ...a, [p]: open ? 'translate:0 0' : 'translate:105% 0' }), {}));
  const fadeK = (o) => keyframes(o.reduce((a, [p, open]) => ({ ...a, [p]: open ? 'opacity:1' : 'opacity:0' }), {}));

  // ---------- slot 13: TA manager overview in a browser. Page scrolls to My recruiters; "View all" docks the My tasks panel (3120x1800) ----------
  {
    const L = 12, bw = 1260, s = bw / VW, bx = (1560 - bw) / 2, by = 40, bar = 32;
    const maxY = 3852 / 2 - VH; // page css scroll range
    const kPage = keyframes({ 0: 'translate:0 0', 54: 'translate:0 0', 68: `translate:0 ${-760 * s}px`, 84: `translate:0 ${-760 * s}px`, 97: 'translate:0 0', 100: 'translate:0 0' });
    const open = [[0, 0], [20, 0], [26, 1], [44, 1], [49, 0], [100, 0]];
    const kP = slideK(open), kS = fadeK(open);
    const vx = (x) => bx + x * s, vy = (y) => by + bar + y * s;
    const cp = cursorPath([[0, vx(1000), vy(700)], [10, vx(1000), vy(700)], [18, vx(1328), vy(370), true], [30, vx(1180), vy(330)], [42, vx(1180), vy(300)], [45, vx(1407), vy(45), true], [56, vx(900), vy(640)], [80, vx(860), vy(600)], [100, vx(1000), vy(700)]], L);
    out.push({
      name: 'overview-tasks', w: 3120, h: 1800, loop: L, posterAt: 0, css: kPage.css + kP.css + kS.css + cp.css,
      html: stage({ bg: BLUE, lx: '50%', ly: '55%' },
        place({ x: bx, y: by, z: 2 }, dockView({ bw, bar, page: F.final, pageY: { style: anim(kPage, L, 'cubic-bezier(.55,.05,.35,1)') }, scrim: anim(kS, L, 'linear'), panels: [[S + 'panel-my-tasks.png', anim(kP, L, 'cubic-bezier(.2,.7,.2,1)')]] })) +
        cp.html)
    });
  }

  // ---------- slot 14: AI risk flag. Viewport bleeds off the stage; the flagged row is zoomed out front; clicking the flag docks Copilot (1556x1200) ----------
  {
    const L = 10, bw = 980, s = bw / VW, bar = 30, bx = 778 - 26 - bw, by = 44;
    const pageY = 760; // page css: My recruiters rows in view
    const open = [[0, 1], [44, 1], [49, 0], [72, 0], [78, 1], [100, 1]];
    const kP = slideK(open), kS = fadeK(open);
    const rowR = [F.v1, { x: 80, y: 2262, w: 1140, h: 226 }];
    const cw = 400, ck = cw / rowR[1].w, cx = 18, cy = 392;
    // flag pill inside the crop: source x 132..1166, y 2422..2462
    const fx = cx + (420 - 80) * ck, fy = cy + (2442 - 2262) * ck;
    const ring = `<div class="abs" style="left:${cx + (126 - 80) * ck}px;top:${cy + (2418 - 2262) * ck}px;width:${(1170 - 126) * ck}px;height:${50 * ck}px;border-radius:7px;box-shadow:0 0 0 2px ${ACCENT};z-index:7;${anim(kS, L, 'linear')}"></div>`;
    const px0 = bx + bw - 480 * s; // panel left edge on stage
    const cp = cursorPath([[0, px0 + 200, 520], [38, px0 + 190, 540], [45, bx + bw - 22, by + bar + 24, true], [56, 420, 560], [70, fx, fy, true], [84, px0 + 210, 500], [100, px0 + 200, 520]], L);
    out.push({
      name: 'ai-flag-dock', w: 1556, h: 1200, loop: L, posterAt: 0.5, css: kP.css + kS.css + cp.css,
      html: stage({ bg: GREY, ly: '45%' },
        place({ x: bx, y: by, z: 2 }, dockView({ bw, bar, page: F.v1, pageY, scrim: anim(kS, L, 'linear'), panels: [[S + 'panel-copilot.png', anim(kP, L, 'cubic-bezier(.2,.7,.2,1)')]] })) +
        place({ x: cx, y: cy, z: 6 }, C(rowR, cw, { r: 14 }), drift(L, -4, 2)) + ring +
        cp.html)
    });
  }

  // ---------- slot 15: org goals against target. Four final goal cards; the cursor hovers each and it takes its metric colour (1556x1200) ----------
  {
    const L = 10, gw = 356, gap = 18, gh = H(R.goal(0, false), gw), X = (778 - 2 * gw - gap) / 2, Y = (600 - 2 * gh - gap) / 2 + 18;
    let css = '';
    const pos = [0, 1, 2, 3].map((i) => [X + (i % 2) * (gw + gap), Y + Math.floor(i / 2) * (gh + gap)]);
    const cards = pos.map(([x, y], i) => {
      const a = 4 + i * 24, b = a + 20;
      const k = keyframes({ 0: 'opacity:0', [a]: 'opacity:0', [a + 2]: 'opacity:1', [b]: 'opacity:1', [b + 2]: 'opacity:0', 100: 'opacity:0' });
      const lift = keyframes({ 0: 'translate:0 0', [a]: 'translate:0 0', [a + 2]: 'translate:0 -6px', [b]: 'translate:0 -6px', [b + 2]: 'translate:0 0', 100: 'translate:0 0' });
      css += k.css + lift.css;
      return place({ x, y, z: 4 }, wrap(anim(lift, L), `<div style="position:relative">${C(R.goal(i, false), gw, { r: 12 })}<div class="abs" style="inset:0;${anim(k, L, 'linear')}">${C(R.goal(i, true), gw, { r: 12 })}</div></div>`));
    }).join('');
    const pts = [[0, pos[0][0] + 200, pos[0][1] + gh + 40]];
    pos.forEach(([x, y], i) => { pts.push([4 + i * 24 - 2, x + 250, y + 70]); pts.push([4 + i * 24 + 18, x + 262, y + 78]); });
    pts.push([100, pos[0][0] + 200, pos[0][1] + gh + 40]);
    const cp = cursorPath(pts, L); css += cp.css;
    out.push({
      name: 'org-goals', w: 1556, h: 1200, loop: L, posterAt: 0, css,
      html: stage({ bg: GREY, ly: '45%' },
        tag('Org level goals: value, six-month trend, status against target', X, Y - 34, { fs: 14 }) + cards + cp.html)
    });
  }

  // ---------- slots 16-18: drill-down. Final overview; click a goal card, scrim, the metric's side panel docks right at its true width (3120x1800) ----------
  const drill = (name, panelSrc, target) => {
    const L = 10, bw = 1260, s = bw / VW, bx = (1560 - bw) / 2, by = 40, bar = 32;
    const open = [[0, 1], [50, 1], [56, 0], [76, 0], [83, 1], [100, 1]];
    const kP = slideK(open), kS = fadeK(open);
    const vx = (x) => bx + x * s, vy = (y) => by + bar + y * s;
    const px = 960 + 60; // inside the panel, over the bars
    const cp = cursorPath([[0, vx(px + 150), vy(560)], [22, vx(px + 190), vy(300)], [40, vx(px + 120), vy(620)], [48, vx(1398), vy(48)], [51, vx(1398), vy(48), true], [62, vx(target[0] + 30), vy(target[1] + 40)], [74, vx(target[0]), vy(target[1])], [75, vx(target[0]), vy(target[1]), true], [88, vx(px + 140), vy(520)], [100, vx(px + 150), vy(560)]], L);
    return {
      name, w: 3120, h: 1800, loop: L, posterAt: 0.4, css: kP.css + kS.css + cp.css,
      html: stage({ bg: BLUE, lx: '40%', ly: '50%' },
        place({ x: bx, y: by, z: 1 }, dockView({ bw, bar, page: F.final, pageY: 0, scrim: anim(kS, L, 'linear'), panels: [[panelSrc, anim(kP, L, 'cubic-bezier(.2,.7,.2,1)')]] })) +
        cp.html)
    };
  };
  // targets: goal card centres in page css of the final overview (cards at source x 80+690i, y 1090, 650 x 250)
  const goalC = (i) => [(80 + 690 * i + 400) / 2, (1090 + 150) / 2];
  out.push(drill('drill-time-hifi', S + 'panel-time-to-hire.png', goalC(1)));
  out.push(drill('drill-match-hifi', S + 'panel-match.png', goalC(2)));
  out.push(drill('drill-offer-hifi', S + 'panel-offer.png', goalC(3)));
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

  // ---------- slots 34-35: design system charts, replacing the grey/red wireframe components with the final hi-fi ones (1557x1200, still) ----------
  {
    const dsTag = (t, dark) => tag(t, 22, 22, { fs: 11, ink: dark ? 'rgba(255,255,255,.55)' : 'rgba(16,17,20,.5)', style: 'font-weight:500' });
    const bars = [S + 'panel-offer.png', { x: 0, y: 390, w: 960, h: 650 }];
    const bw = 520, bh = H(bars, bw);
    out.push({ name: 'ds-bars-hifi', w: 1556, h: 1200, html: stage({ bg: GREY, ly: '50%' }, dsTag('/breakdown bars') + place({ x: (778 - bw) / 2, y: (600 - bh) / 2 + 10, z: 2 }, C(bars, bw, { r: 16 }))) });
    const mon = [S + 'panel-time-bars.png', { x: 20, y: 170, w: 920, h: 750 }];
    const mw = 440, mh = H(mon, mw);
    out.push({ name: 'ds-monthly-hifi', w: 1556, h: 1200, html: stage({ bg: DARK, dark: true, accent: ACCENT, lx: '85%', ly: '95%', lw: '40%', lh: '40%' }, dsTag('/monthly trend against goal', true) + place({ x: (778 - mw) / 2, y: (600 - mh) / 2 + 10, z: 2 }, C(mon, mw, { r: 16 }))) });
  }

  // grain without blend mode: mix-blend-mode over composited (animated) layers paints rectangular patches
  const fix = '.stage .grain{mix-blend-mode:normal!important;opacity:.022!important}.stage.dark .grain{opacity:.03!important;filter:invert(1)}.stage{--sh:0 1px 2px rgba(16,17,20,.06),0 10px 24px -8px rgba(16,17,20,.12),0 28px 56px -20px rgba(16,17,20,.16);--sh-lg:0 1px 2px rgba(16,17,20,.06),0 14px 32px -10px rgba(16,17,20,.16),0 36px 64px -24px rgba(16,17,20,.22)}';
  for (const c of out) c.css = (c.css || '') + fix;
  return out;
};
