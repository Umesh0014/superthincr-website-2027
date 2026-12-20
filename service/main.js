import './calendar.js';
import './demo.js';
import { renderer } from './particles.js';

const $ = (id) => document.getElementById(id);
const screens = [...document.querySelectorAll('.screen')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('header');
const root = document.documentElement;
const main = document.querySelector('main');
const last = screens.length - 1;
const faq = screens.indexOf($('faq'));
const clamp = (v, max = 1) => Math.max(0, Math.min(max, v));
const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
let layout,
  draw,
  position = 0,
  target = 0,
  active = -1,
  touched = false,
  settle;
let start = 0,
  previous = 0,
  request = 0,
  dirty = true;
let lastPaint = -1,
  anchor = 0;
const step = () => (root.scrollHeight - innerHeight) / last;
const read = () => clamp(scrollY / step(), last);
function resize() {
  const w = root.clientWidth,
    h = innerHeight;
  const mobile = w / h < 1.09;
  const width = mobile ? 430 : 1440,
    height = mobile ? 860 : 900;
  const scale = Math.min(w / width, h / height),
    left = (w - scale * width) / 2,
    top = (h - scale * height) / 2;
  root.classList.toggle('mobile', mobile);
  root.style.setProperty('--height', h + 'px');
  root.style.setProperty('--width', w + 'px');
  document.body.style.height = h * screens.length + 'px';
  main.style.transform = 'translate(' + left + 'px,' + top + 'px) scale(' + scale + ')';
  main.style.setProperty('--bleed', left / scale + 'px');
  main.style.setProperty('--bottom', top / scale + 'px');
  const maps = Array.from({ length: 12 }, () => [left, top, scale, scale]);
  function place(k, x, y, cx, cy, sx, sy = sx) {
    maps[k] = [left + scale * (cx - sx * x), top + scale * (cy - sy * y), scale * sx, scale * sy];
  }
  if (mobile) {
    place(0, 720, 495, 215, 440, 0.446, 0.85);
    place(1, 991, 687, 215, 680, 0.84);
    place(2, 991, 696, 215, 696, 0.525);
    place(3, 990, 330, 215, 417, 0.6);
    place(4, 1020, 477, 215, 555, 0.56);
    place(5, 1046, 478, 215, 565, 0.61);
    place(6, 991, 717, 215, 735, 0.61);
    place(7, 290, 599, 215, 760, 0.74);
    place(8, 991, 717, 215, 751, 0.53);
    place(9, 1062, 450, 215, 677, 0.43, 0.37);
    place(10, 720, 579, 215, 480, w / scale / 1440, 0.97);
    place(11, 0, 0, 0, 0, 0.61);
  } else {
    place(0, 720, 495, 720, 495, Math.min(1.36, (1.23 * w) / scale / 1440), 1);
    place(10, 720, 579, 720, 579, w / scale / 1440, 1 + top / (321 * scale));
  }
  layout = { w, h, mobile, scale, maps };
  if (active >= 0) scrollTo(0, target * step());
  position = target = read();
  anchor = Math.round(target);
  dirty = true;
  wake();
}
function wake() {
  if (!request && !document.hidden) request = requestAnimationFrame(render);
}
function render(now) {
  request = 0;
  if (!start) start = now;
  const dt = Math.min(55, now - previous);
  previous = now;
  const still = reduce.matches;
  position = still
    ? Math.round(target)
    : Math.abs(target - position) < 0.00025
      ? target
      : position + (target - position) * (1 - Math.exp(-dt / 78));
  const k = Math.floor(position),
    part = position - k;
  const f = clamp((part - 0.12) / 0.76);
  const index = Math.round(position);
  if (lastPaint !== position || dirty) {
    lastPaint = position;
    if (active !== index || dirty) {
      active = index;
      screens.forEach((screen, i) => {
        screen.inert = i !== index;
      });
      main.setAttribute('data-current', screens[index].id);
    }
    const wave = k === 4 || k === faq;
    const light = k === 4 ? f > 0.56 : k === faq ? f < 0.56 : k >= 5 && k <= faq;
    header.classList.toggle('light', light);
    $('viewport').style.backgroundColor = light ? '#f9f9fb' : '#020205';
    for (let i = 0; i <= last; i++) {
      const screen = screens[i];
      if (i !== k && i !== k + 1) {
        if (screen.style.visibility !== 'hidden') screen.style.visibility = 'hidden';
        continue;
      }
      const next = i !== k;
      const opacity = next
        ? ease((f - (wave ? 0.57 : 0.43)) / (wave ? 0.33 : 0.39))
        : 1 - ease((f - 0.12) / (wave ? 0.28 : 0.37));
      screen.style.visibility = opacity === 0 ? 'hidden' : 'visible';
      screen.style.opacity = opacity;
      screen.style.transform = 'translateY(' + (next ? 1 : -1) * (1 - opacity) * 30 + 'px)';
    }
  }
  const elapsed = (now - start) / 1000;
  // Pricing and FAQ share a paper background. Start the last wave at the offer.
  if (draw)
    draw({
      k: k >= faq ? k - 1 : k,
      f: k === faq - 1 ? 0 : f,
      layout,
      still,
      time: still ? 0 : elapsed,
      entry: elapsed + part * 3,
    });
  dirty = false;
  if ((!still && k < 12) || (Math.abs(position - target) > 0.0001 && !still)) wake();
}

function go(index) {
  const n = clamp(index, last);
  const far = Math.abs(position - n) > 1.5;
  anchor = n;
  scrollTo({ top: n * step(), behavior: reduce.matches || far ? 'instant' : 'smooth' });
  if (far || reduce.matches) {
    position = target = n;
    wake();
  }
}
function snapGap() {
  clearTimeout(settle);
  settle = setTimeout(() => {
    const gap = Math.abs(target - Math.round(target));
    if (touched || gap < 0.18 || document.querySelector('dialog[open]')) return;
    // Finish a deliberate gesture without snapping a slow scroll back mid-read.
    let stop = Math.round(target);
    if (gap > 0.28 && stop === anchor && !reduce.matches) stop += Math.sign(target - anchor);
    go(stop);
  }, 480);
}
addEventListener(
  'scroll',
  () => {
    target = read();
    if (Math.abs(target - Math.round(target)) < 0.12) anchor = Math.round(target);
    wake();
    snapGap();
  },
  { passive: true },
);
addEventListener(
  'touchstart',
  () => {
    touched = true;
  },
  { passive: true },
);
for (const name of ['touchend', 'touchcancel'])
  addEventListener(
    name,
    () => {
      touched = false;
      snapGap();
    },
    { passive: true },
  );
addEventListener('resize', resize);
reduce.addEventListener('change', wake);
document.addEventListener('visibilitychange', wake);
const details = document.querySelector('header details');
const menu = $('menu');
function closeMenu() {
  details.open = false;
  menu.setAttribute('aria-expanded', 'false');
  header.classList.remove('open');
}
menu.onclick = () => {
  if (header.classList.toggle('open')) menu.setAttribute('aria-expanded', 'true');
  else closeMenu();
};
document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape') closeMenu();
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === ' ' && e.target.closest('button,summary,a')) return;
  if (e.key === 'End' || e.key === 'Home') e.target.blur();
  const n = Math.round(target);
  const keys = {
    ArrowDown: n + 1,
    ArrowUp: n - 1,
    PageDown: n + 1,
    PageUp: n - 1,
    Home: 0,
    End: last,
    ' ': n + (e.shiftKey ? -1 : 1),
  };
  if (Object.hasOwn(keys, e.key)) {
    e.preventDefault();
    closeMenu();
    go(keys[e.key]);
  }
});
const routes = { top: 'hero', faster: 'problem', system: 'pivot', code: 'dev', price: 'pricing' };
document.addEventListener('click', (event) => {
  const el = event.target;
  if (!el.closest('details')) details.open = false;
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
  else go(screens.indexOf($(routes[dest] || dest)));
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

resize();
function followLink() {
  const index = screens.findIndex((screen) => '#' + screen.id === location.hash);
  if (index < 0) return;
  scrollTo(0, index * step());
  anchor = position = target = index;
  wake();
}
followLink();
addEventListener('hashchange', followLink);
renderer($('field')).then((renderParticles) => {
  draw = renderParticles;
  start = 0;
  dirty = true;
  wake();
});
