// Eightfold Career Hub: factory compositions (real 2x screens from assets-src/eightfold-career-hub/).
import { stage, place, laptop, browser, card, crop, screen, chip, cursorPath, window_, keyframes, anim, url } from '../lib.mjs';
const S = 'assets-src/eightfold-career-hub/';
const BLUE = '#eaf1fb', MINT = '#e6f5ee';
export const slug = 'eightfold-career-hub';

// source-pixel regions (screens are 2880 wide, 2x)
const R = {
  jobSpot: [S + 'home-employee-feed.png', { x: 1282, y: 936, w: 542, h: 655 }],
  jobStrong: [S + 'home-employee-feed.png', { x: 706, y: 936, w: 541, h: 655 }],
  tasks: [S + 'home-employee-feed.png', { x: 2163, y: 562, w: 645, h: 569 }],
  calendar: [S + 'home-employee-feed.png', { x: 2163, y: 1166, w: 645, h: 432 }],
  filters: [S + 'home-employee-feed.png', { x: 536, y: 559, w: 1577, h: 147 }],
  taskProgress: [S + 'home-employee-feed.png', { x: 2265, y: 698, w: 510, h: 144 }],
  profileTop: [S + 'onboarding-almost-there.png', { x: 864, y: 318, w: 1152, h: 300 }],
  almost: [S + 'onboarding-almost-there.png', { x: 98, y: 814, w: 1054, h: 324 }],
  toast: [S + 'onboarding-almost-there.png', { x: 595, y: 189, w: 1689, h: 127 }],
  skillsModal: [S + 'onboarding-review-skills.png', { x: 800, y: 240, w: 1280, h: 1442 }],
  skillChips: [S + 'onboarding-review-skills.png', { x: 850, y: 922, w: 1080, h: 230 }],
  nextRole: [S + 'planner-career-paths-top.png', { x: 536, y: 884, w: 720, h: 420 }],
  matchLines: [S + 'marketplace-project-matches.png', { x: 84, y: 1135, w: 600, h: 142 }],
  director: [S + 'planner-career-paths-top.png', { x: 1993, y: 886, w: 720, h: 418 }],
  interestsBtn: [S + 'planner-career-paths-top.png', { x: 2090, y: 626, w: 726, h: 88 }],
  ceo: [S + 'planner-welcome-ceo.png', { x: 800, y: 200, w: 1280, h: 1845 }],
  leadRow: [S + 'marketplace-candidate-leads.png', { x: 850, y: 1159, w: 1879, h: 151 }],
  projCard: [S + 'marketplace-candidate-leads.png', { x: 75, y: 569, w: 645, h: 540 }],
  platform: [S + 'marketplace-project-matches.png', { x: 2153, y: 1031, w: 573, h: 464 }],
  design: [S + 'marketplace-project-matches.png', { x: 2153, y: 1545, w: 573, h: 464 }],
  matched: [S + 'marketplace-project-matches.png', { x: 75, y: 641, w: 645, h: 796 }],
  skillBased: [S + 'marketplace-post-project.png', { x: 1071, y: 1231, w: 737, h: 559 }],
};
const C = (k, w, o) => card(R[k][0], R[k][1], w, o);
const hOf = (k, w) => (R[k][1].h * w) / R[k][1].w;
const wrap = (style, inner) => `<div style="${style}">${inner}</div>`;
const DS = `.card{box-shadow:none!important;filter:drop-shadow(0 26px 40px rgba(16,24,40,.16)) drop-shadow(0 4px 10px rgba(16,24,40,.08))}`;
const drift = (d, amp, ax = 4, dl = 0) => ({ motion: 'm-drift', vars: { '--d': d + 's', '--amp': amp + 'px', '--ax': ax + 'px', '--dl': dl + 's' } });

