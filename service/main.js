import './calendar.js';
import './demo.js';
import { renderer } from './particles.js';

const $ = (id) => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('header');
const root = document.documentElement;
const screens = [...document.querySelectorAll('.screen')];
const art = [...document.querySelectorAll('.art')];
const modules = [...document.querySelectorAll('.module')];
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));

// Each pose has a center and bounds in the original particle coordinate space.
// Fit the art independently of the text, even when a demo or FAQ changes height.
const bounds = [
  [720, 495, 1440, 900],
  [991, 687, 290, 292],
  [991, 625, 755, 350],
  [990, 330, 480, 430],
  [1020, 477, 710, 680],
  [1046, 478, 650, 650],
  [991, 717, 557, 220],
  [290, 599, 570, 240],
  [991, 717, 557, 220],
  [1062, 450, 570, 900],
  [720, 730, 1440, 440],
];
function fit(rect, [x, y, width, height], stretch = false) {
  const sx = rect.width / width,
    sy = rect.height / height;
  const a = stretch ? sx : Math.min(sx, sy),
    b = stretch ? sy : a;
  return [rect.left + rect.width / 2 - x * a, rect.top + rect.height / 2 - y * b, a, b];
}
let draw,
  frame,
  start,
  layout,
  dirty = true;
function wake() {
  if (!frame && !document.hidden) frame = requestAnimationFrame(render);
}
function refresh() {
  dirty = true;
  wake();
}
function measure() {
  const w = root.clientWidth,
    h = innerHeight,
    mobile = w < 810;
  const rects = art.map((el) => el.getBoundingClientRect());
  const steps = modules.map((el) => el.getBoundingClientRect());
  const maps = rects.map((r, i) => fit(r, bounds[i], i === 0 || i === 10));
  const cubes = steps.map((r, i) => fit(r, [243 + 318 * i, 461, 210, 210]));
  maps.push(cubes[0]);
  const bar = header.offsetHeight;
  const tops = screens.map((s) => s.getBoundingClientRect().top - bar);
  const boundaries = [tops[5] + bar, tops.at(-1) + bar];
  header.classList.toggle('light', tops[5] < -bar / 2 && tops.at(-1) > -bar / 2);
  root.classList.toggle('at-start', scrollY <= 0);
  // The active pair shares one particle order. Extra visible folds retain
  // their settled illustrations while the active particles move between them.
  const layers = [];
  const visible = (i) =>
    i === 11
      ? steps.some((r) => r.bottom >= 0 && r.top <= h)
      : rects[i].bottom >= -80 && rects[i].top <= h + 80;
  // On shorter screens, wait until the artwork beneath the demo is in view.
  const stops = tops.map((top, i) => {
    if (!i || i > 11) return top;
    const r = i === 11 ? steps[0] : rects[i];
    return Math.max(top, r.top + r.height / 2 - h * 0.65);
  });
  let k = 0;
  while (k < 12 && stops[k + 1] <= 0) k++;
  const distance = stops[k + 1] - stops[k];
  const f = reduce.matches || k >= 11 ? 0 : clamp((-stops[k] / distance - 0.08) / 0.78);
  for (let i = 0; i < 12; i++) {
    if (i === k && f > 0) {
      layers.push({ k: i, f, alpha: 1 });
      continue;
    }
    if (i < k || !visible(i)) continue;
    let alpha = 1;
    if (!reduce.matches && i === k + 1) {
      alpha = 1 - ease(f);
      if (k === 0 && h < 1200) alpha = 0;
    }
    if (alpha > 0) layers.push({ k: i, f: 0, alpha });
  }
  return { w, h, mobile, maps, cubes, layers, boundaries };
}
function render(now) {
  frame = 0;
  if (dirty) layout = measure();
  dirty = false;
  if (!draw) return;
  if (!start) start = now;
  const elapsed = (now - start) / 1000,
    still = reduce.matches;
  draw({ layout, still, time: still ? 0 : elapsed, entry: elapsed + scrollY / 140 });
  if (!still && layout.layers.length) wake();
}
const observer = new ResizeObserver(refresh);
for (const el of [...screens, ...art, ...modules, header]) observer.observe(el);
addEventListener('scroll', refresh, { passive: true });
addEventListener('resize', refresh);
reduce.addEventListener('change', refresh);
document.addEventListener('visibilitychange', refresh);
const menus = document.querySelectorAll('header details');
const closeDetails = () => menus.forEach((el) => (el.open = false));
const menu = $('menu');
function closeMenu() {
  closeDetails();
  menu.setAttribute('aria-expanded', 'false');
  header.classList.remove('open');
}
menu.onclick = () => {
  if (header.classList.toggle('open')) menu.setAttribute('aria-expanded', 'true');
  else closeMenu();
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !document.querySelector('dialog[open]')) closeMenu();
});
matchMedia('(min-width:1200px)').addEventListener('change', closeMenu);
function go(el) {
  const far = Math.abs(el.getBoundingClientRect().top) > innerHeight * 1.6;
  el.scrollIntoView({ block: 'start', behavior: reduce.matches || far ? 'instant' : 'smooth' });
}
const routes = { top: 'hero', faster: 'problem', system: 'pivot', code: 'dev', price: 'pricing' };
document.addEventListener('click', (event) => {
  const el = event.target;
  if (!el.closest('details')) closeDetails();
  const button = el.closest('[data-go]');
  if (!el.closest('header') || button) closeMenu();
  if (el.matches('[data-close]')) el.closest('dialog').close();
  if (
    el.matches('dialog') &&
    (event.offsetX < 0 ||
      event.offsetY < 0 ||
      event.offsetX > el.offsetWidth ||
      event.offsetY > el.offsetHeight)
  )
    el.close();
  if (!button) return;
  const dest = button.dataset.go;
  button.closest('dialog')?.close();
  if (dest === 'call') $('audit').showModal();
  else go($(routes[dest] || dest));
});
const cases = [
  'Turn feedback on an AI answer into a review screen. Test the interaction before connecting the model.',
  'Describe a billing change. Your team can try it with sample invoices before engineering connects live data.',
  'Build a transaction preview from your own components. Test the flow before connecting a wallet.',
  'Try a shorter onboarding flow with a new hire. Hand the working front end to engineering.',
];
document.querySelectorAll('#industries button').forEach(
  (button, i) =>
    (button.onclick = () => {
      closeMenu();
      $('industryTitle').textContent = button.textContent;
      $('industry').querySelector('p').textContent = cases[i];
      $('industry').showModal();
    }),
);

refresh();
renderer($('field')).then((renderParticles) => {
  draw = renderParticles;
  document.body.classList.add('ready');
  refresh();
});
