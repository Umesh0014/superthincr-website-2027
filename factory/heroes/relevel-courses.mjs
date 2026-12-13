// Relevel Courses hero: three large phones fanned (course listing, course page, quiz), centre forward,
// one scholarship card floating, a coupon callout popping in, one fact chip. Dark violet stage.
import { stage, place, phone, card, chip, keyframes, window_, anim } from '../lib.mjs';
const R = 'assets-src/relevel-courses/raw/';
export const slug = 'relevel-courses';

const P = (id, o = {}) => phone(R + id + '.png', { skipTop: id.startsWith('178') ? 0 : 72, statusBg: id.startsWith('178') ? '#c9f3ee' : '#fff', ...o });
const css = `.fl{filter:drop-shadow(0 30px 40px rgba(0,0,0,.5)) drop-shadow(0 6px 12px rgba(0,0,0,.3))}.fl .card{box-shadow:none}
.fanL{transform:perspective(1600px) rotateY(20deg) rotateZ(-2deg);transform-origin:100% 60%}
.fanR{transform:perspective(1600px) rotateY(-20deg) rotateZ(2deg);transform-origin:0 60%}
.sel{position:absolute;border-radius:9px;box-shadow:0 0 0 2px #6b5cff;pointer-events:none}`;

export const comps = () => {
  const L = 12;
  const cw = 214, sw = 180;
  // coupon callout pops in and out
  const kC = keyframes({ 0: 'opacity:1;translate:0 0;scale:1', 40: 'opacity:1;translate:0 0;scale:1', 45: 'opacity:0;translate:0 14px;scale:.94', 62: 'opacity:0;translate:0 14px;scale:.94', 68: 'opacity:1;translate:0 0;scale:1', 100: 'opacity:1;translate:0 0;scale:1' });
  const rx = 572, ry = 74;
  return [{
    name: 'hero', w: 1800, h: 900, loop: L, posterAt: 0,
    css: css + kC.css,
    html: stage({ bg: '#100d26', dark: true, accent: '#6b5cff', lx: '50%', ly: '18%', lw: '62%', lh: '62%' },
      // left: course listing
      place({ x: 148, y: 74, z: 2 }, `<div class="fanL"><div class="m-bob" style="--d:12s;--amp:-6px;--dl:-3s">` + P('171', { w: sw }) + '</div></div>') +
      // right: quiz with a tapped option
      place({ x: rx, y: ry, z: 2 }, `<div class="fanR"><div class="m-bob" style="--d:12s;--amp:-6px;--dl:-9s;position:relative">` + P('166', { w: sw }) + '</div></div>') +
      // centre: course page, forward, slow scroll
      place({ x: (900 - cw) / 2, y: 30, z: 4 }, P('178c', { w: cw, scroll: -400, d: L + 's' })) +
      // floating: scholarship card from the result screen
      place({ x: 82, y: 296, z: 6 }, `<div class="fl m-bob" style="--d:6s;--amp:-7px">` + card(R + '173.png', { x: 60, y: 1335, w: 960, h: 545 }, 236, { r: 16 }) + '</div>') +
      // callout: the 50% scholarship coupon
      place({ x: 612, y: 40, z: 6 }, `<div class="fl"><div style="${anim(kC, L)}"><div class="m-bob" style="--d:4s;--amp:-5px;--dl:-1s">` + card(R + '191.png', { x: 60, y: 930, w: 960, h: 520 }, 206, { r: 14 }) + '</div></div></div>') +
      chip('6-month courses, then the retake', { x: 90, y: 248, z: 7, motion: 'm-bob', vars: { '--d': '6s', '--amp': '-4px', '--dl': '-2s' }, color: '#6b5cff' }) )
  }];
};