export const comps = () => {
  const out = [];

  // ---------- slot 4: profile card with orbiting skill / role cards (1556x1200) ----------
  {
    const L = 8, k1 = window_(12, 88, { from: 'opacity:0;scale:.9', to: 'opacity:1;scale:1' });
    const aw = 360;
    const anchor = `<div class="card" style="width:${aw}px;--r:18px">${crop(...R.profileTop, aw)}<div style="height:1px;background:rgba(16,17,20,.06)"></div>${crop(...R.almost, aw)}</div>`;
    out.push({
      name: 'profile-orbit', w: 1556, h: 1200, loop: L, css: k1.css,
      html: stage({ bg: BLUE, ly: '50%' },
        place({ x: 209, y: 172, z: 4 }, anchor, drift(L, -6, 3)) +
        place({ x: 28, y: 92, z: 3 }, C('jobSpot', 172, { r: 14 }), drift(L, 8, -4, -2)) +
        place({ x: 498, y: 40, z: 3 }, C('nextRole', 250, { r: 14 }), drift(L / 2, -7, 4, -1)) +
        place({ x: 446, y: 460, z: 5 }, C('skillChips', 300, { r: 14 }), drift(L, -8, -5, -4)) +
        place({ x: 50, y: 452, z: 5 }, C('taskProgress', 210, { r: 14 }), drift(L / 2, 6, 3, -3)) +
        `<div class="abs" style="left:500px;top:196px;z-index:6;${anim(k1, L)}">${chip('Strong match', { x: 0, y: 0, color: '#2a9fd6' })}</div>`)
    });
  }

  // ---------- slot 5: profile + opportunities layered windows with cursor + callout (3244x2032) ----------
  {
    const L = 10;
    const ox = 900, oy = 404, ow = 620, k = ow / 2880;
    const tx = ox + (2153 + 286) * k, ty = oy + 30 + (1031 + 232) * k;
    const cp = cursorPath([[0, 640, 640], [28, tx, ty, true], [60, tx, ty], [88, 640, 640], [100, 640, 640]], L);
    const kc = window_(31, 86, { from: 'opacity:0;scale:.9;translate:30px 20px', to: 'opacity:1;scale:1;translate:0 0' });
    out.push({
      name: 'layered', w: 3244, h: 2032, loop: L, css: cp.css + kc.css,
      html: stage({ bg: BLUE, lx: '45%', ly: '40%' },
        place({ x: 98, y: 82, z: 1 }, browser(S + 'home-employee-feed-full.png', { w: 1000, h: 700, url: 'careerhub.eightfold.ai/home', scroll: -1100, d: L + 's' })) +
        place({ x: ox, y: oy, z: 3 }, browser(S + 'marketplace-project-matches.png', { w: ow, h: 510, url: 'careerhub.eightfold.ai/projects' }), drift(L, -6, -3)) +
        place({ x: 1250, y: 250, z: 6 }, wrap(anim(kc, L) + ';transform-origin:60% 80%', C('platform', 270, { r: 18, ring: true }))) +
        cp.html)
    });
  }

  // ---------- slot 13: the guided review steps IN CONTEXT: modal over the dimmed profile page + zoomed callout (3120x1200) ----------
  {
    const L = 8, n = 4, bw = 800, k = bw / 2880, bx = 70, by = 40, vh = 1800 * k;
    const mods = ['onboarding-review-experience.png', 'onboarding-review-skills.png', 'onboarding-goals.png', 'onboarding-preferences.png'];
    // step i visible for 1/n of the loop, cross-fading at the edges (seamless)
    const seq = (i) => { const s0 = (i * 100) / n, s1 = ((i + 1) * 100) / n, f = 2.5;
      if (i === 0) return keyframes({ 0: 'opacity:1', [s1 - f]: 'opacity:1', [s1]: 'opacity:0', [100 - f]: 'opacity:0', 100: 'opacity:1' });
      if (i === n - 1) return keyframes({ 0: 'opacity:0', [s0 - f]: 'opacity:0', [s0]: 'opacity:1', [100 - f]: 'opacity:1', 100: 'opacity:0' });
      return keyframes({ 0: 'opacity:0', [s0 - f]: 'opacity:0', [s0]: 'opacity:1', [s1 - f]: 'opacity:1', [s1]: 'opacity:0', 100: 'opacity:0' }); };
    const ks = mods.map((_, i) => seq(i));
    const M = { x: 802, y: 242, w: 1276, h: 1440 };            // the step modal, inset 2px to drop the backdrop corners
    const mw = M.w * k, mx = bx + 802 * k, my = by + 30 + (1662 - 1440) * k; // covers the welcome modal exactly, same centre
    const modal = mods.map((m, i) => `<div class="abs" style="left:${mx}px;top:${my}px;z-index:3;${anim(ks[i], L, 'linear')}">${crop(S + m, M, mw, { r: 8 })}</div>`).join('');
    const Z = { x: 802, y: 640, w: 1276, h: 700 }, zw = 600;   // zoomed callout: title, stepper and the step body
    const zoom = mods.map((m, i) => `<div class="abs" style="left:0;top:0;${anim(ks[i], L, 'linear')}">${crop(S + m, Z, zw, { r: 18 })}</div>`).join('');
    const cx = mx + (1336 - 800) * k + 10, cy = my + (1108 * 1.44 - 242) * k;
    const cp = cursorPath([[0, cx + 60, cy + 40], [18, cx, cy, true], [28, cx + 60, cy + 40], [43, cx, cy, true], [53, cx + 60, cy + 40], [68, cx, cy, true], [78, cx + 60, cy + 40], [93, cx, cy, true], [100, cx + 60, cy + 40]], L);
    out.push({
      name: 'steps', w: 3120, h: 1200, loop: L, css: DS + ks.map((x) => x.css).join('') + cp.css,
      html: stage({ bg: BLUE, lx: '60%', ly: '50%', lw: '45%' },
        place({ x: bx, y: by, z: 1 }, browser(S + 'onboarding-welcome-modal.png', { w: bw, url: 'careerhub.eightfold.ai/profile' })) + modal +
        place({ x: 920, y: 130, z: 4 }, `<div class="card" style="width:${zw}px;height:${(Z.h * zw) / Z.w}px;--r:18px;position:relative">${zoom}</div>`, drift(L, -6, 0)) +
        chip('5 short steps, each one skippable', { x: 920, y: 470, color: '#1a73b8' }) +
        cp.html)
    });
  }

  // ---------- slot 14: career planner: welcome modal in context (real scrim) -> See career paths -> paths scroll (3120x1801) ----------
  {
    const L = 10, bw = 1100, k = bw / 2880, bx = 230, by = 46, vh = 2048 * k;
    const km = keyframes({ 0: 'opacity:1', 44: 'opacity:1', 49: 'opacity:0', 95: 'opacity:0', 100: 'opacity:1' });
    const dist = -(3502 - 2048) * k * 0.55;
    const ksc = keyframes({ 0: 'translate:0 0', 50: 'translate:0 0', 72: `translate:0 ${dist}px`, 84: `translate:0 ${dist}px`, 96: 'translate:0 0', 100: 'translate:0 0' });
    const kb = window_(58, 92);
    const bx2 = bx + 1881 * k, by2 = by + 30 + 1977 * k;
    const cp = cursorPath([[0, bx2 + 120, by2 - 140], [30, bx2 + 120, by2 - 140], [42, bx2, by2, true], [52, bx2 + 40, by2 - 40], [80, bx2 + 140, by2 - 200], [100, bx2 + 120, by2 - 140]], L);
    out.push({
      name: 'planner', w: 3120, h: 1800, loop: L, css: DS + km.css + ksc.css + kb.css + cp.css + `.pl .view img{${anim(ksc, L, 'cubic-bezier(.55,.05,.35,1)')}}`,
      html: stage({ bg: BLUE, lx: '45%' },
        place({ x: bx, y: by, z: 1 }, `<div class="pl">` + browser(S + 'planner-career-paths.png', { w: bw, h: vh + 30, url: 'careerhub.eightfold.ai/career-navigator' }) + '</div>') +
        place({ x: bx, y: by + 30, w: bw, h: vh, z: 2 }, `<div style="width:100%;height:100%;overflow:hidden;border-radius:0 0 12px 12px;${anim(km, L, 'linear')}">${crop(S + 'planner-welcome-ceo.png', { x: 0, y: 0, w: 2880, h: 2048 }, bw)}</div>`) +
        place({ x: 1180, y: 690, z: 5 }, wrap(anim(kb, L), C('interestsBtn', 300, { r: 30 }))) +
        cp.html)
    });
  }

  // ---------- slot 16: profile activation in context: welcome modal (real scrim) -> Get Started -> profile created from public info (3120x1801) ----------
  {
    const L = 10, bw = 1160, k = bw / 2880, bx = 90, by = 56, vh = 1800 * k;
    const km = keyframes({ 0: 'opacity:1', 38: 'opacity:1', 43: 'opacity:0', 95: 'opacity:0', 100: 'opacity:1' });
    const kt = window_(46, 93, { from: 'opacity:0;translate:0 -10px', to: 'opacity:1;translate:0 0' });
    const kc = window_(54, 92, { from: 'opacity:0;scale:.9;translate:20px 10px', to: 'opacity:1;scale:1;translate:0 0' });
    const gx = bx + 1909 * k, gy = by + 30 + 1574 * k;
    const cp = cursorPath([[0, gx + 140, gy - 120], [22, gx + 140, gy - 120], [35, gx, gy, true], [46, gx - 40, gy - 30], [70, gx - 220, gy - 60], [100, gx + 140, gy - 120]], L);
    out.push({
      name: 'activation', w: 3120, h: 1800, loop: L, css: DS + km.css + kt.css + kc.css + cp.css,
      html: stage({ bg: BLUE, lx: '45%' },
        place({ x: bx, y: by, z: 1 }, browser(S + 'onboarding-almost-there.png', { w: bw, url: 'careerhub.eightfold.ai/profile' })) +
        place({ x: bx, y: by + 30, w: bw, h: vh, z: 2 }, `<div style="width:100%;height:100%;overflow:hidden;border-radius:0 0 12px 12px;${anim(km, L, 'linear')}">${crop(S + 'onboarding-welcome-modal.png', { x: 0, y: 0, w: 2880, h: 1800 }, bw)}</div>`) +
        place({ x: 960, y: 560, z: 5 }, wrap(anim(kc, L), C('almost', 540, { r: 18, ring: true }))) +
        cp.html)
    });
  }

  // ---------- slot 12: wireframes, labelled as wireframes (3120x1801) ----------
  out.push({
    name: 'wireframes', w: 3120, h: 1800, still: true,
    html: `<div class="stage" style="--bg:#eceef3"><img src="${url('dist/assets/career-hub/wireframes.webp')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">` +
      chip('Wireframes · marketplace V2 to V5', { x: 40, y: 36, color: '#9a9aa6' }) + '</div>'
  });

  // ---------- slot 0: hero background, flat dark navy + one soft accent light bottom-left (3360x1800) ----------
  out.push({ name: 'hero-bg', w: 3360, h: 1800, still: true, html: stage({ bg: '#0a0e1f', dark: true, accent: '#3b6cf5', lx: '8%', ly: '100%', lw: '55%', lh: '50%' }, '') });

  // ---------- slot 17: owners invite strong matches from the leads list (3120x1801) ----------
  {
    const L = 8, rx = 560, ry = 560, rw = 840, k = rw / 1879;
    const ix = rx + (1947 - 850) * k, iy = ry + 151 * k / 2;
    const cp = cursorPath([[0, 980, 800], [32, ix, iy, true], [60, ix, iy], [90, 980, 800], [100, 980, 800]], L);
    const kn = window_(36, 88, { from: 'opacity:0;scale:.85;translate:0 8px', to: 'opacity:1;scale:1;translate:0 0' });
    out.push({
      name: 'leads', w: 3120, h: 1800, loop: L, css: cp.css + kn.css,
      html: stage({ bg: MINT, lx: '40%' },
        place({ x: 80, y: 64 }, browser(S + 'marketplace-candidate-leads.png', { w: 1000, h: 780, url: 'careerhub.eightfold.ai/projects/leads' })) +
        place({ x: 1150, y: 120, z: 3 }, C('projCard', 290, { r: 18 }), drift(L, -8, 3)) +
        place({ x: rx, y: ry, z: 5 }, C('leadRow', rw, { r: 16, ring: true })) +
        `<div class="abs" style="left:${ix - 50}px;top:${ry + 84}px;z-index:7;${anim(kn, L)}">${chip('Invite sent', { x: 0, y: 0, color: '#2fa36b' })}</div>` +
        cp.html)
    });
  }

  // ---------- slot 18: employees see their match before applying (3120x1201) ----------
  {
    const L = 10;
    out.push({
      name: 'matches', w: 3120, h: 1200, loop: L,
      html: stage({ bg: MINT, lx: '35%' },
        place({ x: 96, y: 56 }, screen(S + 'marketplace-project-matches.png', { w: 1000, h: 600, r: 18, scroll: -180, d: L + 's' })) +
        place({ x: 1060, y: 70, z: 4 }, C('platform', 300, { r: 18 }), drift(L, -8, 3)) +
        place({ x: 1150, y: 330, z: 5 }, C('design', 300, { r: 18 }), drift(L / 2, -6, -3, -1)))
    });
  }

  // ---------- slot 19: managers post projects, laptop + project-type callout (3120x1801) ----------
  {
    const L = 8, cx = 1090, cy = 470, cw = 330, k = cw / 737;
    const bx = cx + (1210 - 1071) * k, by = cy + (1466 - 1231) * k;
    const cp = cursorPath([[0, 820, 700], [34, bx, by, true], [62, bx, by], [92, 820, 700], [100, 820, 700]], L);
    out.push({
      name: 'post', w: 3120, h: 1800, loop: L, css: cp.css,
      html: stage({ bg: MINT, lx: '42%', ly: '42%' },
        place({ x: 120, y: 132 }, laptop(S + 'marketplace-post-project.png', { w: 1060, scroll: true, d: L + 's' })) +
        place({ x: cx, y: cy, z: 5 }, C('skillBased', cw, { r: 20, ring: true }), drift(L, -6, -3)) +
        cp.html)
    });
  }

  // ---------- slot 20: real components, bento sheet (3120x1201) ----------
  {
    const L = 10;
    out.push({
      name: 'components', w: 3120, h: 1200, loop: L,
      html: stage({ bg: BLUE, ly: '50%', lw: '70%' },
        place({ x: 96, y: 64 }, C('jobSpot', 260, { r: 18 }), drift(L, -5, 0)) +
        place({ x: 96, y: 402 }, C('taskProgress', 260, { r: 16 }), drift(L, -5, 0, -6)) +
        place({ x: 380, y: 64 }, C('nextRole', 380, { r: 18 }), drift(L, -5, 0, -2)) +
        place({ x: 380, y: 310 }, C('skillChips', 380, { r: 16 }), drift(L, -5, 0, -4)) +
        place({ x: 380, y: 418 }, C('interestsBtn', 380, { r: 26 }), drift(L, -5, 0, -9)) +
        place({ x: 784, y: 64 }, C('director', 340, { r: 18 }), drift(L, -5, 0, -7)) +
        place({ x: 784, y: 285 }, C('calendar', 340, { r: 18 }), drift(L, -5, 0, -3)) +
        place({ x: 1148, y: 64 }, C('tasks', 316, { r: 18 }), drift(L, -5, 0, -1)) +
        place({ x: 1148, y: 362 }, C('matchLines', 316, { r: 16 }), drift(L, -5, 0, -8)))
    });
  }
  return out;
};
