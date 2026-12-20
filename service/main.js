import './calendar.js';
import './demo.js';
import { renderer } from './particles.js';

const $ = (id) => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('header');
const root = document.documentElement;
const screens = [...document.querySelectorAll('.screen')];
const desktop = matchMedia('(min-width: 810px)');
// The snap targets stay in document flow while their contents are pinned.
const folds = screens.map((screen) => {
  const fold = document.createElement('div');
  fold.className = 'fold';
  screen.before(fold);
  fold.append(screen);
  return fold;
});
const pins = screens.map(() => 0);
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
function desktopLayout(w, h, maps, cubes, bar) {
  const boxes = folds.map((fold) => fold.getBoundingClientRect());
  const available = Math.max(1, h - bar);
  const last = boxes.length - 1;
  let k = 0;
  while (k < last && boxes[k + 1].top <= bar + 0.5) k++;
  // A tall fold can scroll to its end before any transition begins.
  const part = k === last ? 0 : clamp((h - boxes[k].bottom) / available);
  const f = reduce.matches ? Math.round(part) : clamp((part - 0.1) / 0.8);
  const wave = k === 4 || k === last - 1;
  const light = k === 4 ? f > 0.56 : k === last - 1 ? f < 0.56 : k >= 5 && k < last;
  header.classList.toggle('light', light);
  $('viewport').style.backgroundColor = light ? '#f9f9fb' : '#020205';
  screens.forEach((screen, i) => {
    const next = i === k + 1;
    const opacity = next
      ? ease((f - (wave ? 0.57 : 0.49)) / (wave ? 0.33 : 0.39))
      : i === k
        ? 1 - ease((f - 0.12) / (wave ? 0.28 : 0.37))
        : 0;
    const box = boxes[i];
    const anchor = next ? bar - box.top : i === k ? Math.max(0, h - box.bottom) : 0;
    const lift = (next ? 1 : -1) * (1 - opacity) * 30;
    const pin = anchor + (i === k || next ? lift : 0);
    // getBoundingClientRect includes the translation from the last paint.
    const delta = pin - pins[i];
    if (i < 11) maps[i][1] += delta;
    if (i === 11) for (const cube of cubes) cube[1] += delta;
    if (delta) {
      pins[i] = pin;
      screen.style.setProperty('--pin', pin + 'px');
    }
    if (screen.inert !== (opacity === 0)) screen.inert = opacity === 0;
    screen.style.opacity = opacity;
  });
  const layers = k < 12 ? [{ k, f, alpha: 1 }] : [];
  const boundaries = [
    k < 4 ? h * 2 : k === 4 ? h * (1.4 - 1.8 * f) : -h,
    k < last - 1 ? h * 2 : k === last - 1 ? h * (1.4 - 1.8 * f) : -h,
  ];
  return {
    w,
    h,
    mobile: false,
    maps,
    cubes,
    layers,
    boundaries,
    wave: wave ? f : -1,
    reverse: k === last - 1,
  };
}
function resetFolds() {
  screens.forEach((screen, i) => {
    screen.inert = false;
    screen.style.removeProperty('opacity');
    screen.style.removeProperty('--pin');
    pins[i] = 0;
  });
  $('viewport').style.removeProperty('background-color');
  refresh();
}
desktop.addEventListener('change', resetFolds);
function measure() {
  const w = root.clientWidth,
    h = innerHeight,
    mobile = !desktop.matches;
  const rects = art.map((el) => el.getBoundingClientRect());
  const steps = modules.map((el) => el.getBoundingClientRect());
  const maps = rects.map((r, i) => fit(r, bounds[i], i === 0 || i === 10));
  const cubes = steps.map((r, i) => fit(r, [243 + 318 * i, 461, 210, 210]));
  maps.push(cubes[0]);
  const bar = header.offsetHeight;
  if (!mobile) return desktopLayout(w, h, maps, cubes, bar);
  const tops = screens.map((s) => s.getBoundingClientRect().top - bar);
  const boundaries = [tops[5] + bar, tops.at(-1) + bar];
  header.classList.toggle('light', tops[5] < -bar / 2 && tops.at(-1) > -bar / 2);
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
  if (travel) {
    const progress = clamp((now - travel.start) / travel.duration);
    scrollTo(0, travel.from + (travel.to - travel.from) * ease(progress));
    dirty = true;
    if (progress === 1) finishTravel();
    else wake();
  }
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
for (const el of [...folds, ...screens, ...art, ...modules, header]) observer.observe(el);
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
// A wheel notch and a long trackpad fling should each advance one fold.
// Native snapping remains available for touch and scrollbar navigation.
let travel = null;
function finishTravel() {
  travel = null;
  root.classList.remove('changing-fold');
}
function moveTo(top) {
  finishTravel();
  const distance = Math.abs(top - scrollY);
  if (reduce.matches || distance > innerHeight * 1.5 || distance < 2) {
    scrollTo({ top, behavior: 'instant' });
  } else {
    root.classList.add('changing-fold');
    travel = {
      from: scrollY,
      to: top,
      start: performance.now(),
      duration: distance < innerHeight * 0.5 ? 340 : 920,
    };
  }
  refresh();
}
addEventListener('resize', finishTravel);
function go(el) {
  if (!desktop.matches) {
    const far = Math.abs(el.getBoundingClientRect().top) > innerHeight * 1.6;
    el.scrollIntoView({ block: 'start', behavior: reduce.matches || far ? 'instant' : 'smooth' });
    return;
  }
  moveTo(scrollY + el.closest('.fold').getBoundingClientRect().top - header.offsetHeight);
}
function advance(direction) {
  const bar = header.offsetHeight;
  const current = folds.find((fold) => fold.getBoundingClientRect().bottom > (innerHeight + bar) / 2);
  if (!current) return;
  const box = current.getBoundingClientRect();
  const remaining = direction > 0 ? box.bottom - innerHeight : bar - box.top;
  if (remaining > 1) {
    moveTo(scrollY + direction * Math.min(remaining, (innerHeight - bar) * 0.85));
    return;
  }
  const next = folds[folds.indexOf(current) + direction];
  if (!next) return;
  const target = next.getBoundingClientRect();
  moveTo(scrollY + (direction > 0 ? target.top - bar : target.bottom - innerHeight));
}
function canNavigate(event) {
  return (
    desktop.matches &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !document.querySelector('dialog[open],header.open') &&
    !event.target.closest?.('input,textarea,select,[contenteditable]')
  );
}
let lastWheel = 0,
  delta = 0,
  consumed = false;
addEventListener(
  'wheel',
  (event) => {
    if (!canNavigate(event) || !event.cancelable || Math.abs(event.deltaX) >= Math.abs(event.deltaY))
      return;
    event.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 160 || event.deltaY * delta < 0) {
      consumed = false;
      delta = 0;
    }
    lastWheel = now;
    delta += event.deltaY * (event.deltaMode === 0 ? 1 : 16);
    if (consumed || Math.abs(delta) < 18) return;
    consumed = true;
    if (!travel) {
      closeMenu();
      advance(Math.sign(delta));
    }
  },
  { passive: false },
);
document.addEventListener('keydown', (event) => {
  if (!canNavigate(event) || event.defaultPrevented) return;
  if (event.key === ' ' && event.target.closest('summary,button,a')) return;
  const direction = { ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1, ' ': event.shiftKey ? -1 : 1 }[
    event.key
  ];
  if (!direction && !['Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  closeMenu();
  if (!direction) go(event.key === 'Home' ? screens[0] : screens.at(-1));
  else if (!travel) advance(direction);
});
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

function followHash() {
  finishTravel();
  const index = screens.findIndex((el) => '#' + el.id === location.hash);
  if (index >= 0 && desktop.matches) folds[index].scrollIntoView({ block: 'start', behavior: 'instant' });
}
addEventListener('hashchange', followHash);
followHash();
refresh();
renderer($('field')).then((renderParticles) => {
  draw = renderParticles;
  document.body.classList.add('ready');
  refresh();
});
