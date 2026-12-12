// Animated SVG visuals for the Relevel Achievers case (dist/assets/relevel-achievers-*.svg).
// Pure SVG + CSS keyframes, so they play inside a plain <img> and keep the reference image frames 1:1.
// Placeholder people and numbers only. Usage: node relevel-achievers-motion.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const out = (name, svg) => fs.writeFileSync(path.join(root, 'dist/assets', `relevel-achievers-${name}.svg`), svg);
const FONT = `font-family="Figtree, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"`;
const INK = '#0b0b0c', MUTED = '#6b6b78', LINE = '#ececf2', ACC = '#3b3bf5', MINT = '#1fbf8f', GOLD = '#f5b301';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const t = (x, y, s, size, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${o.w || 500}" fill="${o.c || INK}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.cls ? ` class="${o.cls}"` : ''}${o.op != null ? ` opacity="${o.op}"` : ''}>${esc(s)}</text>`;

const PEOPLE = [
  ['Aarav K.', 'Backend Developer', 'CRED', '#ffb4a2'],
  ['Sneha P.', 'BD Associate', 'Razorpay', '#a8d8ff'],
  ['Rohit M.', 'Frontend Developer', 'upGrad', '#c9b8ff'],
  ['Ishita R.', 'Data Analyst', 'Urban Company', '#ffd88a'],
  ['Vikram S.', 'Backend Developer', 'Cultfit', '#9fe3c9'],
  ['Neha G.', 'Sales Associate', 'MoEngage', '#ffc2de'],
  ['Kunal D.', 'Frontend Developer', 'CRED', '#b6e0ff'],
  ['Pooja N.', 'BD Associate', 'Razorpay', '#ffd0a8'],
];
const CITIES = ['Bidar', 'Gaya', 'Bhilai', 'Nashik', 'Jhansi', 'Hubli', 'Ranchi', 'Guntur'];

// Simple person avatar: head + shoulders on a tinted circle.
const avatar = (cx, cy, r, tint, id) => `
  <g><clipPath id="av${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${tint}"/>
  <g clip-path="url(#av${id})" fill="#ffffff" opacity=".92">
    <circle cx="${cx}" cy="${cy - r * 0.18}" r="${r * 0.36}"/>
    <ellipse cx="${cx}" cy="${cy + r * 0.82}" rx="${r * 0.72}" ry="${r * 0.55}"/>
  </g></g>`;

const statusBar = () => `${t(28, 36, '9:41', 15, { w: 700 })}
  <g fill="${INK}"><rect x="318" y="25" width="18" height="11" rx="2"/><rect x="340" y="25" width="24" height="11" rx="3" fill="none" stroke="${INK}" stroke-width="1.5"/><rect x="342.5" y="27.5" width="17" height="6" rx="1.5"/></g>`;

// ---------- Screens (390 x 844 local space) ----------
let uid = 0;
function screenAchievers() {
  const id = ++uid;
  const cards = PEOPLE.slice(0, 3);
  return `
  <rect width="390" height="844" fill="#ffffff"/>
  ${statusBar()}
  ${t(24, 96, 'Achievers', 30, { w: 800 })}
  ${t(24, 124, 'Hired through Relevel', 15, { c: MUTED })}
  <g>${(() => { let x = 24; return ['All', 'Tech', 'Business', 'Sales'].map((c, i) => { const w = c.length * 8.5 + 32, g = `<rect x="${x}" y="146" width="${w}" height="34" rx="17" fill="${i ? '#f3f3f8' : INK}"/>${t(x + w / 2, 168, c, 14, { w: 600, c: i ? INK : '#fff', a: 'middle' })}`; x += w + 8; return g; }).join(''); })()}</g>
  <defs><linearGradient id="vg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c6cff"/><stop offset="1" stop-color="#3b3bf5"/></linearGradient>
  <clipPath id="vc${id}"><rect x="24" y="200" width="342" height="420" rx="24"/></clipPath></defs>
  <g clip-path="url(#vc${id})">
    <rect x="24" y="200" width="342" height="420" fill="url(#vg${id})"/>
    <g class="kb"><ellipse cx="195" cy="600" rx="150" ry="140" fill="#20206a"/><rect x="172" y="420" width="46" height="60" rx="18" fill="#f1c4ad"/><ellipse cx="195" cy="352" rx="86" ry="92" fill="#1b1b2a"/><ellipse cx="195" cy="372" rx="70" ry="80" fill="#ffd9c7"/><path d="M125 350c6-48 38-74 70-74s66 22 72 74c-22-26-44-34-72-34s-50 8-70 34z" fill="#1b1b2a"/></g>
    <rect x="24" y="470" width="342" height="150" fill="url(#shade${id})"/>
    <linearGradient id="shade${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></linearGradient>
    <g class="pulse"><circle cx="195" cy="380" r="34" fill="#ffffff" opacity=".9"/><path d="M186 364l26 16-26 16z" fill="${ACC}"/></g>
    ${t(44, 548, `${cards[0][0]} · ${CITIES[0]}`, 18, { w: 700, c: '#fff' })}
    ${t(44, 574, `${cards[0][1]} at ${cards[0][2]}`, 14, { c: '#e6e6ff' })}
    <rect x="44" y="592" width="302" height="5" rx="2.5" fill="#ffffff" opacity=".3"/>
    <rect x="44" y="592" width="302" height="5" rx="2.5" fill="#ffffff" class="play"/>
  </g>
  ${cards.slice(1).map((p, i) => `
    <g transform="translate(${24 + i * 175} 640)"><rect width="167" height="180" rx="20" fill="#f6f6fb"/>
    ${avatar(36, 40, 22, p[3], `${id}c${i}`)}
    ${t(16, 92, p[0], 15, { w: 700 })}${t(16, 114, p[1].split(' ')[0], 13, { c: MUTED })}
    <rect x="16" y="130" width="${p[2].length * 8 + 22}" height="28" rx="14" fill="#e9f8f2"/>${t(27, 149, p[2], 12, { w: 700, c: MINT })}</g>`).join('')}`;
}

function feedRow(p, i, y, id) {
  return `<g transform="translate(20 ${y})"><rect width="350" height="76" rx="18" fill="#ffffff" stroke="${LINE}"/>
    ${avatar(38, 38, 22, p[3], `${id}f${i}${y}`)}
    ${t(72, 32, p[0], 15, { w: 700 })}${t(72, 54, `${p[1]} · ${p[2]}`, 12.5, { c: MUTED })}
    <rect x="282" y="24" width="54" height="28" rx="14" fill="#e9f8f2"/>${t(309, 43, 'Hired', 12, { w: 700, c: MINT, a: 'middle' })}</g>`;
}
function screenRecentlyHired() {
  const id = ++uid;
  const rows = PEOPLE.map((p, i) => feedRow(p, i, i * 86, id)).join('');
  return `
  <rect width="390" height="844" fill="#f6f6fb"/>
  ${statusBar()}
  ${t(24, 96, 'Recently hired', 30, { w: 800 })}
  <circle cx="30" cy="122" r="5" fill="${MINT}" class="blink"/>${t(42, 127, 'Live · 312 offers this month', 14, { c: MUTED })}
  <clipPath id="fc${id}"><rect x="0" y="150" width="390" height="694"/></clipPath>
  <g clip-path="url(#fc${id})"><g class="feed" transform="translate(0 160)">${rows}<g transform="translate(0 ${PEOPLE.length * 86})">${rows}</g></g></g>`;
}

function screenLeaderboard() {
  const id = ++uid;
  const pod = [[1, 195, 210, 44, PEOPLE[3]], [2, 85, 236, 36, PEOPLE[1]], [3, 305, 236, 36, PEOPLE[4]]];
  const others = [PEOPLE[0], PEOPLE[6], PEOPLE[2], PEOPLE[5], PEOPLE[7]];
  const scores = [688, 671, 659, 644, 633];
  const rowY = (k) => 400 + k * 70;
  const rows = others.map((p, k) => `<g class="lb-row lb-r${k}"><g transform="translate(20 ${rowY(k)})"><rect width="350" height="60" rx="16" fill="#ffffff" stroke="${LINE}"/>
    ${k ? `<g class="rk-a">${t(22, 37, `${k + 4}`, 16, { w: 800, c: MUTED })}</g><g class="rk-b">${t(22, 37, `${k + 5}`, 16, { w: 800, c: MUTED })}</g>` : t(22, 37, '4', 16, { w: 800, c: MUTED })}${avatar(66, 30, 18, p[3], `${id}l${k}`)}${t(94, 36, p[0], 15, { w: 600 })}${t(330, 37, scores[k], 16, { w: 800, a: 'end' })}</g></g>`).join('');
  return `
  <rect width="390" height="844" fill="#ffffff"/>
  ${statusBar()}
  ${t(24, 96, 'Leaderboard', 30, { w: 800 })}
  <rect x="24" y="112" width="96" height="30" rx="15" fill="#efefff"/>${t(72, 132, 'Backend', 13, { w: 700, c: ACC, a: 'middle' })}
  <rect x="128" y="112" width="104" height="30" rx="15" fill="#f3f3f8"/>${t(180, 132, 'December', 13, { w: 600, a: 'middle' })}
  ${pod.map(([n, x, y, r, p]) => `${avatar(x, y, r, p[3], `${id}p${n}`)}<circle cx="${x + r * 0.7}" cy="${y - r * 0.7}" r="13" fill="${n === 1 ? GOLD : '#c9c9d6'}"/>${t(x + r * 0.7, y - r * 0.7 + 5, n, 13, { w: 800, c: '#fff', a: 'middle' })}${t(x, y + r + 26, p[0], 14, { w: 700, a: 'middle' })}${t(x, y + r + 46, [719, 702, 694][n - 1], 13, { c: MUTED, a: 'middle' })}`).join('')}
  ${rows}
  <g class="you"><g transform="translate(20 ${rowY(4) + 70})"><rect width="350" height="60" rx="16" fill="${ACC}"/>
    <g class="rk-a">${t(22, 37, '9', 16, { w: 800, c: '#fff' })}</g><g class="rk-b">${t(22, 37, '5', 16, { w: 800, c: '#fff' })}</g>
    ${avatar(66, 30, 18, '#ffd9c7', `${id}you`)}${t(94, 36, 'You', 15, { w: 700, c: '#fff' })}
    <g class="rk-a">${t(330, 37, '612', 16, { w: 800, c: '#fff', a: 'end' })}</g><g class="rk-b">${t(330, 37, '679', 16, { w: 800, c: '#fff', a: 'end' })}</g></g></g>`;
}

function screenResult() {
  const id = ++uid;
  const C = 2 * Math.PI * 92;
  return `
  <rect width="390" height="844" fill="#ffffff"/>
  ${statusBar()}
  ${t(24, 96, 'Your result', 30, { w: 800 })}
  ${t(24, 124, 'Backend Development · Phase 1', 14, { c: MUTED })}
  <circle cx="195" cy="270" r="92" fill="none" stroke="#efefff" stroke-width="18"/>
  <circle cx="195" cy="270" r="92" fill="none" stroke="${ACC}" stroke-width="18" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 195 270)" class="ring" style="--c:${C};--to:${C * 0.33}"/>
  ${t(195, 278, '612', 46, { w: 800, a: 'middle' })}${t(195, 304, 'out of 900', 13, { c: MUTED, a: 'middle' })}
  <rect x="112" y="384" width="166" height="34" rx="17" fill="#e9f8f2"/>${t(195, 406, 'Profile unlocked', 14, { w: 700, c: MINT, a: 'middle' })}
  <g transform="translate(20 440)"><rect width="350" height="150" rx="20" fill="#f6f6fb"/>
    ${t(20, 36, 'Bring a friend to the test', 17, { w: 700 })}${t(20, 60, 'Share your score and invite friends', 13, { c: MUTED })}
    ${[0, 1, 2].map((k) => avatar(36 + k * 30, 102, 18, PEOPLE[k + 2][3], `${id}r${k}`)).join('')}
    <g class="pulse-soft"><rect x="196" y="82" width="134" height="42" rx="21" fill="${INK}"/>${t(263, 109, 'Invite', 15, { w: 700, c: '#fff', a: 'middle' })}</g></g>
  <g transform="translate(20 606)"><rect width="350" height="200" rx="20" fill="#1b1b2a"/>
    ${avatar(175, 92, 50, '#7c6cff', `${id}vr`)}
    <circle cx="36" cy="34" r="7" fill="#ff4d4f" class="blink"/>${t(52, 39, 'REC  0:24 / 1:00', 13, { w: 700, c: '#fff' })}
    ${t(20, 176, 'Video resume', 16, { w: 700, c: '#fff' })}${t(330, 176, 'Recruiters watch this', 12, { c: '#b9b9cc', a: 'end' })}</g>`;
}

// ---------- Phone + scenes ----------
function phone(x, y, scale, rot, screen, extra = '') {
  const id = ++uid;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})"${extra}>
    <rect x="-14" y="-14" width="418" height="872" rx="64" fill="#1c1c22"/>
    <rect x="-10" y="-10" width="410" height="864" rx="60" fill="#3a3a44"/>
    <rect x="-4" y="-4" width="398" height="852" rx="56" fill="#0d0d10"/>
    <clipPath id="ph${id}"><rect width="390" height="844" rx="50"/></clipPath>
    <g clip-path="url(#ph${id})" ${FONT}>${screen}</g>
    <rect x="135" y="12" width="120" height="34" rx="17" fill="#0d0d10"/>
  </g>`;
}
const toast = (x, y, title, sub, cls) => `<g class="${cls}" ${FONT}><g transform="translate(${x} ${y})">
  <rect width="330" height="78" rx="22" fill="#ffffff" filter="url(#sh)"/>
  <circle cx="40" cy="39" r="22" fill="#e9f8f2"/><path d="M30 40l7 7 14-15" stroke="${MINT}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${t(74, 34, title, 16, { w: 700 })}${t(74, 56, sub, 13, { c: MUTED })}</g></g>`;

