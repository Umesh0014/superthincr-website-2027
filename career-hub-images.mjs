// Composes Career Hub case images in the QTalent reference image style (same slot sizes),
// using real rendered screens. Usage: node career-hub-images.mjs <screensDir>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const root = path.dirname(new URL(import.meta.url).pathname);
const S = process.argv[2] || '/mnt/project-files/career-hub/screens';
const out = path.join(root, 'dist/assets/career-hub');
fs.mkdirSync(out, { recursive: true });
const src = (n) => 'file://' + path.join(S, n + '.png');
const INK = '#0b0b0c', ACC = '#3b3bf5', MINT = '#7fe0c8', SOFT = '#eef0ff', WARM = '#f4efe6';
const base = `<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{font-family:Figtree,system-ui,sans-serif;overflow:hidden}
.scr{display:block;border-radius:18px;box-shadow:0 30px 80px rgba(11,11,12,.25);background:#fff;object-fit:cover;object-position:top}
.stage{position:absolute;inset:0;overflow:hidden}.c{position:absolute}</style>`;
const glow = (a, b) => `radial-gradient(60% 70% at 30% 20%, ${a}, transparent 70%), radial-gradient(50% 60% at 85% 90%, ${b}, transparent 70%)`;
// tilted grid of screens (wireframes / mobile cards / moodboard rows)
const tiltGrid = (list, { bg, gray = false, cols = 4, w = 900, rot = -18, scale = 1 }) => {
  let cells = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < cols; c++) {
    const n = list[(r * cols + c + r) % list.length];
    cells += `<img class="scr" src="${src(n)}" style="width:${w}px;height:${Math.round(w * 0.62)}px;${gray ? 'filter:grayscale(1) contrast(.9) brightness(1.04);' : ''}">`;
  }
  return `<div class="stage" style="background:${bg}"><div class="c" style="left:50%;top:50%;transform:translate(-50%,-50%) rotate(${rot}deg) scale(${scale});display:grid;grid-template-columns:repeat(${cols},${w}px);gap:56px">${cells}</div></div>`;
};
const table = (rows, head, w) => `<div class="stage" style="background:#fff;padding:0"><table style="width:100%;height:100%;border-collapse:collapse;font-size:${w > 2000 ? 46 : 30}px;color:${INK}">
<tr>${head.map((h, i) => `<th style="background:${i ? ACC : INK};color:#fff;padding:28px 36px;text-align:left;font-weight:600">${h}</th>`).join('')}</tr>
${rows.map((r) => `<tr>${r.map((cell, i) => `<td style="vertical-align:top;padding:28px 36px;border-bottom:2px solid #e6e7f2;${i ? '' : `background:${SOFT};font-weight:600;width:22%`}">${Array.isArray(cell) ? `<ul style="padding-left:1.1em;line-height:1.45">${cell.map((x) => `<li>${x}</li>`).join('')}</ul>` : cell}</td>`).join('')}</tr>`).join('')}</table></div>`;
const competitors = [
  ['HRIS career portals', ['Job listings already live in the HR system', 'Trusted by HR and IT'], ['Employees must know what to search for', 'Profiles copied from payroll, mostly empty']],
  ['Learning platforms', ['Large course catalogues', 'Skill tags on every course'], ['Courses are not tied to real roles or projects', 'No view of where a career can go']],
  ['Talent marketplaces', ['Gigs and projects inside the company', 'Matching on skills'], ['Long setup before any match appears', 'Managers post, employees rarely apply']],
  ['External job boards', ['Familiar search and apply flows', 'Rich job content'], ['Built to move people out, not up', 'No link to internal growth or mentors']],
];
// flow diagram (dark): columns of nodes joined by lines
const flow = (w, h, fs = 30) => {
  const cols = [
    ['Sign in', 'Welcome'], ['Import public career info', 'Review experience', 'Education'], ['Skills', 'Suggested skills'],
    ['Goals', 'Career interests'], ['Preferences', 'Profile visibility'], ['Home feed', 'Jobs', 'Projects', 'Courses', 'Mentors'],
  ];
  const colors = ['#2a2a30', ACC, '#2a2a30', MINT, '#2a2a30', ACC];
  return `<div class="stage" style="background:${INK};display:flex;align-items:center;justify-content:space-around;padding:0 ${w * 0.03}px">
  <div style="position:absolute;left:5%;right:5%;top:50%;height:3px;background:linear-gradient(90deg,${ACC},${MINT})"></div>
  ${cols.map((c, i) => `<div style="display:flex;flex-direction:column;gap:${fs * 0.7}px;z-index:1">${c.map((n, j) => `<div style="padding:${fs * 0.55}px ${fs}px;border-radius:999px;font-size:${fs}px;font-weight:600;white-space:nowrap;${j === 0 ? `background:${colors[i]};color:${colors[i] === MINT ? INK : '#fff'}` : 'border:2px solid #3a3a44;color:#c9c9d3;background:#141418'}">${n}</div>`).join('')}</div>`).join('')}</div>`;
};

