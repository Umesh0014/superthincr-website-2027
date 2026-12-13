// Relevel One score hero (round 2 family spec): dark stage, three large phones fanned (slot booking, live test, 970 result),
// centre phone forward, bleeding off the bottom. Floating: the real score card + one fact chip; a "slot booked" callout pops in/out.
import { stage, place, phone, card, chip, keyframes, window_, anim } from '../lib.mjs';
export const slug = 'relevel-one-score';
const A = 'assets-src/relevel-one-score/';
const S = (id) => A + id + '.png';
const SB = 72; // Android status bar in source px (the phone frame draws its own)
const L = 12;

// scroll inside a phone: holds at the top for the first 12% (clean poster), glides down, holds, glides back
const sc = (dist, n) => keyframes({ 0: 'translate:0 0', 12: 'translate:0 0', 46: `translate:0 ${dist}px`, 60: `translate:0 ${dist}px`, 92: 'translate:0 0', 100: 'translate:0 0' }, 'hsc' + n);
const k1 = sc(-430, 1), k2 = sc(-300, 2), k3 = sc(-60, 3);
const kPop = window_(2, 44, { from: 'opacity:0;translate:0 10px;scale:.92', to: 'opacity:1;translate:0 0;scale:1' });

const css = `
.fl{filter:drop-shadow(0 26px 34px rgba(0,0,0,.5)) drop-shadow(0 6px 12px rgba(0,0,0,.3))}.fl .card{box-shadow:none}
.fl .chip{box-shadow:none}
.ph1 .content>img{animation:${k1.name} ${L}s cubic-bezier(.55,.05,.35,1) infinite}
.ph2 .content>img{animation:${k2.name} ${L}s cubic-bezier(.55,.05,.35,1) infinite;animation-delay:-.4s}
.ph3 .content>img{animation:${k3.name} ${L}s cubic-bezier(.55,.05,.35,1) infinite;animation-delay:-.2s}
.fanL{transform:perspective(1600px) rotateY(16deg) rotateZ(-3deg);transform-origin:100% 50%}
.fanR{transform:perspective(1600px) rotateY(-16deg) rotateZ(3deg);transform-origin:0 50%}
.side .scr::after{content:'';position:absolute;inset:0;background:rgba(16,13,38,.16);z-index:6}`;

const P = (id, w) => phone(S(id), { w, skipTop: SB });
// side phones sit in 3D: use Lanczos-downscaled copies (~1:1 with device px) so perspective sampling stays crisp
const Psm = (id, w) => phone(A + 'sm/' + id + '.png', { w, skipTop: SB * 400 / 1080 });

export const comps = () => [{
  name: 'hero', w: 1800, h: 900, loop: L, posterAt: 1.0,
  css: css + k1.css + k2.css + k3.css + kPop.css,
  html: stage({ bg: '#100d26', dark: true, accent: '#6b5cff', lx: '50%', ly: '18%', lw: '70%', lh: '70%' },
    // left: book a slot
    place({ x: 150, y: 70, z: 2 }, `<div class="fanL side ph3">${Psm(64, 196)}</div>`) +
    // right: 970 result
    place({ x: 554, y: 70, z: 2 }, `<div class="fanR side ph2">${Psm(112, 196)}</div>`) +
    // centre: the live test, forward
    place({ x: 343, y: 30, z: 4 }, `<div class="ph1">${P(121, 214)}</div>`) +
    // floating real score card (from the result screen) over the left side
    place({ x: 40, y: 300, z: 8 }, `<div class="fl m-bob" style="--d:6s;--amp:-7px">` + card(S(112), { x: 60, y: 697, w: 960, h: 542 }, 216, { r: 16 }) + '</div>') +
    // fact chip, right
    place({ x: 600, y: 372, z: 8 }, `<div class="fl m-bob" style="--d:4s;--amp:-5px;--dl:-1.5s;position:relative">` +
      chip('500+ → seen by 800+ recruiters', { x: 0, y: 0, color: '#12B76A', style: { position: 'relative', 'font-size': '13px' } }) + '</div>') +
    // callout: slot booked pops in and out
    place({ x: 70, y: 96, z: 8 }, `<div class="fl" style="${anim(kPop, L)}">` +
      chip('Slot booked · Sat 19, 10:00 AM', { x: 0, y: 0, color: '#6b5cff', style: { position: 'relative', 'font-size': '13px' } }) + '</div>'))
}];