const CSS = `
  .kb,.play,.pulse,.pulse-soft{transform-box:fill-box}
  .kb{animation:kb 9s ease-in-out infinite alternate;transform-origin:center}
  @keyframes kb{to{transform:scale(1.08) translateY(-6px)}}
  .play{transform-origin:left;animation:play 6s linear infinite}
  @keyframes play{from{transform:scaleX(0)}to{transform:scaleX(1)}}
  .pulse{transform-origin:center;animation:pulse 2.4s ease-in-out infinite}
  @keyframes pulse{50%{transform:scale(1.08)}}
  .pulse-soft{transform-origin:center;animation:pulse 3s ease-in-out infinite}
  .blink{animation:blink 1.2s steps(2,start) infinite}
  @keyframes blink{to{visibility:hidden}}
  .feed{animation:feed 14s linear infinite}
  @keyframes feed{from{transform:translateY(0)}to{transform:translateY(-${PEOPLE.length * 86}px)}}
  .you{animation:climb 8s cubic-bezier(.6,0,.2,1) infinite}
  @keyframes climb{0%,18%{transform:translateY(0)}48%,82%{transform:translateY(-${70 * 4}px)}100%{transform:translateY(0)}}
  .lb-row{animation:make 8s cubic-bezier(.6,0,.2,1) infinite}
  .lb-r0{animation:none}.lb-r1,.lb-r2,.lb-r3,.lb-r4{animation-name:shift}
  @keyframes shift{0%,18%{transform:translateY(0)}48%,82%{transform:translateY(70px)}100%{transform:translateY(0)}}
  .rk-a{animation:rka 8s infinite}.rk-b{animation:rkb 8s infinite}
  @keyframes rka{0%,40%{opacity:1}44%,90%{opacity:0}100%{opacity:1}}
  @keyframes rkb{0%,40%{opacity:0}44%,90%{opacity:1}100%{opacity:0}}
  .ring{animation:ring 6s cubic-bezier(.3,0,.2,1) infinite}
  @keyframes ring{0%{stroke-dashoffset:var(--c)}40%,85%{stroke-dashoffset:var(--to)}100%{stroke-dashoffset:var(--c)}}
  .toast1{animation:toast 8s cubic-bezier(.2,.8,.2,1) infinite}
  .toast2{animation:toast 8s cubic-bezier(.2,.8,.2,1) 4s infinite;opacity:0}
  @keyframes toast{0%{opacity:0;transform:translateY(24px) scale(.96)}8%,42%{opacity:1;transform:none}50%,100%{opacity:0;transform:translateY(-12px)}}
  .float{animation:float 7s ease-in-out infinite alternate}
  .float2{animation:float 8s ease-in-out -3s infinite alternate}
  @keyframes float{to{transform:translateY(-14px)}}
  .swoosh{stroke-dasharray:2600;stroke-dashoffset:2600;animation:draw 5s ease-out forwards}
  @keyframes draw{to{stroke-dashoffset:0}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}.play{transform:scaleX(.6)}.ring{stroke-dashoffset:var(--to)}.toast2{opacity:0}}
`;
const defs = (w, h, a, b) => `<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
  <clipPath id="frame"><rect width="${w}" height="${h}" rx="${Math.round(w * 0.025)}"/></clipPath>
  <filter id="sh" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#14145a" flood-opacity=".22"/></filter>
</defs><style>${CSS}</style>`;
const svg = (w, h, body, a = '#5a5cff', b = '#8f7dff') => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Relevel achievers, recently hired and leaderboard screens">${defs(w, h, a, b)}
<g clip-path="url(#frame)"><rect width="${w}" height="${h}" fill="url(#bg)"/>${body}</g></svg>`;

// ---------- Real Relevel screens (rendered from the Mobile Web canvas, names and photos replaced) ----------
const SRC = path.join(root, 'assets-src/relevel-achievers');
const jpg = (n) => `data:image/jpeg;base64,${fs.readFileSync(path.join(SRC, `${n}.jpg`)).toString('base64')}`;
const H = { 219: 760, 76: 1072, 77: 950, 140: 1395, 143: 1395, 153: 795, 167: 3496, 203: 1431, 210: 896, 112: 1614, 221: 760, 228: 945, 195: 384 };
const W = { 210: 424 };
let kf = '';
// A phone showing one real screen (360 wide); long screens scroll slowly inside the phone.
function realPhone(x, y, scale, rot, n, delay = 0) {
  const id = ++uid, w = W[n] || 360, h = H[n] * (360 / w), view = 760;
  const dist = Math.max(0, Math.round(h - view));
  const dur = Math.max(8, Math.round(dist / 60) + 6);
  if (dist) kf += `@keyframes sc${id}{0%,15%{transform:translateY(0)}55%,70%{transform:translateY(-${dist}px)}100%{transform:translateY(0)}}.sc${id}{animation:sc${id} ${dur}s cubic-bezier(.45,0,.25,1) ${delay}s infinite}`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">
    <rect x="-14" y="-14" width="388" height="${view + 28}" rx="54" fill="#1c1c22"/>
    <rect x="-10" y="-10" width="380" height="${view + 20}" rx="50" fill="#3a3a44"/>
    <rect x="-4" y="-4" width="368" height="${view + 8}" rx="46" fill="#0d0d10"/>
    <clipPath id="rp${id}"><rect width="360" height="${view}" rx="42"/></clipPath>
    <g clip-path="url(#rp${id})"><rect width="360" height="${view}" fill="#fafafa"/><g class="sc${id}"><image href="${jpg(n)}" width="360" height="${h}" preserveAspectRatio="none"/></g></g>
  </g>`;
}
const svgReal = (w, h, body, a, b) => svg(w, h, body, a, b).replace('</style>', () => `${kf}</style>`);

