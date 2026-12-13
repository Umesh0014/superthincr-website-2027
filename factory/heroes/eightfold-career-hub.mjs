// Eightfold Career Hub hero (full-width subhero, 3120x1760): tilted browser of the employee home feed + 2 real floating modules.
import { stage, place, browser, card, chip, cursorPath, window_, anim } from '../lib.mjs';
const A = 'assets-src/eightfold-career-hub/';
const FEED = A + 'home-employee-feed-full.png';
export const slug = 'eightfold-career-hub';
const css = `.fl{filter:drop-shadow(0 34px 44px rgba(0,0,0,.5)) drop-shadow(0 8px 14px rgba(0,0,0,.28))}.fl .card{box-shadow:none}
.tilt{transform:perspective(2200px) rotateX(9deg) rotateY(-8deg) rotateZ(1deg);transform-origin:50% 0}
.tilt .browser{box-shadow:0 0 0 1px rgba(255,255,255,.08),0 70px 140px -30px rgba(0,0,0,.85)}`;
export const comps = () => {
  const L = 12;
  const kP = window_(4, 90, { from: 'opacity:0;translate:-16px 12px;scale:.95', to: 'opacity:1;translate:0 0;scale:1' });
  const kC = window_(30, 80, { from: 'opacity:0;translate:0 8px;scale:.9', to: 'opacity:1;translate:0 0;scale:1' });
  // cursor: rests near the job cards, clicks the spotlight role, drifts back
  const cp = cursorPath([[0, 980, 640], [20, 980, 640], [34, 820, 520, true], [52, 820, 520], [72, 1040, 360], [88, 980, 640], [100, 980, 640]], L);
  return [{
    name: 'hero', w: 3120, h: 1760, loop: L, posterAt: 1.2,
    css: css + kP.css + kC.css + cp.css,
    html: stage({ bg: '#0a0e1f', dark: true, accent: '#3b6cf5', lx: '58%', ly: '0%', lw: '70%', lh: '60%' },
      place({ x: 300, y: 56, w: 1060 }, `<div class="tilt">` + browser(FEED, { w: 1060, h: 900, zoom: 1.08, url: 'careerhub.eightfold.ai/home', scroll: -260, d: L + 's' }) + '</div>') +
      // next-role card from the career planner
      place({ x: 74, y: 214, z: 6 }, `<div class="fl m-bob" style="--d:6s;--amp:-7px"><div style="${anim(kP, L)}">` + card(A + 'planner-career-paths-top.png', { x: 536, y: 884, w: 720, h: 420 }, 300, { r: 18 }) + '</div></div>') +
      // application timeline (Job applied update)
      place({ x: 1262, y: 120, z: 6 }, `<div class="fl m-bob" style="--d:12s;--amp:-9px;--dl:-3s">` + card(FEED, { x: 1444, y: 2972, w: 640, h: 592 }, 262, { r: 18 }) + '</div>') +
      `<div class="abs" style="left:1290px;top:384px;z-index:8;${anim(kC, L)}">` + chip('Roles, projects, courses, mentors', { x: 0, y: 0, color: '#3b6cf5' }) + '</div>' +
      cp.html)
  }];
};
