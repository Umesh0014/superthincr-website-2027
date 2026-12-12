import fs from 'node:fs'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const S = (id) => `file:///tmp/rl/out/${id}.png`;
const BLUE = '#4F44E0';
const css = `
*{box-sizing:border-box;margin:0}
body{font-family:Figtree,Roboto,Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.c{position:relative;overflow:hidden;background:#09081a}
.glow{position:absolute;border-radius:50%;filter:blur(120px)}
.phone{position:absolute;border-radius:var(--r,64px);padding:var(--p,14px);background:linear-gradient(150deg,#3a33a8 0%,#151233 30%,#0b0a1c 70%,#2d2790 100%);box-shadow:0 0 0 2px rgba(140,130,255,.55) inset,0 60px 120px rgba(0,0,0,.55),0 0 80px rgba(79,68,224,.25)}
.phone .s{width:100%;height:100%;border-radius:calc(var(--r,64px) - var(--p,14px));overflow:hidden;background:#fff}
.phone .s img{width:100%;display:block}
.phone .notch{position:absolute;top:calc(var(--p,14px) + 10px);left:50%;width:16%;height:18px;margin-left:-8%;border-radius:20px;background:#0b0a1c}
.card{position:absolute;border-radius:28px;background:rgba(20,18,46,.72);border:1.5px solid rgba(140,130,255,.35);backdrop-filter:blur(18px);box-shadow:0 40px 80px rgba(0,0,0,.45);overflow:hidden}
.chip{position:absolute;display:flex;align-items:center;gap:14px;padding:18px 28px;border-radius:999px;background:#151233;border:2px solid rgba(140,130,255,.45);color:#e9e7ff;font-weight:600;font-size:30px;white-space:nowrap}
.chip.on{background:${BLUE};border-color:#8d85ff;color:#fff}
.line{position:absolute;border-top:3px dashed rgba(140,130,255,.55)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(140,130,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(140,130,255,.06) 1px,transparent 1px);background-size:80px 80px}
.wm{color:#fff;font-family:Montserrat,Figtree,sans-serif;font-weight:700;letter-spacing:-.01em}
`;
const phone = (id, x, y, w, h, extra = '', r = 64, p = 14, pos = 'top') =>
  `<div class="phone" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--r:${r}px;--p:${p}px;${extra}"><div class="s"><img src="${S(id)}" style="object-position:${pos}"></div></div>`;
const glow = (x, y, w, h, c = BLUE, o = .9) => `<div class="glow" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${c};opacity:${o}"></div>`;
const crop = (id, sx, sy, sw, sh, x, y, w, extra = '') => { const k = w / sw; return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${sh * k}px;overflow:hidden;border-radius:24px;${extra}"><img src="${S(id)}" style="position:absolute;width:${360 * k}px;left:${-sx * k}px;top:${-sy * k}px"></div>`; };
const flowNode = (t, x, y, on) => `<div class="chip${on ? ' on' : ''}" style="left:${x}px;top:${y}px">${t}</div>`;
const logoTile = (i, x, y, w) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w * 1.13}px;border-radius:32px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5),0 0 0 2px rgba(140,130,255,.35)"><img src="file:///tmp/mw/i${i}.png" style="width:100%;height:100%;object-fit:contain;background:#000"></div>`;
const relevelMark = (size) => `<div style="display:flex;flex-direction:column;align-items:center;line-height:1"><div class="wm" style="font-size:${size}px">Relevel</div><div style="color:rgba(255,255,255,.8);font-size:${size * .34}px;font-weight:500;margin-top:${size * .1}px">by Unacademy</div></div>`;