// Hero 1642 x 824, same frame as the reference hero image.
kf = '';
out('hero', svgReal(1642, 824, `
  <path class="swoosh" d="M-40 700 C 240 560, 420 860, 700 700 S 1180 420, 1360 560 S 1640 360, 1700 120" stroke="#ffffff" stroke-opacity=".28" stroke-width="44" fill="none" stroke-linecap="round"/>
  <g class="float2">${realPhone(170, 330, 0.95, -22, 76)}</g>
  <g class="float">${realPhone(590, 160, 1.0, -9, 153, 1)}</g>
  ${realPhone(1000, 40, 1.12, -3, 140, 2)}
  ${toast(1250, 150, 'New offer · Business Development', 'Bidar → Bengaluru', 'toast1')}
  ${toast(1250, 150, 'Moved up to #2', 'August leaderboard', 'toast2')}`, '#5a5cff', '#8f7dff'));

// Section visuals 3120 x 1800 (reference section frame).
const scene = (name, phones, a, b, extra = '') => { kf = ''; const body = `
  <path class="swoosh" d="M-80 1500 C 600 1150, 900 1800, 1600 1450 S 2600 900, 3200 1100" stroke="#ffffff" stroke-opacity=".3" stroke-width="80" fill="none" stroke-linecap="round"/>
  ${phones}${extra}`; out(name, svgReal(3120, 1800, body, a, b)); };
