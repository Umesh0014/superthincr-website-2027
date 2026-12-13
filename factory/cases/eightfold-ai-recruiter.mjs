// Eightfold AI Recruiter: compositions for the case page (slots: see eightfold-ai-recruiter.slots.json).
// Raw screens: assets-src/eightfold-ai-recruiter/ (rendered at 2x from the "AI recruiter 1/2" and "2/2" design canvases; names sanitised).
import { stage, place, browser, laptop, card, crop, screen, chip, cursorPath, window_, keyframes, anim, url, dims } from '../lib.mjs';

const S = 'assets-src/eightfold-ai-recruiter/';
const A = (f) => S + f + '.png';
const BLUE = '#eaf1fb', GREY = '#f2f2ef', ACC = '#3b3bf5';
export const slug = 'eightfold-ai-recruiter';
const FLCSS = `.fl{filter:drop-shadow(0 24px 34px rgba(16,17,40,.22)) drop-shadow(0 4px 10px rgba(16,17,40,.12))}.fl .card{box-shadow:none}`;

// avatar bubble
const av = (f, size, extra = '') => `<div style="width:${size}px;height:${size}px;border-radius:50%;background:#fff url(${url(S + 'avatars/' + f + '.png')}) center/cover;box-shadow:0 0 0 4px #fff,var(--sh);${extra}"></div>`;
// wrap with an animation
const an = (k, loop, inner, extra = '') => `<div style="${anim(k, loop)};${extra}">${inner}</div>`;
const bob = (inner, d, amp, dl = 0) => `<div class="m-bob" style="--d:${d}s;--amp:${amp}px;--dl:${dl}s">${inner}</div>`;
const drift = (inner, d, amp, ax, dl = 0) => `<div class="m-drift" style="--d:${d}s;--amp:${amp}px;--ax:${ax}px;--dl:${dl}s">${inner}</div>`;
/** visible except between a% and b% (fade out / in), for loops whose frame 0 must be complete */
function gap(a, b, e = 3, hidden = 'opacity:0;translate:14px 0;scale:.94', shown = 'opacity:1;translate:0 0;scale:1') {
  return keyframes({ 0: shown, [a]: shown, [a + e]: hidden, [b - e]: hidden, [b]: shown, 100: shown });
}
const pill = (t, o = {}) => `<div style="display:inline-flex;align-items:center;gap:8px;padding:${o.pad || '9px 16px'};border-radius:999px;font:600 ${o.fs || 14}px/1 Inter,sans-serif;white-space:nowrap;background:${o.bg || '#fff'};color:${o.ink || '#0b0b0c'};box-shadow:var(--hair),var(--sh)">${t}</div>`;


// ---- modals in context: parent page in a browser, product scrim, modal centred at its true size ----
const MGR = A('manage-ai-recruiter');      // the page "Create AI Recruiter" opens from
const MK = 1912 / 2880, MH = 1268 / 1912;   // modal width share of the page, modal aspect
const mimg = (src) => `<img src="${url(src)}" style="display:block;width:100%;height:auto">`;
function modalWin(parent, inner, { w, h, url: u }) {
  const vh = h - 30, mw = w * MK, mh = mw * MH;
  return `<div class="browser" style="width:${w}px;--bar:30px;--r:12px"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">${u}</div><div style="width:39px"></div></div>` +
    `<div class="view" style="height:${vh}px"><img src="${url(parent)}"><div style="position:absolute;inset:0;background:rgba(12,14,22,.5)"></div>` +
    `<div style="position:absolute;left:${(w - mw) / 2}px;top:${(vh - mh) / 2}px;width:${mw}px;height:${mh}px;border-radius:${mw * 28 / 1912}px;overflow:hidden;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.35)">${inner}</div></div></div>`;
}

