import { stage, place, laptop, browser, phone, card, screen, chip, cursorPath, window_, anim } from '../lib.mjs';
const S = '/mnt/project-files/career-hub/screens/';
export const slug = '_demo';
export const comps = () => {
  // 1) Hero: laptop with auto-scrolling feed + floating callouts (3120x1800)
  const k1 = window_(8, 92), k2 = window_(20, 80), k3 = window_(34, 70);
  const hero = {
    name: 'hero', w: 3120, h: 1800, loop: 10, posterAt: 5,
    css: k1.css + k2.css + k3.css,
    html: stage({ bg: '#eaf1fb', ly: '40%' },
      place({ x: 290, y: 90, w: 980 }, laptop(S + 'home-employee-feed-full.png', { w: 980, scroll: -900, d: '10s' })) +
      place({ x: 1060, y: 470, z: 5 }, `<div style="${anim(k1, 10)}">` + card(S + 'marketplace-project-matches.png', { x: 2152, y: 1030, w: 576, h: 466 }, 250, { r: 18 }) + '</div>') +
      place({ x: 120, y: 560, z: 5 }, `<div style="${anim(k2, 10)}">` + card(S + 'home-skills-interests.png', { x: 652, y: 500, w: 1576, h: 950 }, 380, { r: 18 }) + '</div>') +
      `<div style="${anim(k3, 10)}">` + chip('Good potential match', { x: 1180, y: 410, color: '#e6b800' }) + '</div>')
  };
  // 2) Layered window + zoomed callout + cursor (1552x1200)
  const cp = cursorPath([[0, 560, 520], [25, 470, 250, true], [55, 470, 250], [80, 300, 420, true], [100, 560, 520]], 8);
  const kc = window_(26, 96, { from: 'opacity:0;scale:.92;translate:-20px 10px', to: 'opacity:1;scale:1;translate:0 0' });
  const layered = {
    name: 'layered', w: 1552, h: 1200, loop: 8, css: cp.css + kc.css,
    html: stage({ bg: '#f2f2ef' },
      place({ x: 46, y: 56, w: 600 }, browser(S + 'marketplace-project-matches.png', { w: 600, h: 430, url: 'careers.eightfold.ai' })) +
      place({ x: 430, y: 200, z: 4 }, `<div style="${anim(kc, 8)};transform-origin:20% 30%">` + card(S + 'marketplace-project-matches.png', { x: 2152, y: 1030, w: 576, h: 466 }, 300, { r: 20, ring: true }) + '</div>') + cp.html)
  };
  // 3) Phone trio flat-on (crop desktop screens into phone width just to test the frame)
  const trio = {
    name: 'phones', w: 1552, h: 1200, loop: 8,
    html: stage({ bg: '#efebfa' },
      [0, 1, 2].map((i) => `<div class="tint-col" style="left:${36 + i * 240}px;top:40px;width:224px;height:520px;background:${['#e4ddf7', '#ebe5fa', '#e4ddf7'][i]}"></div>`).join('') +
      place({ x: 58, y: 80 + 0 }, phone('assets-src/relevel-achievers/112.jpg', { w: 180, scroll: true, d: '8s' })) +
      place({ x: 298, y: 64 }, `<div class="m-bob" style="--d:8s;--amp:-6px">` + phone('assets-src/relevel-achievers/140.jpg', { w: 180 }) + '</div>') +
      place({ x: 538, y: 80 }, phone('assets-src/relevel-achievers/153.jpg', { w: 180, variant: 'light-ti' })))
  };
  return [hero, layered, trio];
};
