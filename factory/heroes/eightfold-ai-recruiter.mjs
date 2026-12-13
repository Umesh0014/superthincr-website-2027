// Eightfold AI Recruiter hero: Create agent page in a tilted browser with the agent chat panel docked
// (true width: 720/2880 = 25% of the page), both scrolling; persona card + completeness ring float out.
import { stage, place, card, chip, window_, anim, url, dims } from '../lib.mjs';
const A = 'assets-src/eightfold-ai-recruiter/';
export const slug = 'eightfold-ai-recruiter';
const css = `.fl{filter:drop-shadow(0 30px 40px rgba(0,0,0,.45)) drop-shadow(0 6px 12px rgba(0,0,0,.25))}.fl .card{box-shadow:none}
.tilt{transform:perspective(1800px) rotateX(9deg) rotateY(-9deg) rotateZ(1deg);transform-origin:50% 0}
.tilt .browser{box-shadow:0 0 0 1px rgba(255,255,255,.08),0 60px 120px -30px rgba(0,0,0,.8)}
.dock{position:absolute;top:0;right:0;bottom:0;overflow:hidden;background:#fff;box-shadow:-10px 0 28px rgba(16,17,20,.14)}
.dock>img,.pg>img{display:block;width:100%;height:auto}`;

export const comps = () => {
  const L = 12, W = 680, H = 470, BAR = 30, Z = 1.2;
  const pageW = W * Z, panelW = pageW * dims(A + 'agent-chat-panel.png').w / dims(A + 'create-agent-page.png').w;
  const sc = (dist) => `class="m-scroll" style="--dist:${dist}px;--d:${L}s"`;
  const win = `<div class="browser" style="width:${W}px;--bar:${BAR}px;--r:12px"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">app.eightfold.ai/agents/create</div><div style="width:39px"></div></div>
    <div class="view" style="height:${H - BAR}px">
      <div class="pg" style="width:${pageW}px"><img src="${url(A + 'create-agent-page.png')}" ${sc(-330)}></div>
      <div class="dock" style="width:${panelW}px"><img src="${url(A + 'agent-chat-panel.png')}" ${sc(-760)}></div>
    </div></div>`;
  const kR = window_(3, 90, { from: 'opacity:0;translate:14px 10px;scale:.94', to: 'opacity:1;translate:0 0;scale:1' });
  return [{
    name: 'hero', w: 1800, h: 900, loop: L, posterAt: 1.2,
    css: css + kR.css,
    html: stage({ bg: '#0a0e1f', dark: true, accent: '#3b6cf5', lx: '62%', ly: '0%', lw: '70%', lh: '65%' },
      place({ x: 150, y: 46, w: W }, `<div class="tilt">${win}</div>`) +
      // persona card from the Create AI recruiter modal (not visible behind)
      place({ x: 34, y: 300, z: 6 }, `<div class="fl m-bob" style="--d:6s;--amp:-6px">` + card(A + 'modal-meet-nikhil.png', { x: 150, y: 300, w: 1528, h: 548 }, 370, { r: 16 }) + '</div>') +
      // completeness ring (hidden behind the docked panel in the window)
      place({ x: 700, y: 278, z: 6 }, `<div class="fl m-bob" style="--d:12s;--amp:-8px;--dl:-3s"><div style="${anim(kR, L)}">` + card(A + 'create-agent-page.png', { x: 1788, y: 646, w: 874, h: 640 }, 190, { r: 14 }) + '</div></div>') +
      chip('Set up by chat, in a side panel', { x: 44, y: 254, motion: 'm-bob', vars: { '--d': '6s', '--amp': '-4px', '--dl': '-2s' } }))
  }];
};