export const comps = () => {
  const out = [];

  // ---------- 0. HERO BACKGROUND (3360x1800): flat dark with one soft accent light low-left (replaces the template gradient) ----------
  out.push({ name: 'hero-bg', w: 3360, h: 1800, html: stage({ bg: '#0a0e1f', dark: true, accent: '#3b6cf5', lx: '10%', ly: '100%', lw: '50%', lh: '55%' }, '') });

  // ---------- 5. ABOUT 1 (1556x1040): pick a persona, cursor selects Michael ----------
  {
    const L = 8, P = A('create-recruiter-personas');
    const cards = [{ x: 79 }, { x: 793 }, { x: 1500 }].map((c) => card(P, { x: c.x, y: 843, w: 662, h: 822 }, 236, { r: 20 }));
    const ring = window_(34, 92, { from: 'opacity:0;scale:.96', to: 'opacity:1;scale:1' });
    const lift = keyframes({ 0: 'translate:0 0', 30: 'translate:0 0', 36: 'translate:0 -10px', 90: 'translate:0 -10px', 97: 'translate:0 0', 100: 'translate:0 0' });
    const cp = cursorPath([[0, 660, 480], [22, 392, 399], [32, 392, 399, true], [60, 392, 399], [85, 660, 480], [100, 660, 480]], L);
    out.push({
      name: 'personas', w: 1556, h: 1040, loop: L, css: ring.css + lift.css + cp.css,
      html: stage({ bg: BLUE },
        place({ x: 28, y: 130 }, bob(cards[0], 8, -5)) +
        place({ x: 271, y: 110, z: 3 }, an(lift, L, cards[1] + `<div style="position:absolute;inset:-6px;border-radius:24px;border:2.5px solid ${ACC};${anim(ring, L)}"></div>`, 'position:relative')) +
        place({ x: 514, y: 130 }, bob(cards[2], 8, -5, -4)) +
        place({ x: 28, y: 66 }, `<div class="label" style="position:relative;font-size:13px">Choose a persona to start with, or create your own</div>`) +
        cp.html)
    });
  }

  // ---------- 6. ABOUT 2 (1556x1040): completeness ring + interview process, isolated widgets ----------
  {
    const P = A('create-agent-page');
    out.push({
      name: 'setup-widgets', w: 1556, h: 1040, loop: 8,
      html: stage({ bg: BLUE },
        place({ x: 86, y: 52 }, drift(card(P, { x: 1788, y: 644, w: 878, h: 1410 }, 268, { r: 20 }), 8, -6, 4)) +
        place({ x: 384, y: 150, z: 3 }, drift(card(P, { x: 315, y: 2508, w: 1338, h: 1273 }, 330, { r: 20 }), 8, -8, -4, -4)) +
        place({ x: 300, y: 438, z: 5 }, bob(chip('5 interview stages set by the agent', { color: '#1fae7a', glass: true, style: { position: 'relative' } }), 4, -5)))
    });
  }

  // ---------- 7. ABOUT 3 (3120x1800): stepped carousel of the persona onboarding cards ----------
  {
    const L = 10, cw = 560, ch = cw * 2048 / 1920, step = cw + 56;
    const ids = [359, 360, 361, 362, 363];
    const f = {};
    for (let i = 0; i <= 5; i++) { f[i * 20] = `translate:${-i * step}px 0`; if (i < 5) f[i * 20 + 14] = `translate:${-i * step}px 0`; }
    const k = keyframes(f);
    const cards = [...ids, ...ids, ...ids.slice(0, 2)].map((id) => `<div class="screen" style="width:${cw}px;height:${ch}px;--r:26px;flex:none"><img src="${url(A('steven-' + id))}"></div>`).join('');
    out.push({
      name: 'persona-cards', w: 3120, h: 1800, loop: L, crf: 24,
      css: k.css,
      html: stage({ bg: BLUE, ly: '50%' },
        place({ x: 120, y: (900 - ch) / 2 }, `<div style="display:flex;gap:56px;${anim(k, L, 'cubic-bezier(.65,0,.25,1)')}">${cards}</div>`))
    });
  }

  // ---------- 9/10. FLOW (3120x1800): agent workflow node diagram with real UI leaves ----------
  {
    const L = 10, H = 52;
    const N = {
      R: { x: 70, y: 280, w: 160, t: 'Recruiter', dark: true },
      C: { x: 320, y: 280, w: 190, t: 'Create agent', acc: true },
      M1: { x: 610, y: 160, w: 200, t: 'Start from scratch', act: true }, M2: { x: 610, y: 280, w: 200, t: 'Copy existing' }, M3: { x: 610, y: 400, w: 200, t: 'Custom agent' },
      K1: { x: 920, y: 80, w: 200, t: 'Agent identity', act: true }, K2: { x: 920, y: 180, w: 200, t: 'Focus areas', act: true }, K3: { x: 920, y: 280, w: 200, t: 'Company policy', act: true }, K4: { x: 920, y: 380, w: 200, t: 'Safeguards', act: true }, K5: { x: 920, y: 480, w: 200, t: 'Interview plan', act: true },
      A1: { x: 1250, y: 130, w: 180, t: 'Screen', act: true }, A2: { x: 1250, y: 230, w: 180, t: 'Schedule' }, A3: { x: 1250, y: 330, w: 180, t: 'Feedback' }, A4: { x: 1250, y: 430, w: 180, t: 'Offer' },
    };
    const r = (n) => [N[n].x + N[n].w, N[n].y + H / 2], l = (n) => [N[n].x, N[n].y + H / 2], b = (n) => [N[n].x + N[n].w / 2, N[n].y + H];
    const elbow = ([x1, y1], [x2, y2], mx) => `M${x1} ${y1}H${mx}V${y2}H${x2}`;
    const paths = [elbow(r('R'), l('C'), 275)];
    ['M1', 'M2', 'M3'].forEach((m) => paths.push(elbow(r('C'), l(m), 560)));
    ['K1', 'K2', 'K3', 'K4', 'K5'].forEach((k) => paths.push(elbow(r('M1'), l(k), 865)));
    paths.push(elbow(r('M2'), l('K3'), 865), elbow(r('M3'), l('K5'), 865));
    ['A1', 'A2', 'A3', 'A4'].forEach((a) => paths.push(elbow(r('K3'), l(a), 1185)));
    // leaf connectors (to real UI cards below)
    const leaves = [
      { from: b('C'), to: [415, 610] }, { from: b('K5'), to: [1020, 610] }, { from: b('A4'), to: [1340, 610] },
    ];
    leaves.forEach((q) => paths.push(`M${q.from[0]} ${q.from[1]}V${q.to[1]}`));
    // active route, travelled by a pulse
    const act = `M${r('R')[0]} ${r('R')[1]}H275V${l('C')[1]}H${l('C')[0]}M${r('C')[0]} ${r('C')[1]}H560V${l('M1')[1]}H${l('M1')[0]}M${r('M1')[0]} ${r('M1')[1]}H865V${l('K1')[1]}H${l('K1')[0]}`;
    const act2 = `M${r('K3')[0]} ${r('K3')[1]}H1185V${l('A1')[1]}H${l('A1')[0]}`;
    const pulse = keyframes({ 0: 'stroke-dashoffset:120', 100: 'stroke-dashoffset:-1180' });
    const pulse2 = keyframes({ 0: 'stroke-dashoffset:120', 55: 'stroke-dashoffset:120', 85: 'stroke-dashoffset:-300', 100: 'stroke-dashoffset:-300' });
    const lit = (a, b2) => keyframes({ 0: 'scale:1', [a]: 'scale:1', [a + 3]: 'scale:1.06', [b2]: 'scale:1.06', [b2 + 4]: 'scale:1', 100: 'scale:1' });
    const lits = { C: lit(10, 80), M1: lit(25, 80), K1: lit(40, 80), A1: lit(72, 86) };
    const svg = `<svg width="1560" height="900" style="position:absolute;left:0;top:0;overflow:visible"><g fill="none" stroke="rgba(16,17,20,.2)" stroke-width="1.6" stroke-linejoin="round">${paths.map((d) => `<path d="${d}"/>`).join('')}</g>
      <g fill="none" stroke="${ACC}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="120 2000"><path d="${act}" style="${anim(pulse, L, 'linear')}"/><path d="${act2}" style="${anim(pulse2, L, 'linear')}"/></g></svg>`;
    const node = (k) => {
      const n = N[k];
      const bg = n.dark ? '#0b0b0c' : n.acc ? ACC : '#fff', ink = n.dark || n.acc ? '#fff' : '#0b0b0c';
      const dot = n.act && !n.acc ? `<span style="width:8px;height:8px;border-radius:50%;background:${ACC}"></span>` : '';
      const st = lits[k] ? anim(lits[k], L) + ';' : '';
      return `<div style="position:absolute;left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${H}px;border-radius:999px;background:${bg};color:${ink};display:flex;align-items:center;justify-content:center;gap:9px;font:600 17px/1 Inter,sans-serif;box-shadow:var(--hair),var(--sh);${st}">${dot}${n.t}</div>`;
    };
    const label = (t, x, y) => `<div class="label" style="left:${x}px;top:${y}px;font-size:13px">${t}</div>`;
    const M = A('modal-meet-nikhil');
    out.push({
      name: 'agent-flow', w: 3120, h: 1800, loop: L, crf: 24,
      css: pulse.css + pulse2.css + Object.values(lits).map((k) => k.css).join(''),
      html: stage({ bg: GREY, dots: true, ly: '40%' },
        svg + Object.keys(N).map(node).join('') +
        label('CREATE', 320, 250) + label('SET UP', 920, 50) + label('AGENT DOES', 1250, 100) +
        place({ x: 205, y: 610, z: 4 }, bob(card(M, { x: 164, y: 314, w: 1496, h: 520 }, 420, { r: 18 }), 8, -5)) +
        place({ x: 885, y: 610, z: 4 }, bob(card(A('create-agent-page'), { x: 315, y: 2508, w: 1338, h: 880 }, 270, { r: 18 }), 8, -5, -2.7)) +
        place({ x: 1215, y: 600, z: 4 }, bob(card(A('approval-card'), { x: 22, y: 72, w: 800, h: 845 }, 250, { r: 18 }), 8, -5, -5.3)))
    });
  }

  // ---------- 11. WIREFRAMES (3120x1800): one req through each role's touchpoints ----------
  {
    const L = 10, W = 356, xs = [30, 408, 786, 1164];
    const steps = ['Req approval', 'Req summary', 'AI screening', 'Interview booking'];
    const scr = `<div class="card" style="width:${W}px;--r:18px">${crop(A('candidate-screening-chat'), { x: 0, y: 0, w: 720, h: 170 }, W)}${crop(A('candidate-screening-chat'), { x: 0, y: 1540, w: 720, h: 470 }, W)}</div>`;
    const cards = [
      card(A('approval-card'), { x: 22, y: 72, w: 800, h: 845 }, W, { r: 18 }),
      card(A('next-steps-card'), { x: 0, y: 72, w: 800, h: 1010 }, W, { r: 18 }),
      scr,
      card(A('booking'), { x: 41, y: 41, w: 960, h: 915 }, W, { r: 18 }),
    ];
    let css = '';
    const html = xs.map((x, i) => {
      const a = i * 25;
      const up = keyframes({ 0: 'translate:0 0', [a]: 'translate:0 0', [a + 4]: 'translate:0 -16px', [a + 22]: 'translate:0 -16px', [a + 25]: 'translate:0 0', 100: 'translate:0 0' });
      const fill = keyframes({ 0: 'background:#fff;color:#0b0b0c', [a]: 'background:#fff;color:#0b0b0c', [a + 3]: `background:${ACC};color:#fff`, [a + 22]: `background:${ACC};color:#fff`, [a + 25]: 'background:#fff;color:#0b0b0c', 100: 'background:#fff;color:#0b0b0c' });
      css += up.css + fill.css;
      return place({ x, y: 190, w: W }, `<div style="display:flex;justify-content:center"><div style="display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:999px;font:600 15px/1 Inter,sans-serif;box-shadow:var(--hair),var(--sh);${anim(fill, L)}"><span style="opacity:.55">0${i + 1}</span>${steps[i]}</div></div>`) +
        place({ x, y: 280, z: 3 }, an(up, L, cards[i]));
    }).join('');
    const line = `<div style="position:absolute;left:${xs[0] + W / 2}px;right:${1560 - xs[3] - W / 2}px;top:209px;border-top:1.6px dashed rgba(16,17,20,.22)"></div>`;
    out.push({ name: 'role-flow', w: 3120, h: 1800, loop: L, crf: 24, css, html: stage({ bg: GREY, ly: '55%' }, line + html) });
  }

  // ---------- 12. RECRUITER DASHBOARD (3120x1800): agent list + zoomed status chips + cursor ----------
  {
    const L = 10, P = A('recruiter-agents-list'), bw = 1150, k = bw / 2880;
    const kc = gap(80, 97, 4, 'opacity:0;scale:.92;translate:-30px 10px', 'opacity:1;scale:1;translate:0 0');
    const bx = 70, by = 60, btn = [bx + 2628 * k, by + 30 + 250 * k];
    const cp = cursorPath([[0, 860, 640], [30, btn[0] - 6, btn[1] - 4], [38, btn[0] - 6, btn[1] - 4, true], [60, btn[0] - 6, btn[1] - 4], [92, 860, 640], [100, 860, 640]], L);
    out.push({
      name: 'agent-list', w: 3120, h: 1800, loop: L, crf: 24, css: kc.css + cp.css,
      html: stage({ bg: BLUE, lx: '30%' },
        place({ x: bx, y: by, w: bw }, browser(P, { w: bw, h: 780, url: 'app.eightfold.ai/agents' })) +
        place({ x: 930, y: 400, z: 6 }, an(kc, L, card(P, { x: 30, y: 440, w: 790, h: 176 }, 560, { r: 22, ring: true }), 'transform-origin:0 0')) +
        place({ x: 1000, y: 560, z: 6 }, an(kc, L, chip('35 AI recruiters, 25 assisted, 5 disabled', { glass: true, color: ACC, style: { position: 'relative' } }))) + cp.html)
    });
  }

  // ---------- 13. INTERVIEW PLAN (3120x1200): plan scrolling + a round with several interviews pulled out ----------
  {
    const L = 10, P = A('interview-plan-rounds');
    const kc = gap(82, 97, 4, 'opacity:0;scale:.94;translate:-24px 0', 'opacity:1;scale:1;translate:0 0');
    out.push({
      name: 'interview-plan', w: 3120, h: 1200, loop: L, crf: 24, css: kc.css,
      html: stage({ bg: BLUE, lx: '35%' },
        place({ x: 70, y: 40, w: 860 }, browser(P, { w: 860, h: 520, url: 'app.eightfold.ai/positions/ux-designer', scroll: -360, d: L + 's' })) +
        place({ x: 860, y: 120, z: 5 }, an(kc, L, card(P, { x: 131, y: 1393, w: 1550, h: 864 }, 620, { r: 22, ring: true }))) +
        place({ x: 905, y: 500, z: 6 }, an(kc, L, chip('One round, several interviews, each with its own prompts', { glass: true, color: ACC, style: { position: 'relative' } }))))
    });
  }

  // ---------- 14. HISTORY / OVERVIEW (3120x1800): laptop overview scrolling + pipeline health callout ----------
  {
    const L = 10;
    const kc = gap(82, 97, 4, 'opacity:0;scale:.94;translate:0 20px', 'opacity:1;scale:1;translate:0 0');
    out.push({
      name: 'overview', w: 3120, h: 1800, loop: L, crf: 24, css: kc.css,
      html: stage({ bg: BLUE, lx: '38%' },
        place({ x: 60, y: 90, w: 1040 }, laptop(A('recruiters-overview'), { w: 1040, scroll: true, d: L + 's' })) +
        place({ x: 900, y: 430, z: 5 }, an(kc, L, drift(card(A('pipeline-health'), { x: 0, y: 0, w: 1840, h: 1144 }, 600, { r: 22 }), 10, -6, 4))))
    });
  }

  // ---------- 16. MEET NIKHIL (3120x1800): the Create AI recruiter modal over Manage AI Recruiter (scrim), cursor clicks Regenerate, persona options fan out ----------
  {
    const L = 10, W = 1120, BX = 70, BY = 60, mw = W * MK, k = mw / 1912;
    const mx = BX + (W - mw) / 2, my = BY + 30 + (750 - mw * MH) / 2;
    const rg = [mx + 1506 * k, my + 366 * k];
    const cp = cursorPath([[0, 1240, 760], [18, rg[0] - 4, rg[1] - 2], [26, rg[0] - 4, rg[1] - 2, true], [55, rg[0] - 4, rg[1] - 2], [88, 1240, 760], [100, 1240, 760]], L);
    const opts = ['a2', 'a3', 'a4'];
    let css = cp.css;
    const fan = opts.map((f, i) => {
      const kk = gap(8 + i * 2, 30 + i * 4, 4, 'opacity:0;translate:-60px 0;scale:.7', 'opacity:1;translate:0 0;scale:1');
      css += kk.css;
      return place({ x: 1250, y: 230 + i * 140, z: 6 }, an(kk, L, av(f, 96)));
    }).join('');
    const lab = gap(8, 32, 4, 'opacity:0;translate:0 8px', 'opacity:1;translate:0 0'); css += lab.css;
    out.push({
      name: 'meet-nikhil', w: 3120, h: 1800, loop: L, crf: 24, css,
      html: stage({ bg: BLUE, lx: '42%' },
        place({ x: BX, y: BY, w: W }, modalWin(MGR, mimg(A('modal-meet-nikhil')), { w: W, h: 780, url: 'app.eightfold.ai/configure/ai-recruiter' })) +
        place({ x: 1370, y: 390, z: 6 }, an(lab, L, pill('Regenerate persona', { fs: 13 }))) + fan +
        place({ x: 40, y: 806, z: 6 }, bob(chip(`${av('nikhil', 34, 'box-shadow:none')}Named, voiced and toned like a teammate`, { dot: false, glass: true, style: { position: 'relative', padding: '8px 16px 8px 8px' } }), 5, -6)) + cp.html)
    });
  }

  // ---------- 17. PERMITTED ACTIONS (1556x1200): same modal over its page; its body steps between hiring locations and permitted actions ----------
  {
    const L = 8;
    const kx = keyframes({ 0: 'opacity:0', 42: 'opacity:0', 50: 'opacity:1', 86: 'opacity:1', 94: 'opacity:0', 100: 'opacity:0' });
    const body = mimg(A('modal-permitted-actions')) + `<div style="position:absolute;inset:0;${anim(kx, L)}">${mimg(A('modal-locations'))}</div>`;
    out.push({
      name: 'permissions', w: 1556, h: 1200, loop: L, css: kx.css,
      html: stage({ bg: BLUE, lx: '40%' },
        place({ x: 59, y: 40, w: 660 }, modalWin(MGR, body, { w: 660, h: 470, url: 'app.eightfold.ai/configure/ai-recruiter' })) +
        place({ x: 40, y: 530, z: 7 }, bob(chip('Recruiters choose what the agent may do', { color: '#1fae7a', glass: true, style: { position: 'relative' } }), 5, -5, -2)))
    });
  }

  // ---------- 18. AGENT ANSWER (1556x1200): last modal step (chat with Nikhil) over its page, capabilities stepping out ----------
  {
    const L = 8, W = 660, P = A('modal-nikhil-chat');
    const pills = [[279, 635, 256], [279, 707, 352], [279, 778, 289], [279, 849, 394]];
    let css = '';
    const outP = pills.map(([x, y, w], i) => {
      const kk = gap(62 + i * 3, 80 + i * 4);
      css += kk.css;
      return place({ x: 560 + i * 8, y: 196 + i * 54, z: 6 }, `<div class="fl">` + an(kk, L, card(P, { x: x - 6, y: y - 6, w: w + 12, h: 62 }, (w + 12) * 0.42, { r: 16 })) + '</div>');
    }).join('');
    out.push({
      name: 'agent-answer', w: 1556, h: 1200, loop: L, css: FLCSS + css,
      html: stage({ bg: BLUE, lx: '40%' },
        place({ x: 20, y: 60, w: W }, modalWin(MGR, mimg(P), { w: W, h: 470, url: 'app.eightfold.ai/configure/ai-recruiter' })) + outP)
    });
  }

  // ---------- 19. TEAM VIEWS (3120x1800): TA manager, hiring manager and candidate windows layered ----------
  {
    const L = 10;
    const tag = (t, c) => chip(t, { color: c, glass: false, style: { position: 'relative' } });
    out.push({
      name: 'team-views', w: 3120, h: 1800, loop: L, crf: 24,
      html: stage({ bg: BLUE, lx: '50%' },
        place({ x: 60, y: 96, w: 820 }, browser(A('recruiters-overview-app'), { w: 820, h: 760, url: 'app.eightfold.ai/overview', scroll: true, d: L + 's' })) +
        place({ x: 70, y: 40 }, tag('TA manager', '#e6a100')) +
        place({ x: 760, y: 70, w: 740, z: 3 }, bob(browser(A('create-agent-chat'), { w: 740, url: 'app.eightfold.ai/agents/create' }), 10, -5)) +
        place({ x: 1340, y: 26, z: 4 }, tag('Hiring manager', ACC)) +
        place({ x: 880, y: 450, w: 600, z: 5 }, bob(browser(A('candidate-dashboard'), { w: 600, h: 400, url: 'careers.eightfold.ai' }), 10, -7, -5)) +
        place({ x: 1350, y: 812, z: 6 }, tag('Candidate', '#1fae7a')))
    });
  }
  return out;
};
