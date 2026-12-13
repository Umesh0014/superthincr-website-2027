// Relevel design system hero: three mobile-web screens built with the system, fanned; two real components float.
import { stage, place, phone, card, chip, window_, anim } from '../lib.mjs';
const P = 'assets-src/relevel-design-system/';
export const slug = 'relevel-design-system';
const css = `.fl{filter:drop-shadow(0 26px 34px rgba(0,0,0,.5)) drop-shadow(0 5px 10px rgba(0,0,0,.28))}.fl .card{box-shadow:none}
.fanL{transform:perspective(1600px) rotateY(16deg) rotateZ(-3deg);transform-origin:100% 60%}
.fanR{transform:perspective(1600px) rotateY(-16deg) rotateZ(3deg);transform-origin:0 60%}`;
export const comps = () => {
  const L = 12;
  // success snackbar (real, from the reschedule flow) pops out of the right phone
  const kS = window_(4, 86, { from: 'opacity:0;translate:0 12px;scale:.94', to: 'opacity:1;translate:0 0;scale:1', ease: 3 });
  const kF = window_(0, 100);
  return [{
    name: 'hero', w: 1800, h: 900, loop: L, posterAt: 1.0,
    css: css + kS.css + kF.css,
    html: stage({ bg: '#100d26', dark: true, accent: '#6b5cff', lx: '50%', ly: '78%', lw: '62%', lh: '70%' },
      place({ x: 196, y: 70, z: 2 }, `<div class="fanL">` + phone(P + 'mw-jobs.png', { w: 186, scroll: -260, d: L + 's' }) + '</div>') +
      place({ x: 518, y: 70, z: 2 }, `<div class="fanR">` + phone(P + 'mw-test.png', { w: 186, scroll: -300, d: L + 's' }) + '</div>') +
      place({ x: 345, y: 34, z: 4 }, phone(P + 'mw-home.png', { w: 210, scroll: -170, d: L + 's' })) +
      // floating real card: score card from the results screen
      place({ x: 40, y: 262, z: 8 }, `<div class="fl m-bob" style="--d:6s;--amp:-6px">` + card(P + 'mw-results.png', { x: 39, y: 381, w: 639, h: 264 }, 230, { r: 12 }) + '</div>') +
      // success snackbar callout
      place({ x: 600, y: 150, z: 8 }, `<div class="fl m-bob" style="--d:12s;--amp:-7px;--dl:-3s"><div style="${anim(kS, L)}">` + card(P + 'mw-rescheduled.png', { x: 41, y: 307, w: 638, h: 96 }, 250, { r: 10 }) + '</div></div>') +
      chip('1 system, 3 platforms', { x: 652, y: 370, motion: 'm-bob', vars: { '--d': '6s', '--amp': '-4px', '--dl': '-2s' } }))
  }];
};
