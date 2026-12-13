// Talent Tracking hero: the position intake wizard in a tilted browser, with the approvers chain and
// the offer-letter formula tester floating out as real UI cards. 1800x900, 12 s loop.
import { stage, place, browser, card, chip, cursorPath, anim } from '../lib.mjs';
const A = 'assets-src/eightfold-talent-tracking/';
export const slug = 'eightfold-talent-tracking';
const css = `.fl{filter:drop-shadow(0 30px 40px rgba(0,0,0,.45)) drop-shadow(0 6px 12px rgba(0,0,0,.25))}.fl .card{box-shadow:none}
.tilt{transform:perspective(1800px) rotateX(9deg) rotateY(-9deg) rotateZ(1deg);transform-origin:50% 0}
.tilt .browser{box-shadow:0 0 0 1px rgba(255,255,255,.08),0 60px 120px -30px rgba(0,0,0,.8)}`;
export const comps = () => {
  const L = 12;
  // approvers card steps out of view mid-loop and comes back (callout pop)
  const kP = { name: 'kpop', css: '@keyframes kpop{0%,40%{opacity:1;translate:0 0;scale:1}46%,66%{opacity:0;translate:-16px 10px;scale:.95}72%,100%{opacity:1;translate:0 0;scale:1}}' };
  // cursor: rests, clicks "Calibrate position" step, then the Change template button, back
  const cp = cursorPath([[0, 470, 330], [20, 420, 210, true], [36, 420, 210], [60, 560, 290, true], [78, 560, 290], [100, 470, 330]], L);
  return [{
    name: 'hero', w: 1800, h: 900, loop: L, posterAt: 1.0,
    css: css + kP.css + cp.css,
    html: stage({ bg: '#0a0e1f', dark: true, accent: '#3b6cf5', lx: '62%', ly: '0%', lw: '70%', lh: '65%' },
      place({ x: 215, y: 54, w: 640 }, `<div class="tilt">` + browser(A + 'intake-crop.png', { w: 640, h: 520, zoom: 1.4, url: 'app.eightfold.ai/positions/create', scroll: -70, d: L + 's' }) + '</div>') +
      place({ x: 34, y: 236, z: 6 }, `<div class="fl m-bob" style="--d:6s;--amp:-6px"><div style="${anim(kP, L, 'cubic-bezier(.65,0,.35,1)')}">` + card(A + 'ui-approval-center.png', { x: 1270, y: 810, w: 890, h: 580 }, 268, { r: 14 }) + '</div></div>') +
      place({ x: 676, y: 176, z: 6 }, `<div class="fl m-bob" style="--d:12s;--amp:-8px;--dl:-3s">` + card(A + 'calculated-variable.png', { x: 1786, y: 566, w: 638, h: 716 }, 196, { r: 14 }) + '</div>') +
      chip('Position to signed offer', { x: 520, y: 400, motion: 'm-bob', vars: { '--d': '6s', '--amp': '-4px', '--dl': '-2s' } }) +
      cp.html)
  }];
};
