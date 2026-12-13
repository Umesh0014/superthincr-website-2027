// Superthincr coded visuals runtime (no library).
// A visual is a scene JSON: a fixed-size stage (like a Figma frame) with layers.
// Each layer = one component (browser + screen, card, chip, cursor...) placed at x/y/w,
// plus motion tracks: keyframes in seconds on x, y, scale, rotate, opacity, draw, sx.
// Motion runs on the Web Animations API, one shared clock per scene, so a loop is seamless,
// it pauses when off screen and it respects reduced motion.
// Embed: <div data-stv="/v/scenes/name.json"></div><script type="module" src="/v/stv.js"></script>
// Edit: add ?edit to the page URL (loads /v/editor.js only then).
import * as CH from './kits/career-hub.js';
import * as UI from './kits/ui.js';
const COMPONENTS = { ...CH.COMPONENTS, ...UI.COMPONENTS };
const CSS = CH.CSS + UI.CSS;

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Each visual renders inside a shadow root, so the host page's CSS can never leak in (or out).
let sheet;
export function shadowSheet() {
  if (sheet) return sheet;
  const font = CSS.match(/@import url\('([^']+)'\);/);
  if (font && !document.querySelector(`link[href="${font[1]}"]`)) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: font[1] }));
  sheet = new CSSStyleSheet(); sheet.replaceSync(BASE_CSS + CSS.replace(/@import[^;]+;/, ''));
  return sheet;
}
const BASE_CSS = `:host{display:block;position:relative;width:100%;overflow:hidden;border-radius:var(--stv-r,24px);contain:layout paint;line-height:normal;text-align:left;letter-spacing:normal}
*{box-sizing:content-box}
.stv__stage{position:absolute;left:0;top:0;transform-origin:0 0}
.stv__layer{position:absolute;left:0;top:0;transform-origin:50% 50%}
.stv__fx{will-change:transform,opacity}
.stv-cursor{width:34px;height:34px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))}
.stv-cursor:after{content:"";position:absolute;left:-14px;top:-14px;width:40px;height:40px;border-radius:50%;background:var(--ring,rgba(59,108,245,.35));transform:scale(0);opacity:0}
.stv-cursor.is-click:after{animation:stv-ring .5s ease-out}
@keyframes stv-ring{0%{transform:scale(.2);opacity:1}100%{transform:scale(1.2);opacity:0}}`;

// ---- motion: keyframes in seconds -> WAAPI keyframes with offsets over the loop ----
const NUM = { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, draw: 1, sx: 1, sy: 1 };
function frame(k) {
  const f = {};
  if ('draw' in k) f.strokeDashoffset = String(1 - k.draw);
  if ('opacity' in k) f.opacity = k.opacity;
  const t = [];
  if ('x' in k || 'y' in k) t.push(`translate(${k.x || 0}px,${k.y || 0}px)`);
  if ('rotate' in k) t.push(`rotate(${k.rotate}deg)`);
  if ('scale' in k) t.push(`scale(${k.scale})`);
  if ('sx' in k) t.push(`scaleX(${k.sx})`);
  if ('sy' in k) t.push(`scaleY(${k.sy})`);
  if (t.length) f.transform = t.join(' ');
  return f;
}
// fill every key with the props used anywhere in the track so WAAPI interpolates cleanly
function normalise(keys) {
  const props = new Set(); keys.forEach((k) => Object.keys(k).forEach((p) => p in NUM && props.add(p)));
  let last = {}; props.forEach((p) => (last[p] = NUM[p]));
  const first = keys.find((k) => true) || {};
  props.forEach((p) => { if (p in first) last[p] = first[p]; });
  return keys.map((k) => { const o = { ...last }; props.forEach((p) => p in k && (o[p] = k[p])); last = o; return { ...o, t: k.t, ease: k.ease }; });
}
function toWaapi(keys, loop) {
  const ks = normalise([...keys].sort((a, b) => a.t - b.t));
  if (!ks.length) return null;
  if (ks[0].t > 0) ks.unshift({ ...ks[0], t: 0 });
  if (ks[ks.length - 1].t < loop) ks.push({ ...ks[ks.length - 1], t: loop });
  return ks.map((k) => ({ ...frame(k), offset: Math.min(1, Math.max(0, k.t / loop)), easing: k.ease || 'cubic-bezier(.22,.8,.24,1)' }));
}