// vertical versions for phones (shown full width, no sideways swipe)
const flowV = () => {
  const steps = [['Sign in', ['Welcome']], ['Import public career info', ['Review experience', 'Education']], ['Skills', ['Suggested skills']],
    ['Goals', ['Career interests']], ['Preferences', ['Profile visibility']], ['Home feed', ['Jobs', 'Projects', 'Courses', 'Mentors']]];
  const col = [ '#2a2a30', ACC, '#2a2a30', MINT, '#2a2a30', ACC ];
  return `<div class="stage" style="background:${INK};padding:80px 70px">
  <div class="c" style="left:104px;top:120px;bottom:300px;width:4px;background:linear-gradient(${ACC},${MINT})"></div>
  ${steps.map(([h, subs], i) => `<div style="position:relative;margin-bottom:46px;padding-left:100px">
    <span style="position:absolute;left:22px;top:18px;width:28px;height:28px;border-radius:50%;background:${col[i] === '#2a2a30' ? '#fff' : col[i]};border:6px solid ${INK}"></span>
    <div style="display:inline-block;padding:16px 30px;border-radius:999px;font-size:40px;font-weight:600;background:${col[i]};color:${col[i] === MINT ? INK : '#fff'}">${i + 1}. ${h}</div>
    <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:16px">${subs.map((x) => `<span style="padding:12px 24px;border-radius:999px;border:2px solid #3a3a44;color:#c9c9d3;font-size:32px;font-weight:500">${x}</span>`).join('')}</div></div>`).join('')}</div>`;
};
const compV = () => `<div class="stage" style="background:#fff;padding:10px 0">${competitors.map(([h, ok, bad]) => `<div style="margin:0 0 28px;border-radius:28px;overflow:hidden;border:2px solid #e6e7f2">
  <div style="background:${INK};color:#fff;font-size:42px;font-weight:600;padding:24px 32px">${h}</div>
  <div style="padding:22px 32px;font-size:32px;line-height:1.4;color:${INK}"><b style="color:${ACC}">Works:</b> ${ok.join('. ')}.<br><b style="color:#d4493a">Falls short:</b> ${bad.join('. ')}.</div></div>`).join('')}</div>`;
