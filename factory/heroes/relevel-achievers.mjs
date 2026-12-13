// Relevel Achievers hero: three large phones fanned (achiever story, leaderboard, recently hired), centre forward,
// the leaderboard scrolls; one real leaderboard rank row and the real score card float over the side phones.
// All names in the screens are design placeholders; avatars are placeholder silhouettes.
import { stage, place, phone, card, chip, keyframes, anim } from '../lib.mjs';

export const slug = 'relevel-achievers';
const P = (n) => `assets-src/relevel-achievers/clean/${n}.png`;
const lbRow = { x: 37, y: 1078, w: 646, h: 162 }; // 140: second rank row (836/1000), the 896 row is already on the centre phone
const score = { x: 40, y: 318, w: 640, h: 382 }; // 112: score card (970, qualified)

/** Visible at 0, leaves at outP, returns at inP (frame 0 == last frame). */
const pop = (outP, inP, from = 'opacity:0;translate:0 14px;scale:.94', to = 'opacity:1;translate:0 0;scale:1', e = 4) =>
  keyframes({ 0: to, [outP]: to, [outP + e]: from, [inP]: from, [inP + e]: to, 100: to });

const css = `.fl{filter:drop-shadow(0 30px 40px rgba(0,0,0,.5)) drop-shadow(0 6px 12px rgba(0,0,0,.3))}.fl .card{box-shadow:none}
.fan{transform-origin:50% 0}
.fan.l{transform:perspective(1600px) rotateY(16deg) rotateZ(-5deg)}
.fan.r{transform:perspective(1600px) rotateY(-16deg) rotateZ(5deg)}
.dark .phone>.body{box-shadow:inset 0 0 0 .5cqw #5e5e64,inset 0 0 0 1.5cqw #0b0b0c;filter:drop-shadow(0 40px 60px rgba(0,0,0,.6))}
.chip{box-shadow:none;filter:drop-shadow(0 12px 22px rgba(0,0,0,.35))}`;

export const comps = () => {
  const L = 12;
  const kRow = pop(66, 82, 'opacity:0;translate:-24px 8px;scale:.94');
  const kChip = pop(74, 90);
  return [{
    name: 'hero', w: 1800, h: 900, loop: L, posterAt: 1.0, crf: 22,
    css: css + kRow.css + kChip.css,
    html: stage({ bg: '#100d26', dark: true, accent: '#6b5cff', lx: '50%', ly: '18%', lw: '75%', lh: '70%' },
      place({ x: 112, y: 92, w: 226, z: 2 }, `<div class="fan l"><div class="m-bob" style="--d:12s;--amp:-6px;--dl:-3s">${phone(P(76), { w: 226 })}</div></div>`) +
      place({ x: 562, y: 92, w: 226, z: 2 }, `<div class="fan r"><div class="m-bob" style="--d:12s;--amp:-6px;--dl:-9s">${phone(P(153), { w: 226, scrBg: '#fafafa' })}</div></div>`) +
      place({ x: 320, y: 40, w: 260, z: 4 }, phone(P(140), { w: 260, scroll: true, d: L + 's' })) +
      place({ x: 26, y: 318, z: 8 }, `<div class="fl m-bob" style="--d:6s;--amp:-6px"><div style="${anim(kRow, L)}">${card(P(140), lbRow, 300, { r: 14 })}</div></div>`) +
      place({ x: 664, y: 150, z: 8 }, `<div class="fl m-bob" style="--d:12s;--amp:-8px;--dl:-4s">${card(P(112), score, 214, { r: 14 })}</div>`) +
      `<div style="position:absolute;left:676px;top:300px;z-index:9;${anim(kChip, L)}">` +
        chip('2.8M registered users', { x: 0, y: 0, color: '#6b5cff', motion: 'm-bob', vars: { '--d': '6s', '--amp': '-4px', '--dl': '-2s' } }) + '</div>')
  }];
};