const big = (x, n, d = 0, y = 130) => realPhone(x, y, 2.0, 0, n, d);
const toastL = (x, y, a, b2) => toast(0, 0, a, b2, 'toast1').replace('translate(0 0)', `translate(${x} ${y}) scale(2.1)`);

scene('achievers', `${big(700, 76)}${big(1700, 167, 1)}`, '#dcd8ff', '#b9c4ff', toastL(2380, 1380, 'Registered for the summit', 'Relevel Achievers Summit'));
scene('leaderboard', `${big(700, 140)}${big(1700, 143, 2)}`, '#e3e0ff', '#cfd9ff', toastL(120, 220, 'Moved up to #2', 'August leaderboard'));
scene('recently-hired', `${big(700, 153)}${big(1700, 112, 1)}`, '#d9f5ea', '#bfe5ff', toastL(2380, 260, 'Profile unlocked', 'Recruiters can now see you'));
scene('referral', `${big(520, 203)}${realPhone(1320, 170, 2.0, 0, 228, 1)}${realPhone(2120, 130, 2.0, 0, 221, 2)}`, '#ffe9d6', '#ffd2e4');
// Overview board of real screens, slow pan.
kf = '';
out('trio', svgReal(3120, 1800, `<g class="pan"><image href="${jpg('board')}" x="260" y="120" width="2600" height="2355" preserveAspectRatio="xMidYMin meet" filter="url(#sh)"/></g>`, '#5a5cff', '#8f7dff').replace('</style>', '.pan{animation:pan 22s ease-in-out infinite alternate}@keyframes pan{to{transform:translateY(-640px)}}</style>'));
// Smaller frames from the reference layout (about gallery and half-width rows).
const frame = (name, w, h, body, a, b) => { kf = ''; const inner = body(); out(name, svgReal(w, h, `
  <path class="swoosh" d="M-60 ${h * 0.85} C ${w * 0.25} ${h * 0.6}, ${w * 0.4} ${h * 1.05}, ${w * 0.6} ${h * 0.8} S ${w * 0.9} ${h * 0.45}, ${w + 60} ${h * 0.55}" stroke="#ffffff" stroke-opacity=".3" stroke-width="${Math.round(w / 40)}" fill="none" stroke-linecap="round"/>${inner}`, a, b)); };