const slots = {
  // hero background glow
  'hero-bg': [3360, 1800, `<div class="stage" style="background:${INK}"><div class="c" style="inset:0;background:${glow('rgba(59,59,245,.85)', 'rgba(127,224,200,.35)')};filter:blur(40px)"></div></div>`],
  // subhero banner: desktop screen on a soft stage
  'banner': [3120, 1760, `<div class="stage" style="background:linear-gradient(180deg,#dfe3ff 0%,#eef0ff 55%,${WARM} 55%,#efe6d6 100%)">
    <div class="c" style="left:50%;top:44%;transform:translate(-50%,-50%);width:1900px;padding:34px 34px 60px;background:#16161a;border-radius:40px;box-shadow:0 80px 120px rgba(11,11,12,.25)"><img src="${src('home-employee-feed')}" style="width:100%;display:block;border-radius:12px"></div>
    <div class="c" style="left:50%;top:84%;transform:translateX(-50%);width:500px;height:150px;background:linear-gradient(#cfd2e0,#b9bccc);clip-path:polygon(18% 0,82% 0,100% 100%,0 100%)"></div></div>`],
  'logo': [263, 81, `<div class="stage" style="display:flex;align-items:center;gap:10px;color:${INK};font-weight:700;font-size:30px"><span style="width:34px;height:34px;border-radius:50%;border:6px solid ${ACC}"></span>Career Hub</div>`],
  'quote': [1556, 1200, `<div class="stage" style="background:${ACC};color:#fff;padding:150px 140px;display:flex;flex-direction:column;justify-content:space-between">
    <div class="c" style="right:-260px;bottom:-260px;width:900px;height:900px;border-radius:50%;border:120px solid rgba(255,255,255,.08)"></div>
    <div style="font-size:92px;line-height:1.12;font-weight:600">“Your next role is already inside your company.”</div>
    <div style="font-size:44px;font-weight:600;display:flex;gap:18px;align-items:center"><span style="width:48px;height:48px;border-radius:50%;border:9px solid ${MINT}"></span>Eightfold Career Hub</div></div>`],
  'cards-tilt': [1556, 1200, `<div class="stage" style="background:#e6faf4"><div class="c" style="left:-120px;top:120px;transform:rotate(-14deg);display:flex;flex-direction:column;gap:50px">
    <img class="scr" src="${src('home-skills-interests')}" style="width:1500px;height:620px">
    <img class="scr" src="${src('onboarding-review-skills')}" style="width:1500px;height:620px;margin-left:260px;object-position:center 40%"></div></div>`],
  'profile-framed': [3244, 2032, `<div class="stage" style="background:${ACC};"><div class="c" style="inset:0;background:${glow('rgba(127,224,200,.45)', 'rgba(11,11,12,.45)')}"></div>
    <img class="scr c" src="${src('onboarding-almost-there')}" style="left:50%;top:52%;transform:translate(-50%,-50%);width:2760px;height:1725px;border:22px solid #16161a;border-radius:44px"></div>`],
  'process': [3120, 860, flow(3120, 860, 34)],
  'competitors': [3120, 1218, table(competitors, ['Category', 'What works', 'What falls short'], 3120)],
  'competitors-375': [1000, 1420, compV()],
  'app-flow': [3120, 1395, flow(3120, 1395, 40)],
  'app-flow-768': [1792, 802, flow(1792, 802, 22)],
  'app-flow-375': [1000, 1340, flowV()],
  'wireframes': [3120, 1801, tiltGrid(['home-tasks', 'marketplace-post-project', 'home-my-activities', 'onboarding-review-experience', 'planner-career-paths-top', 'home-company-updates', 'marketplace-position-leads', 'home-team-culture'], { bg: '#d9dcec', gray: true, w: 880 })],
  'marketplace-pair': [3120, 1201, `<div class="stage" style="background:${SOFT};display:flex;gap:60px;align-items:center;justify-content:center">
    <img class="scr" src="${src('marketplace-project-matches')}" style="width:1450px;height:1000px;object-position:left top">
    <img class="scr" src="${src('marketplace-project-detail-top')}" style="width:1450px;height:1000px"></div>`],
  'planner-single': [3120, 1801, `<div class="stage" style="background:linear-gradient(160deg,#e3e6fb,#f4f5fd)"><img class="scr c" src="${src('planner-career-paths-top')}" style="left:50%;top:54%;transform:translate(-50%,-50%);width:2700px;height:1560px"></div>`],
  'moodboard': [3120, 1801, `<div class="stage" style="background:#fff;display:grid;grid-template-columns:1.2fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:28px;padding:28px">
    <img class="scr" src="${src('home-employee-feed')}" style="width:100%;height:100%">
    <div style="border-radius:18px;background:${INK};display:grid;place-items:center;color:#fff;font-size:120px;font-weight:700">Aa</div>
    <div style="border-radius:18px;display:grid;grid-template-columns:1fr 1fr;overflow:hidden">${[ACC, MINT, '#ff6b5a', '#f6c445'].map((c) => `<div style="background:${c}"></div>`).join('')}</div>
    <img class="scr" src="${src('home-team-culture')}" style="width:100%;height:100%">
    <img class="scr" src="${src('onboarding-welcome-modal')}" style="width:100%;height:100%;object-position:center">
    <img class="scr" src="${src('planner-welcome-ceo')}" style="width:100%;height:100%;object-position:center 30%"></div>`],
  'cards-dark': [3120, 1801, tiltGrid(['onboarding-review-skills', 'onboarding-almost-there', 'home-skills-interests', 'onboarding-goals', 'onboarding-review-experience', 'onboarding-welcome-modal', 'onboarding-preferences'], { bg: `linear-gradient(135deg,${ACC},#23239c)`, w: 820, rot: -24 })],
  'leads-callout': [3120, 1801, `<div class="stage" style="background:linear-gradient(180deg,#e6faf4 0 34%,#fff 34%)">
    <img class="scr c" src="${src('marketplace-candidate-leads')}" style="left:120px;top:160px;width:2100px;height:1575px;object-position:left top">
    <div class="c" style="right:120px;top:520px;width:1050px;height:760px;border-radius:24px;overflow:hidden;box-shadow:0 40px 100px rgba(59,59,245,.35);border:6px solid ${ACC}"><img src="${src('marketplace-candidate-leads')}" style="width:2880px;margin:-760px 0 0 -1180px"></div></div>`],
  'onboarding-phone': [3120, 1201, `<div class="stage" style="background:${WARM};display:flex;align-items:center;gap:70px;padding-left:140px">
    <img class="scr" src="${src('onboarding-review-experience')}" style="width:1300px;height:1000px;object-position:center 30%">
    <img class="scr" src="${src('onboarding-preferences')}" style="width:1300px;height:1000px;object-position:center 30%"></div>`],
  'laptop': [3120, 1801, `<div class="stage" style="background:${INK};perspective:3000px"><div class="c" style="inset:0;background:${glow('rgba(59,59,245,.55)', 'rgba(127,224,200,.25)')}"></div>
    <div class="c" style="left:50%;top:50%;width:2400px;transform:translate(-50%,-50%) rotateX(14deg) rotateY(-16deg) rotateZ(4deg);padding:30px;background:#1d1d22;border-radius:40px;box-shadow:0 120px 160px rgba(0,0,0,.6)"><img src="${src('marketplace-post-project')}" style="width:100%;display:block;border-radius:12px"></div></div>`],
  'components': [3120, 1201, `<div class="stage" style="background:${SOFT};display:grid;grid-template-columns:1fr 1fr;gap:40px;padding:60px">
    <div style="border-radius:24px;overflow:hidden;background:#fff"><img src="${src('home-skills-interests')}" style="width:2880px;margin:-260px 0 0 -760px"></div>
    <div style="border-radius:24px;overflow:hidden;background:#fff"><img src="${src('planner-career-paths-top')}" style="width:2880px;margin:-1080px 0 0 -20px"></div></div>`],
  'type': [3120, 1201, `<div class="stage" style="background:${INK};color:#fff;padding:120px 160px;display:flex;flex-direction:column;justify-content:space-between">
    <div class="c" style="inset:0;background:${glow('rgba(59,59,245,.5)', 'transparent')}"></div>
    <div style="font-size:44px;opacity:.6;z-index:1">CAREER HUB · UI LANGUAGE</div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;z-index:1"><div><div style="font-size:220px;font-weight:700;line-height:1">Grow inside.</div>
    <div style="font-size:44px;opacity:.7;margin-top:30px">Warm illustration · Soft gradients · Clear skill chips</div></div>
    <div style="display:flex">${[ACC, MINT, '#ff6b5a', '#ffffff'].map((c, i) => `<span style="width:150px;height:150px;border-radius:50%;background:${c};margin-left:${i ? -30 : 0}px;border:6px solid ${INK}"></span>`).join('')}</div></div></div>`],
};

const browser = await chromium.launch();
const only = process.argv[3];
for (const [name, [w, h, body]] of Object.entries(slots)) {
  if (only && only !== name) continue;
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const tmp = path.join('/tmp', 'ch-' + name + '.html');
  fs.writeFileSync(tmp, `<!doctype html><html><head>${base}</head><body style="width:${w}px;height:${h}px;position:relative">${body}</body></html>`);
  await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(out, name + '.png') });
  await page.close();
  console.log('composed', name, w, h);
}
await browser.close();