const C = {};
// hero 1962x824: two phones tilted on indigo glow
C['hero'] = [1962, 824, `
${glow(-200, 420, 1400, 700)}${glow(1300, -300, 900, 600, '#7a6cff', .45)}<div class="grid"></div>
${phone(60, 520, 70, 420, 860, 'transform:rotate(-8deg)')}
${phone(112, 1010, 120, 420, 880, 'transform:rotate(6deg)')}`];
// g5 1552x1200: close-up top of a phone
C['g5'] = [1552, 1200, `${glow(200, 700, 1400, 800)}<div class="grid"></div>
${phone(36, 240, 160, 1100, 2300, '', 120, 28)}<div class="notch" style="display:none"></div>`];
// g6 1552x1200: floating result cards on indigo gradient
C['g6'] = [1552, 1200, `<div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 20% 100%,${BLUE} 0%,#2a2380 40%,#09081a 85%)"></div>
<div class="card" style="left:300px;top:110px;width:960px;padding:0;background:#fff">${crop(112, 0, 60, 360, 300, 0, 0, 960, 'position:relative;border-radius:0')}</div>
<div class="card" style="left:110px;top:860px;width:640px;background:#fff">${crop(64, 0, 235, 360, 135, 0, 0, 620, 'position:relative;border-radius:0')}</div>
<div class="card" style="left:800px;top:800px;width:640px;background:#fff">${crop(112, 0, 650, 360, 200, 0, 0, 640, 'position:relative;border-radius:0')}</div>`];
// g7 2340x1350: two phones tilted on light-to-indigo gradient
C['g7'] = [2340, 1350, `<div style="position:absolute;inset:0;background:linear-gradient(120deg,#f4f2ff 0%,#c9c3ff 38%,${BLUE} 70%,#1b1660 100%)"></div>
${phone(64, 680, 140, 520, 1120, 'transform:rotate(-14deg)')}
${phone(120, 1240, 60, 520, 1180, 'transform:rotate(-14deg)', 64, 14)}`];
// f9 2340x1350: flow
{
  const n = [['Choose a track', 980, 150, 1], ['Sign up with OTP', 980, 300], ['Book a slot', 1450, 300], ['Take the test', 1450, 450, 1], ['Score out of 1000', 1450, 600],
  ['500+: Qualified', 1900, 750, 1], ['Profile to 800+ recruiters', 1720, 900], ['~5 interviews', 1820, 1050, 1],
  ['Below 500', 1000, 750], ['Course to crack the test', 900, 900], ['Retake', 1000, 1050]];
  C['f9'] = [2340, 1350, `${glow(-100, 600, 1500, 900)}${glow(1600, 700, 900, 700, '#7a6cff', .5)}<div class="grid"></div>
${phone(60, 230, 190, 470, 980)}
<div class="line" style="left:720px;top:190px;width:260px"></div>
<div class="line" style="left:1330px;top:190px;width:300px;transform:rotate(30deg);transform-origin:left"></div>
${n.map((a) => flowNode(...a)).join('')}`];
}
// w11 3120x1800: wireframe wall + tilted phone
C['w11'] = [3120, 1800, `<div style="position:absolute;inset:-200px;display:flex;gap:60px;transform:rotate(-6deg);opacity:.22;filter:grayscale(1) contrast(.9)">
${[14, 10, 64, 36, 65, 121, 134, 137, 145, 160, 39].map((id) => `<img src="${S(id)}" style="width:360px;height:1900px;object-fit:cover;object-position:top;border-radius:24px">`).join('')}</div>
<div style="position:absolute;inset:0;background:radial-gradient(60% 70% at 50% 55%,rgba(79,68,224,.55),rgba(9,8,26,.92) 70%)"></div>
${phone(121, 1280, 180, 600, 1300, 'transform:rotate(-20deg) skewX(8deg)')}`];
C['bg0'] = [3360, 1800, `${glow(-600, 1100, 2400, 1200, BLUE, .85)}${glow(2300, -500, 1500, 900, '#3a2fc0', .6)}`];
// bg12 3360x1654: indigo glow
C['bg12'] = [3360, 1654, `${glow(1080, 700, 1200, 900, BLUE, .9)}${glow(1400, 1000, 600, 500, '#8d85ff', .6)}`];
// logo13 3120x458
C['logo13'] = [3120, 458, `${glow(900, 200, 1300, 400, BLUE, .7)}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${relevelMark(150)}</div>`];
// c14 1552x1200: score card
C['c14'] = [1552, 1200, `${glow(0, 700, 1600, 800, BLUE, .8)}<div class="grid"></div>
<div style="position:absolute;left:0;right:0;top:120px;display:flex;justify-content:space-around;color:rgba(255,255,255,.7);font-size:44px">Your score<span>Cut-off</span></div>
<div class="card" style="left:150px;top:250px;width:1250px;height:560px;display:flex;align-items:center;justify-content:space-around;color:#fff">
<div style="text-align:center"><div style="font-size:210px;font-weight:800;letter-spacing:-.04em">970</div><div style="font-size:40px;opacity:.75">out of 1000</div></div>
<div style="font-size:120px;opacity:.4">/</div>
<div style="text-align:center"><div style="font-size:210px;font-weight:800;letter-spacing:-.04em;color:#a9a3ff">500</div><div style="font-size:40px;opacity:.75">to get a profile</div></div></div>
<div class="chip on" style="left:560px;top:880px;font-size:44px;padding:26px 46px">✓ Qualified</div>`];
// c15 1552x1200: logo tile + achiever card
C['c15'] = [1552, 1200, `<div style="position:absolute;inset:0;background:#09081a"></div>
<div class="card" style="left:20px;top:20px;width:746px;height:560px;display:flex;align-items:center;justify-content:center;background:#151233">${relevelMark(110)}</div>
<div class="card" style="left:786px;top:20px;width:746px;height:560px;background:#fff">${crop(140, 0, 60, 360, 275, 0, 0, 746, 'position:relative;border-radius:0')}</div>
<div class="card" style="left:20px;top:600px;width:1512px;height:580px;background:radial-gradient(90% 120% at 50% 120%,${BLUE},#151233 70%)">
<div style="position:absolute;left:300px;top:200px;width:912px;border-radius:24px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.4)">${crop(140, 0, 465, 360, 112, 0, 0, 912, 'position:relative;border-radius:0')}</div></div>`];
// grid16 2340x1350: tilted screen wall
C['grid16'] = [2340, 1350, `${glow(600, 500, 1300, 900, BLUE, .6)}
<div style="position:absolute;left:-300px;top:-500px;display:grid;grid-template-columns:repeat(7,360px);gap:44px;transform:rotate(-12deg) skewX(10deg)">
${[60, 14, 10, 65, 36, 64, 65, 120, 121, 133, 134, 137, 112, 114, 115, 140, 144, 145, 149, 84, 39, 160, 60, 36, 112, 140, 149, 120].map((id) => `<img src="${S(id)}" style="width:360px;height:740px;object-fit:cover;object-position:top;border-radius:26px;box-shadow:0 20px 40px rgba(0,0,0,.5)">`).join('')}</div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(9,8,26,0) 60%,rgba(9,8,26,.7))"></div>`];
// p17 2340x1350: two phones + side panel
C['p17'] = [2340, 1350, `${glow(-200, 500, 1500, 1000)}<div class="grid"></div>
<div class="chip on" style="left:180px;top:170px">Test feedback</div>
${phone(134, 560, 160, 500, 1060)}
${phone(137, 1110, 220, 500, 1060)}
<div class="card" style="left:1700px;top:300px;width:520px;background:#fff">${crop(112, 0, 640, 360, 310, 0, 0, 520, 'position:relative;border-radius:0')}</div>`];
// t18 2340x1350: big title + phone
C['t18'] = [2340, 1350, `${glow(500, 800, 1400, 800)}<div class="grid"></div>
<div style="position:absolute;left:0;right:0;top:330px;text-align:center;color:rgba(255,255,255,.14);font-size:330px;font-weight:800;letter-spacing:-.04em;line-height:.95">Score<br>to job</div>
${phone(112, 900, 170, 540, 1150)}
<div class="chip on" style="left:520px;top:520px">970 / 1000</div>
<div class="chip" style="left:1520px;top:760px">Profile live for recruiters</div>`];
// r19 2340x1350: qualified / not qualified / retake
C['r19'] = [2340, 1350, `${glow(300, 700, 1700, 800, BLUE, .7)}<div class="grid"></div>
${phone(112, 330, 220, 500, 1080, 'transform:rotate(-6deg)')}
${phone(114, 920, 150, 500, 1080)}
${phone(115, 1510, 220, 500, 1080, 'transform:rotate(6deg)')}`];
// d20 2340x1377: recruiter view
C['d20'] = [2340, 1377, `${glow(300, 700, 1800, 900, BLUE, .6)}<div class="grid"></div>
${phone(144, 300, 200, 500, 1080)}
${phone(145, 920, 140, 500, 1080)}
${phone(149, 1540, 200, 500, 1080)}`];
// p21 2340x900: hiring partners
C['p21'] = [2340, 900, `<div style="position:absolute;left:0;top:0;width:1170px;height:900px;background:radial-gradient(100% 100% at 30% 100%,${BLUE},#151233 75%)"></div>
${[49, 54, 52, 55, 51, 58].map((i, k) => logoTile(i, 120 + (k % 3) * 330, 110 + Math.floor(k / 3) * 360, 290)).join('')}
<div style="position:absolute;left:1290px;top:250px;width:900px;color:#d9d6ff;font-size:58px;line-height:1.25;font-weight:500">800+ hiring partners<br><span style="color:#8d85ff">see the score first,</span><br>then the CV.</div>`];
// design system cards at 4 sizes
const fontCard = (w, h) => `<div class="c" style="width:${w}px;height:${h}px;background:#121029;border-radius:0">${glow(-w * .2, h * .6, w * .9, h * .7, BLUE, .8)}
<div style="position:absolute;left:${w * .06}px;top:${w * .04}px;right:${w * .06}px;display:flex;justify-content:space-between;color:#cfcaff;font-size:${Math.max(12, w * .016)}px;letter-spacing:.08em">/FONT<span>/MAIN FONT</span></div>
<div style="position:absolute;left:${w * .06}px;top:${h * .14}px;color:#fff;font-family:Roboto,sans-serif;font-size:${w * .1}px;font-weight:500">Roboto</div>
<div style="position:absolute;left:${w * .06}px;bottom:${h * .07}px;right:${w * .3}px;color:#fff;font-family:Roboto,sans-serif;font-size:${Math.max(12, w * .026)}px;line-height:1.35">Aa, Bb, Cc, Dd, Ee, Ff, Gg, Hh, Ii, Jj, Kk, Ll, Mm, Nn, Oo, Pp, Qq, Rr, Ss, Tt, Uu, Vv, Ww, Xx, Yy, Zz</div></div>`;
const logoCard = (w, h) => `<div class="c" style="width:${w}px;height:${h}px;background:#121029">
<div style="position:absolute;right:${w * .06}px;top:${w * .04}px;text-align:right;color:#cfcaff;font-size:${Math.max(12, w * .016)}px">LOGO<br><span style="color:#fff">Wordmark</span></div>
<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${relevelMark(Math.min(w * .17, h * .22))}</div></div>`;
const sw = [['PRIMARY', 'Blue', '#4F44E0', '#fff'], ['PRIMARY', 'Black', '#1A1A1A', '#fff'], ['PRIMARY', 'White', '#FFFFFF', '#1A1A1A'], ['SECONDARY', 'Orange', '#FF9500', '#1A1A1A'], ['SECONDARY', 'Green', '#34C759', '#1A1A1A'], ['SECONDARY', 'Gray', '#AEAEB2', '#1A1A1A']];
const palCard = (w, h, vertical) => `<div style="width:${w}px;height:${h}px;display:grid;gap:${w * .012}px;grid-template-${vertical ? 'rows' : 'columns'}:repeat(6,1fr);background:#09081a">
${sw.map(([k, n, c, t]) => `<div style="background:${c};border-radius:${Math.max(8, w * .012)}px;color:${t};padding:${Math.max(8, w * .012)}px;display:flex;flex-direction:column;justify-content:flex-end;font-size:${Math.max(10, (vertical ? w : w / 6) * .07)}px;line-height:1.3"><b>${k}</b>${n} · ${c}</div>`).join('')}</div>`;
const ds = { 22: [fontCard, 1557, 1200], 23: [logoCard, 1557, 1200], 24: [palCard, 3120, 1400], 27: [fontCard, 676, 990], 28: [logoCard, 676, 990], 29: [palCard, 1356, 581], 32: [fontCard, 1344, 597], 33: [logoCard, 1344, 597], 34: [palCard, 1008, 2024, 1], 37: [fontCard, 515, 395], 38: [logoCard, 515, 395], 39: [palCard, 515, 2024, 1] };

const only = process.argv.slice(2);
const b = await chromium.launch(); const pg = await b.newPage({ deviceScaleFactor: 1 });
const shot = async (name, w, h, inner) => {
  if (only.length && !only.includes(name)) return;
  await pg.setViewportSize({ width: w, height: h });
  fs.writeFileSync('/tmp/rl/_c.html',`<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Roboto:wght@400;500&family=Montserrat:wght@600;700&display=block" rel="stylesheet"><style>${css}</style></head><body><div class="c" style="width:${w}px;height:${h}px">${inner}</div></body></html>`); await pg.goto('file:///tmp/rl/_c.html',{ waitUntil: 'networkidle' });
  await pg.waitForTimeout(150);
  await pg.screenshot({ path: `/tmp/rl/comp/${name}.png` }); console.log(name);
};
for (const [k, [w, h, inner]] of Object.entries(C)) await shot(k, w, h, inner);
for (const [k, [f, w, h, v]] of Object.entries(ds)) await shot('ds' + k, w, h, f(w, h, v));
await b.close();