// ---- scene ----
export class Scene {
  constructor(root, data) {
    this.root = root; this.data = data; this.anims = []; this.time = data.posterAt || 0;
    root.classList.add('stv');
    this.shadow = root.shadowRoot || root.attachShadow({ mode: 'open' });
    this.shadow.adoptedStyleSheets = [shadowSheet()];
    this.stage = document.createElement('div'); this.stage.className = 'stv__stage'; this.shadow.append(this.stage);
    new ResizeObserver(() => this.fit()).observe(root);
    if (!reduce) new IntersectionObserver(([e]) => (e.isIntersecting && !this.held ? this.play() : this.pause()), { rootMargin: '120px' }).observe(root);
    this.render();
  }
  fit() {
    const { w, h } = this.data.stage; const s = this.root.clientWidth / w;
    this.root.style.aspectRatio = `${w}/${h}`; this.stage.style.transform = `scale(${s})`; this.scale = s;
  }
  render() {
    const d = this.data, st = d.stage, wasPlaying = this.playing;
    const t = this.anims[0] ? this.anims[0].currentTime : (d.posterAt || 0) * 1000;
    this.anims.forEach((a) => a.cancel()); this.anims = [];
    this.stage.style.width = st.w + 'px'; this.stage.style.height = st.h + 'px';
    this.stage.style.background = st.bg; this.root.style.setProperty('--stv-r', (st.radius ?? 24) + 'px');
    this.stage.innerHTML = (st.glow ? `<div style="position:absolute;inset:0;background:${st.glow}"></div>` : '') +
      d.layers.filter((l) => !l.hidden).map((l) => this.layerHtml(l)).join('');
    this.fit();
    const loop = (d.loop || 10) * 1000;
    d.layers.filter((l) => !l.hidden).forEach((l) => {
      const el = this.stage.querySelector(`[data-id="${l.id}"]`);
      (l.motion || []).forEach((tr) => {
        const kf = toWaapi(tr.keys || [], d.loop || 10); if (!kf) return;
        const targets = tr.target ? el.querySelectorAll(tr.target) : [el.firstElementChild];
        targets.forEach((tg, i) => {
          const a = tg.animate(kf, { duration: loop, iterations: Infinity, delay: (tr.stagger || 0) * i * 1000, fill: 'both' });
          a.pause(); this.anims.push(a);
        });
      });
      if (l.type === 'cursor') this.clicks(el, l);
    });
    this.seek(t);
    if (wasPlaying && !reduce) this.play();
    this.onrender && this.onrender();
  }
  layerHtml(l) {
    const C = COMPONENTS[l.type]; const inner = C ? C(l.props || {}, l) : `<div>${l.type}?</div>`;
    const tf = `translate(${l.x || 0}px,${l.y || 0}px) rotate(${l.rotate || 0}deg) scale(${l.scale ?? 1})`;
    return `<div class="stv__layer" data-id="${l.id}" style="transform:${tf};${l.w ? `width:${l.w}px;` : ''}z-index:${l.z || 1};${l.style || ''}"><div class="stv__fx">${inner}</div></div>`;
  }
  // click rings on the cursor at the times listed in props.clicks
  clicks(el, l) {
    const c = el.querySelector('.stv-cursor'); if (!c) return;
    const clicks = (l.props && l.props.clicks) || [];
    const loop = (this.data.loop || 10) * 1000;
    const a = c.animate([{ opacity: 1 }, { opacity: 1 }], { duration: loop, iterations: Infinity }); a.pause();
    this.anims.push(a); this.clickAnim = { a, c, clicks, last: -1 };
  }
  tick = () => {
    if (!this.playing) return;
    const k = this.clickAnim; if (k) {
      const t = ((k.a.currentTime || 0) % ((this.data.loop || 10) * 1000)) / 1000;
      const hit = k.clicks.find((s) => t >= s && t < s + 0.1);
      if (hit !== undefined && hit !== k.last) { k.last = hit; k.c.classList.remove('is-click'); void k.c.offsetWidth; k.c.classList.add('is-click'); }
      if (hit === undefined && t > k.last + 0.2) k.last = -1;
    }
    this.ontick && this.ontick(this.now());
    requestAnimationFrame(this.tick);
  };
  now() { return ((this.anims[0]?.currentTime || 0) / 1000) % (this.data.loop || 10); }
  play() { if (reduce) return; this.playing = true; this.anims.forEach((a) => a.play()); requestAnimationFrame(this.tick); }
  pause() { this.playing = false; this.anims.forEach((a) => a.pause()); }
  seek(ms) { this.anims.forEach((a) => (a.currentTime = ms)); this.ontick && this.ontick(ms / 1000); }
}

const scenes = [];
async function boot() {
  const els = [...document.querySelectorAll('[data-stv]')];
  for (const el of els) {
    const url = el.dataset.stv;
    const saved = new URLSearchParams(location.search).has('edit') && localStorage.getItem('stv:' + url);
    const data = saved ? JSON.parse(saved) : await (await fetch(url)).json();
    const sc = new Scene(el, data); sc.url = url; scenes.push(sc);
  }
  if (new URLSearchParams(location.search).has('edit')) (await import('./editor.js')).start(scenes);
}
boot();
