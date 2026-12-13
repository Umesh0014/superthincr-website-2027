// Relevel Achievers: social proof for test-based hiring (mobile web).
// Raw screens: assets-src/relevel-achievers/<board>.jpg (720-wide Mobile Web boards). Clean copies with the Android
// status bar, the browser URL bar and the browser nav bar cut off: assets-src/relevel-achievers/clean/<board>.png.
// All names in the screens are design placeholders; avatars are placeholder silhouettes.
import { stage, place, phone, card, crop, chip, keyframes, anim, cursorPath } from '../lib.mjs';

export const slug = 'relevel-achievers';
const P = (n) => `assets-src/relevel-achievers/clean/${n}.png`;
const LILAC = '#EFEBFA', PEACH = '#FBEDE3', DARK = '#0E0F12', INDIGO = '#4F44E0';

// Source regions (px in the clean 720-wide screens)
const R = {
  lbRow: [885, 1078, 1270, 1463, 1655, 1847].map((y) => ({ x: 37, y, w: 646, h: 162 })), // 140 leaderboard rows
  lbFilters: { x: 30, y: 712, w: 660, h: 82 },
  lbHero: { x: 60, y: 110, w: 600, h: 590 },
  score: { x: 40, y: 318, w: 640, h: 382 }, // 112 score card
  profile: { x: 40, y: 730, w: 640, h: 360 }, // 112 create profile
  donut: { x: 40, y: 1972, w: 640, h: 906 }, // 112 round-wise chart
  hired: [336, 568, 800, 1032].map((y) => ({ x: 36, y, w: 648, h: 196 })), // 153 recently hired cards
  video: { x: 0, y: 150, w: 720, h: 412 }, // 76 achiever video
  achiever: { x: 30, y: 578, w: 660, h: 188 }, // 76 name + role
  related: [1030, 1210, 1390, 1570].map((y) => ({ x: 36, y: y - 2, w: 648, h: 140 })), // 76 related videos
  rewards: { x: 150, y: 262, w: 420, h: 165 }, // 203 rewards
  stepper: { x: 24, y: 478, w: 672, h: 322 }, // 203 referral stepper
  vDate: { x: 20, y: 1168, w: 680, h: 92 }, // 221 test date row
};

/** Loop-safe pop: visible at 0, leaves at outP, returns at inP (so frame 0 == last frame, poster complete). */
function pop(outP, inP, { from = 'opacity:0;translate:0 14px;scale:.94', to = 'opacity:1;translate:0 0;scale:1', e = 4 } = {}) {
  return keyframes({ 0: to, [outP]: to, [outP + e]: from, [inP]: from, [inP + e]: to, 100: to });
}
const wrap = (k, loop, inner, extra = '') => `<div style="${anim(k, loop)};${extra}">${inner}</div>`;
const bob = (inner, d = '10s', amp = -7, dl = '0s') => `<div class="m-bob" style="--d:${d};--amp:${amp}px;--dl:${dl}">${inner}</div>`;
const drift = (inner, d = '10s', amp = -6, ax = 5, dl = '0s') => `<div class="m-drift" style="--d:${d};--amp:${amp}px;--ax:${ax}px;--dl:${dl}">${inner}</div>`;
const css = (...ks) => ks.map((k) => k.css).join('');
const live = (text, o = {}) => chip(`<span class="live"></span>${text}`, { dot: false, ...o });
const LIVE_CSS = `.live{position:relative;width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block}
.live::after{content:'';position:absolute;inset:-5px;border-radius:50%;border:2px solid #22c55e;animation:pulse-ring 2s ease-out infinite}
.cap{position:absolute;font:600 14px/1.2 Inter,sans-serif;color:rgba(16,17,20,.55);letter-spacing:.01em;text-align:center}
.cap b{display:block;font-size:19px;color:#0b0b0c;font-weight:600;margin-top:4px;letter-spacing:-.01em}`;
// Chromium clips large box-shadows where composited (animated) layers overlap, leaving pale rectangles in the
// render. Drop-shadow filters do not have that problem, so every floating surface uses them instead.
const SHADOW_CSS = `.card,.screen{box-shadow:0 0 0 1px rgba(16,17,20,.05);filter:drop-shadow(0 10px 22px rgba(16,17,20,.11)) drop-shadow(0 34px 50px rgba(16,17,20,.15))}
.chip{box-shadow:0 0 0 1px rgba(16,17,20,.05);filter:drop-shadow(0 8px 16px rgba(16,17,20,.12))}
.phone>.body{box-shadow:inset 0 0 0 .5cqw #5e5e64,inset 0 0 0 1.5cqw #0b0b0c;filter:drop-shadow(0 18px 30px rgba(16,17,20,.16)) drop-shadow(0 50px 70px rgba(16,17,20,.22))}
.phone.light-ti>.body{box-shadow:inset 0 0 0 .5cqw #f1efea,inset 0 0 0 1.5cqw #0b0b0c}
.phone.frameless>.body{box-shadow:0 0 0 1px rgba(16,17,20,.06)}
.dark .phone>.body,.dark .card{filter:drop-shadow(0 30px 50px rgba(0,0,0,.55))}`;