frame('about-1', 1556, 1200, () => `<g class="float">${realPhone(548, 90, 1.3, 0, 77)}</g>`, '#dcd8ff', '#b9c4ff');
frame('about-2', 1556, 1200, () => `<g class="float2">${realPhone(512, 90, 1.25, 0, 210, 1)}</g>`, '#ffe9d6', '#ffd2e4');
frame('about-3', 3120, 1800, () => `${realPhone(620, 380, 1.7, -8, 76)}${realPhone(1250, 200, 1.8, 0, 140, 1)}${realPhone(1920, 380, 1.7, 8, 203, 2)}`, '#5a5cff', '#8f7dff');
frame('row-1', 3120, 1200, () => `${realPhone(560, 160, 1.6, 0, 77)}${realPhone(1270, 110, 1.6, 0, 143, 1)}${realPhone(1980, 160, 1.6, 0, 153, 2)}`, '#e3e0ff', '#cfd9ff');
frame('row-2', 3120, 1200, () => `${realPhone(760, 140, 1.6, 0, 210)}${realPhone(1780, 140, 1.6, 0, 228, 1)}`, '#ffe9d6', '#ffd2e4');
frame('results', 3120, 1800, () => `${realPhone(620, 260, 1.8, -6, 112)}${realPhone(1260, 160, 1.9, 0, 221, 1)}${realPhone(1940, 260, 1.8, 6, 167, 2)}`, '#d9f5ea', '#bfe5ff');
// Wireframing: a flat row of early-flow screens (old onboarding + experiment boards), like the reference row of cards.
{ kf = ''; const cards = [219, 228, 221, 112, 203].map((n, i) => { const w = 520, h = H[n] * (w / 360); const x = 150 + i * 580, id = ++uid;
  return `<g transform="translate(${x} 200)"><rect width="${w}" height="1400" rx="36" fill="#ffffff" filter="url(#sh)"/><clipPath id="wf${id}"><rect width="${w}" height="1400" rx="36"/></clipPath><g clip-path="url(#wf${id})"><image href="${jpg(n)}" width="${w}" height="${h}" preserveAspectRatio="none"/></g></g>`; }).join('');
  out('wireframes', svgReal(3120, 1800, `<g class="float">${cards}</g>`, '#eef0ff', '#dfe4ff')); }
console.log('wrote relevel-achievers-{hero,achievers,recently-hired,leaderboard,referral,trio}.svg');
