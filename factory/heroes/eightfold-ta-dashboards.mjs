import { stage, place, browser, card, chip, cursorPath, window_, anim } from '../lib.mjs';
const A = 'assets-src/eightfold-ta-dashboards/';
export const slug = 'eightfold-ta-dashboards';
const css = `.fl{filter:drop-shadow(0 30px 40px rgba(0,0,0,.45)) drop-shadow(0 6px 12px rgba(0,0,0,.25))}.fl .card{box-shadow:none}
.tilt{transform:perspective(1800px) rotateX(9deg) rotateY(-9deg) rotateZ(1deg);transform-origin:50% 0}
.tilt .browser{box-shadow:0 0 0 1px rgba(255,255,255,.08),0 60px 120px -30px rgba(0,0,0,.8)}`;
export const comps = () => {
  const L = 12;
  const kT = window_(3, 92, { from: 'opacity:0;translate:-14px 10px;scale:.96', to: 'opacity:1;translate:0 0;scale:1' });
  const kH = window_(0, 100);
  const cp = cursorPath([[0, 330, 470], [22, 190, 395, true], [40, 190, 395], [62, 700, 330], [80, 700, 330], [100, 330, 470]], L);
  return [{
    name: 'hero', w: 1800, h: 900, loop: L, posterAt: 1.2,
    css: css + kT.css + kH.css + cp.css,
    html: stage({ bg: '#0a0e1f', dark: true, accent: '#3b6cf5', lx: '62%', ly: '0%', lw: '70%', lh: '65%' },
      place({ x: 190, y: 54, w: 640 }, `<div class="tilt">` + browser(A + 'final-ta-overview.png', { w: 640, h: 520, zoom: 1.18, url: 'app.eightfold.ai/positions/overview', scroll: -300, d: L + 's' }) + '</div>') +
      place({ x: 40, y: 318, z: 6 }, `<div class="fl m-bob" style="--d:6s;--amp:-6px"><div style="${anim(kT, L)}">` + card(A + 'final-ta-overview.png', { x: 112, y: 651, w: 783, h: 184 }, 300, { r: 14 }) + '</div></div>') +
      place({ x: 636, y: 250, z: 6 }, `<div class="fl m-bob" style="--d:12s;--amp:-8px;--dl:-3s">` + card(A + 'final-ta-overview.png', { x: 2151, y: 1089, w: 648, h: 250 }, 236, { r: 14 }) + '</div>') +
      chip('4 role dashboards', { x: 700, y: 392, motion: 'm-bob', vars: { '--d': '6s', '--amp': '-4px', '--dl': '-2s' } }) +
      cp.html)
  }];
};