export const comps = () => {
  const out = [];
  const push = (c) => out.push({ crf: 26, ...(c.w >= 3000 ? { maxVideoW: 1600 } : {}), ...c, css: (c.css || '') + SHADOW_CSS + (c.w >= 3000 ? '.chip{font-size:19px;padding:13px 20px;gap:10px}.chip .dot{width:10px;height:10px}' : '') });

  // ---------- 0. Hero background (full-bleed, behind the hero card): flat brand night, one soft accent light bottom-left ----------
  out.push({ name: 'hero-bg', w: 2880, h: 1542, html: stage({ bg: '#100d26', dark: true, accent: '#6b5cff', lx: '14%', ly: '92%', lw: '48%', lh: '55%' }, '') });

  // ---------- 1. HERO (superseded by factory/heroes/relevel-achievers.mjs, which writes the same hero.* files) ----------
  // old round-1 hero (1642x824), kept for reference only
  if (false)
  {
    const L = 10;
    const k1 = pop(52, 62), k2 = pop(66, 76), k3 = pop(80, 90);
    push({
      name: 'hero', w: 1642, h: 824, loop: L, posterAt: 0, crf: 22,
      css: css(k1, k2, k3),
      html: stage({ grain: false, bg: LILAC, ly: '46%', lw: '55%', lh: '60%' },
        place({ x: 128, y: 54, w: 164 }, bob(phone(P(76), { w: 164 }), '10s', -6, '-2s')) +
        place({ x: 327, y: 24, w: 172, z: 3 }, phone(P(140), { w: 172, scroll: true, d: '10s' })) +
        place({ x: 534, y: 54, w: 164 }, bob(phone(P(153), { w: 164 }), '10s', -6, '-7s')) +
        place({ x: 30, y: 236, z: 6 }, wrap(k1, L, drift(card(P(112), R.score, 176, { r: 12 }), '10s', -5, 4))) +
        place({ x: 238, y: 288, z: 7 }, wrap(k2, L, drift(card(P(140), R.lbRow[0], 236, { r: 12 }), '10s', -6, -4, '-3s'))) +
        place({ x: 600, y: 150, z: 6 }, wrap(k3, L, drift(card(P(153), R.hired[0], 196, { r: 12 }), '10s', -5, 4, '-6s'))))
    });
  }

  // ---------- 5. About 1 (1556x1200): stepped rank pills (0526) ----------
  {
    const L = 8;
    const ks = [0, 1, 2].map((i) => pop(62 + i * 5, 76 + i * 5, { from: 'opacity:0;translate:-30px 0;scale:.96' }));
    const rows = [0, 1, 2].map((i) =>
      place({ x: 150 + i * 70, y: 105 + i * 128, z: 10 - i, rot: -5 }, wrap(ks[i], L, drift(card(P(140), R.lbRow[i], 380, { r: 16 }), '8s', -5, 3, `-${i * 2}s`))));
    push({
      name: 'about-1', w: 1556, h: 1200, loop: L, css: css(...ks) + LIVE_CSS,
      html: stage({ grain: false, bg: LILAC, ly: '48%' }, rows.join('') + live('August · Business Development', { x: 112, y: 56, z: 20 }))
    });
  }

  // ---------- 6. About 2 (1556x1200): isolated score widget on peach (0905), profile card tucks in ----------
  {
    const L = 8;
    const k = pop(64, 80, { from: 'opacity:0;translate:24px 18px;scale:.94' });
    push({
      name: 'about-2', w: 1556, h: 1200, loop: L, css: css(k),
      html: stage({ grain: false, bg: PEACH, ly: '44%' },
        place({ x: 89, y: 92, z: 2 }, bob(card(P(112), R.score, 470, { r: 22 }), '8s', -6)) +
        place({ x: 360, y: 352, z: 4, rot: 3 }, wrap(k, L, drift(card(P(112), R.profile, 300, { r: 18 }), '8s', -5, -4, '-3s'))))
    });
  }

  // ---------- 7. About 3 (3120x1800): phone trio in tint columns (0890): watch -> climb -> score ----------
  {
    const L = 10;
    const cols = ['#E6E0F6', '#E1DAF4', '#E6E0F6'];
    const caps = [['01', 'Watch an achiever'], ['02', 'See who climbed'], ['03', 'Get your score']];
    const srcs = [[76, true], [140, true], [112, true]];
    const W = 330, gap = 46, colW = 420, x0 = (1560 - 3 * colW - 2 * gap) / 2;
    let h = '';
    srcs.forEach(([s, dist], i) => {
      const cx = x0 + i * (colW + gap);
      h += `<div class="tint-col" style="left:${cx}px;top:40px;width:${colW}px;height:820px;background:${cols[i]}"></div>`;
      h += `<div class="cap" style="left:${cx}px;top:70px;width:${colW}px">${caps[i][0]}<b>${caps[i][1]}</b></div>`;
      h += place({ x: cx + (colW - W) / 2, y: 140 + (i === 1 ? -14 : 0), w: W }, phone(P(s), { w: W, scroll: dist, d: '10s', dl: `-${i * 0.6}s` }));
    });
    push({ name: 'about-3', w: 3120, h: 1800, loop: L, css: LIVE_CSS, html: stage({ grain: false, bg: LILAC, light: false }, h) });
  }

  // ---------- 9. Wireframing (3120x1800): marquee of the decision screens, labelled where proof sits ----------
  {
    const L = 14, SW = 290, G = 48;
    const set = [[140, 'Choose a track'], [219, 'Book a slot'], [112, 'Share a result'], [203, null], [76, null], [153, null]];
    const per = SW + G, period = set.length * per;
    let row = '';
    for (let rep = 0; rep < 3; rep++) set.forEach(([s, lab], i) => {
      const x = rep * period + i * per, y = i % 2 ? 150 : 116;
      row += place({ x, y, w: SW }, phone(P(s), { w: SW, frameless: true, status: false }));
      if (lab) row += `<div class="chip" style="left:${x + 18}px;top:${y - 26}px;z-index:5;background:${INDIGO};color:#fff;box-shadow:0 10px 24px -8px rgba(79,68,224,.55)"><span class="dot" style="background:#fff"></span>${lab}</div>`;
    });
    push({
      name: 'wireframes', w: 3120, h: 1800, loop: L,
      html: stage({ grain: false, bg: LILAC, ly: '50%' }, `<div class="abs m-marquee-x" style="left:-60px;top:40px;width:${3 * period}px;height:820px;--dist:${-period}px;--d:${L}s">${row}</div>`)
    });
  }

  // ---------- 11. Achievers (3120x1800): achiever page + pulled-out video and story, summit page scrolling ----------
  {
    const L = 10;
    const kv = pop(70, 84, { from: 'opacity:0;translate:-40px 10px;scale:.9' }), ka = pop(74, 88, { from: 'opacity:0;translate:-40px 10px;scale:.92' });
    const VW = 470, vk = VW / R.video.w; // video callout scale
    const cx = 500, cy = 190; // video callout position
    const playX = cx + 60 * vk, playY = cy + (505 - R.video.y) * vk;
    const cp = cursorPath([[0, 980, 620], [14, playX, playY, true], [30, playX, playY], [46, 860, 560], [60, 860, 560], [100, 980, 620]], L);
    // playback progress sweeping over the pulled-out video (on top of the static bar region)
    const prog = keyframes({ 0: 'width:0%', 16: 'width:0%', 66: 'width:100%', 70: 'width:100%;opacity:1', 74: 'opacity:0;width:100%', 100: 'opacity:0;width:0%' });
    push({
      name: 'achievers', w: 3120, h: 1800, loop: L, css: css(kv, ka, prog) + cp.css,
      html: stage({ grain: false, bg: LILAC, lx: '42%', ly: '48%' },
        place({ x: 170, y: 52, w: 370 }, phone(P(76), { w: 370, scroll: true, d: '10s' })) +
        place({ x: cx, y: cy, z: 6 }, wrap(kv, L, drift(card(P(76), R.video, VW, { r: 18 }) +
          `<div style="position:absolute;left:${118 * vk}px;right:${(720 - 640) * vk}px;bottom:${(560 - 520) * vk}px;height:3px;border-radius:3px;background:rgba(255,255,255,.35);overflow:hidden"><div style="height:100%;background:#fff;${anim(prog, L, 'linear')}"></div></div>`, '10s', -5, 3))) +
        place({ x: cx + 70, y: cy + 310, z: 7 }, wrap(ka, L, drift(card(P(76), R.achiever, 400, { r: 16 }), '10s', -6, -4, '-4s'))) +
        place({ x: 1060, y: 66, w: 340, z: 2 }, bob(phone(P(167), { w: 340, skipTop: 440, scroll: -1500, d: '10s', dl: '-1s' }), '10s', -6)) +
        cp.html)
    });
  }

  // ---------- 12. Leaderboards (3120x1800): the one dark, gamified moment: bento of leaderboard, trophy, top score ----------
  {
    const L = 10;
    const RW = 600, rk = RW / 648, rowH = 162 * rk, gapRow = (1078 - 885 - 162) * rk;
    const listH = 6 * (rowH + gapRow);
    let rows = '';
    for (let rep = 0; rep < 2; rep++) R.lbRow.forEach((r, i) => { rows += `<div style="position:absolute;left:0;top:${rep * listH + i * (rowH + gapRow)}px">${crop(P(140), r, RW, { r: 14 })}</div>`; });
    // counter 700 -> 896 (registered custom property so WAAPI can seek it)
    const cnt = keyframes({ 0: '--n:896;opacity:1', 70: '--n:896;opacity:1', 74: '--n:896;opacity:0', 75: '--n:700;opacity:0', 78: '--n:700;opacity:1', 94: '--n:896;opacity:1', 100: '--n:896;opacity:1' });
    const tile = 'position:absolute;border-radius:28px;overflow:hidden;background:#17181D;box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 0 0 1px rgba(255,255,255,.05)';
    push({
      name: 'leaderboard', w: 3120, h: 1800, loop: L, css: cnt.css + `@property --n{syntax:'<integer>';inherits:false;initial-value:896}.num::after{counter-reset:n var(--n);content:counter(n)}`,
      html: stage({ grain: false, dark: true, accent: INDIGO, lx: '30%', ly: '45%', bg: DARK },
        // big tile: filters + scrolling ranks
        `<div style="${tile};left:70px;top:60px;width:700px;height:780px">` +
          `<div class="abs" style="left:40px;top:34px;font:600 13px Inter;letter-spacing:.08em;color:rgba(255,255,255,.5)">ACHIEVERS LEADERBOARD</div>` +
          `<div class="abs" style="left:40px;top:58px;font:600 34px/1.1 Inter;color:#fff;letter-spacing:-.02em">Monthly, by track</div>` +
          `<div class="abs" style="left:40px;top:116px">${crop(P(140), R.lbFilters, 460, { r: 12 })}</div>` +
          `<div class="abs" style="left:40px;top:196px;width:${RW}px;height:584px;overflow:hidden;-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)"><div class="m-marquee-y" style="position:absolute;inset:0;--dist:${-listH}px;--d:${L}s">${rows}</div></div>` +
                  `</div>` +
        // trophy tile (real illustration from the leaderboard header)
        `<div style="${tile};left:794px;top:60px;width:696px;height:420px;background:linear-gradient(#F2F3F7,#ECEFF4)">${place({ x: 173, y: 14 }, crop(P(140), R.lbHero, 350, { r: 0, style: { '-webkit-mask-image': 'linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)' } }))}</div>` +
        // top score tile (accent)
        `<div style="${tile};left:794px;top:504px;width:696px;height:336px;background:${INDIGO}">` +
          `<div class="abs" style="left:36px;top:32px;font:600 13px Inter;letter-spacing:.08em;color:rgba(255,255,255,.7)">TOP SCORE · AUGUST</div>` +
          `<div class="abs" style="left:32px;top:70px;font:700 150px/1 Inter;letter-spacing:-.05em;color:#fff;display:flex;align-items:baseline"><span class="num" style="${anim(cnt, L, 'cubic-bezier(.2,.7,.2,1)')}"></span><span style="font-size:44px;opacity:.6;letter-spacing:-.02em;margin-left:8px">/1000</span></div>` +
          `<div class="abs" style="left:36px;top:250px;display:flex;gap:10px"><span class="chip" style="position:static;background:rgba(255,255,255,.14);color:#fff;box-shadow:none">First job @ Cred</span><span class="chip" style="position:static;background:#FFD15C;color:#0b0b0c;box-shadow:none">Won a MacBook</span></div>` +
        `</div>`)
    });
  }

  // ---------- 13. Row 1 (3120x1200): two leaderboard explorations, tilted, bleeding off the bottom (0915/0916) ----------
  {
    const L = 10;
    push({
      name: 'row-1', w: 3120, h: 1200, loop: L,
      html: stage({ grain: false, bg: LILAC, word: 'Top 10', ly: '30%' },
        `<style>.stage .word{--ws:300px;top:46%}</style>` +
        place({ x: 330, y: 110, w: 450, rot: -14 }, phone(P(140), { w: 450, scroll: true, d: '10s' })) +
        place({ x: 840, y: 140, w: 450, rot: -14 }, phone(P(143), { w: 450, scroll: true, d: '10s', dl: '-1s', variant: 'light-ti' })) +
        chip('Exploration A', { x: 250, y: 70, color: '#FFD15C' }) + chip('Exploration B', { x: 1200, y: 100, color: INDIGO }))
    });
  }

  // ---------- 14. Results (3120x1800, peach): result screen + pulled-out score and round-wise chart ----------
  {
    const L = 10;
    const ks = pop(66, 80, { from: 'opacity:0;translate:-36px 0;scale:.92' }), kd = pop(72, 86, { from: 'opacity:0;translate:-36px 0;scale:.92' });
    push({
      name: 'results', w: 3120, h: 1800, loop: L, css: css(ks, kd),
      html: stage({ grain: false, bg: PEACH, lx: '45%', ly: '48%' },
        place({ x: 250, y: 52, w: 370 }, phone(P(112), { w: 370, scroll: true, d: '10s' })) +
        place({ x: 560, y: 150, z: 5 }, wrap(ks, L, drift(card(P(112), R.score, 470, { r: 20 }), '10s', -6, 4))) +
        place({ x: 1080, y: 110, z: 4 }, wrap(kd, L, drift(card(P(112), R.donut, 330, { r: 20 }), '10s', -6, -4, '-4s'))))
    });
  }

  // ---------- 15. Row 2 (3120x1200): proof wall, two rows of real cards drifting in opposite directions ----------
  {
    const L = 16, CW = 400, G = 30;
    const a = [...R.lbRow.map((r) => [140, r]), ...R.lbRow.slice(0, 2).map((r) => [143, r])];
    const b = [...R.hired.map((r) => [153, r]), ...R.related.map((r) => [76, r])];
    const rowHtml = (items, y, dir) => {
      const per = CW + G, period = items.length * per;
      let s = '';
      for (let rep = 0; rep < 3; rep++) items.forEach(([src, r], i) => { s += `<div class="abs" style="left:${rep * period + i * per}px;top:0">${card(P(src), r, CW, { r: 14 })}</div>`; });
      const start = dir < 0 ? -40 : -period - 40;
      return `<div class="abs m-marquee-x" style="left:${start}px;top:${y}px;width:${3 * period}px;height:130px;--dist:${dir * period}px;--d:${L}s">${s}</div>`;
    };
    push({
      name: 'row-2', w: 3120, h: 1200, loop: L,
      html: stage({ grain: false, bg: LILAC, ly: '50%' }, rowHtml(a, 110, -1) + rowHtml(b, 310, 1))
    });
  }

  // ---------- 17. Recently hired (3120x1800): the feed, with hire cards stepping out of the phone (0730) ----------
  {
    const L = 10, PW = 370;
    const k = PW * 0.922 / 720; // in-phone scale
    const CW = 648 * k * 1.18;
    const spots = [[230, 150], [1000, 250], [210, 430], [1020, 540]];
    const ks = spots.map((_, i) => pop(60 + i * 3, 72 + i * 5, { from: `opacity:0;translate:${i % 2 ? -60 : 60}px 0;scale:.9` }));
    push({
      name: 'recently-hired', w: 3120, h: 1800, loop: L, css: css(...ks) + LIVE_CSS,
      html: stage({ grain: false, bg: LILAC, ly: '48%' },
        place({ x: (1560 - PW) / 2, y: 54, w: PW, z: 3 }, bob(phone(P(153), { w: PW, scrBg: '#fafafa' }), '10s', -5)) +
        spots.map(([x, y], i) => place({ x, y, z: 6 }, wrap(ks[i], L, drift(card(P(153), R.hired[i], CW, { r: 16 }), '10s', -5, 3, `-${i * 2.5}s`)))).join('') +
        live('Live feed of hires', { x: 670, y: 790, z: 8 }) +
        chip('300+ offers in June 2022', { x: 1090, y: 140, z: 8, color: INDIGO }))
    });
  }

  // ---------- 18. Referrals & video resume (3120x1800, peach): refer screen + video resume submit, cursor taps Submit ----------
  {
    const L = 10, PW = 340;
    const pad = PW * 0.039, sk = (PW - 2 * pad) / 720, top = PW * 0.135;
    const px = 1060, py = 60; // video phone
    const subX = px + pad + 566 * sk, subY = py + pad + top + 1458 * sk;
    const cp = cursorPath([[0, 980, 700], [20, subX, subY, true], [40, subX, subY], [60, 980, 700], [100, 980, 700]], L);
    const toast = keyframes({ 0: 'opacity:0;translate:0 10px', 21: 'opacity:0;translate:0 10px', 24: 'opacity:1;translate:0 0', 62: 'opacity:1;translate:0 0', 66: 'opacity:0;translate:0 10px', 100: 'opacity:0;translate:0 10px' });
    const kr = pop(70, 84), kst = pop(74, 88);
    push({
      name: 'referral', w: 3120, h: 1800, loop: L, posterAt: 0, css: css(toast, kr, kst) + cp.css,
      html: stage({ grain: false, bg: PEACH, ly: '48%' },
        place({ x: 170, y: 60, w: PW }, phone(P(203), { w: PW, scroll: true, d: '10s' })) +
        place({ x: 460, y: 170, z: 5 }, wrap(kr, L, drift(card(P(203), R.rewards, 300, { r: 18 }), '10s', -6, 3))) +
        place({ x: 540, y: 400, z: 5 }, wrap(kst, L, drift(card(P(203), R.stepper, 440, { r: 18 }), '10s', -5, -3, '-4s'))) +
        place({ x: px, y: py, w: PW, z: 3 }, phone(P(221), { w: PW })) +
        `<div class="chip" style="left:${px - 150}px;top:${subY - 120}px;z-index:30;${anim(toast, L)}"><span class="dot" style="background:#22c55e"></span>Video resume submitted</div>` +
        cp.html)
    });
  }

  return out;
};
