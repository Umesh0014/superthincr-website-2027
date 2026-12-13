// Superthincr visual factory: HTML builders for device mockups and compositions.
// All sizes are CSS px at HALF the output slot size (render.mjs renders at deviceScaleFactor 2).
import fs from 'node:fs';
import path from 'node:path';
import sizeOf from 'image-size';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const abs = (p) => (path.isAbsolute(p) ? p : path.join(ROOT, p));
export const url = (p) => 'file://' + abs(p);
const _sz = new Map();
export function dims(p) {
  const k = abs(p);
  if (!_sz.has(k)) { const d = sizeOf(fs.readFileSync(k)); _sz.set(k, { w: d.width, h: d.height }); }
  return _sz.get(k);
}
const st = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false).map(([k, v]) => `${k}:${typeof v === 'number' && !/^(z-index|opacity|scale|flex)$/.test(k) && !k.startsWith('--') ? v + 'px' : v}`).join(';');
const attrs = (o = {}) => {
  const { cls = '', style = {}, motion = '', ...rest } = o;
  const s = st(style);
  return `class="${[cls, motion].filter(Boolean).join(' ')}"${s ? ` style="${s}"` : ''}`;
};

/** A stage = flat tint background + optional single light, grain, dot grid or giant faded word. */
export function stage(o, inner) {
  const { bg, dark, light = true, grain = true, dots = false, word, lx, ly, lw, lh, accent } = o;
  const vars = st({ '--bg': bg, '--lx': lx, '--ly': ly, '--lw': lw, '--lh': lh, '--accent': accent });
  return `<div class="stage${dark ? ' dark' : ''}" style="${vars}">${light ? '<div class="light"></div>' : ''}${dots ? '<div class="dots"></div>' : ''}${word ? `<div class="word">${word}</div>` : ''}${inner}${grain ? '<div class="grain"></div>' : ''}</div>`;
}

/** Positioned wrapper. pos = {x,y,w,h, z, rot, tilt:'perspective transform', origin}. motion = class list like 'm-bob'. vars = css vars for motion. */
export function place(pos, inner, opt = {}) {
  const { x, y, w, h, z, rot, transform, origin, opacity, filter } = pos;
  const tf = [transform, rot ? `rotate(${rot}deg)` : ''].filter(Boolean).join(' ');
  return `<div ${attrs({ cls: 'abs ' + (opt.cls || ''), motion: opt.motion, style: { left: x, top: y, width: w, height: h, 'z-index': z, transform: tf || undefined, 'transform-origin': origin, opacity, filter, ...(opt.vars || {}) } })}>${inner}</div>`;
}

/** Image element; scroll = px (CSS, negative) to animate a long screenshot inside its viewport. */
function shot(src, { scroll, d, dl, fit, zoom, x0 } = {}) {
  const m = scroll ? 'm-scroll' : '';
  const sv = scroll ? st({ '--dist': scroll + 'px', '--d': d, '--dl': dl }) : '';
  const zw = zoom ? `;width:${zoom * 100}%;max-width:none;margin-left:${-(x0 || 0) * zoom * 100}%` : '';
  return `<img src="${url(src)}" class="${m}" style="${sv}${fit ? ';width:100%;height:100%;object-fit:cover;object-position:top' : ''}${zw}">`;
}

/** Visible height in CSS px of a screenshot shown at width w. */
export const hAt = (src, w) => { const d = dims(src); return (w * d.h) / d.w; };

/** Crop: region {x,y,w,h} in SOURCE pixels of an image, shown at CSS width `width`. Returns a .crop div. */
export function crop(src, r, width, o = {}) {
  const d = dims(src);
  const k = width / r.w;
  const height = r.h * k;
  return `<div ${attrs({ cls: 'crop ' + (o.cls || ''), style: { width, height, 'border-radius': o.r, ...(o.style || {}) } })}><img src="${url(src)}" style="width:${d.w * k}px;left:${-r.x * k}px;top:${-r.y * k}px"></div>`;
}
/** Crop as a floating white card with shadow (zoomed callout / isolated widget). */
export function card(src, r, width, o = {}) {
  const radius = o.r ?? 14;
  return `<div ${attrs({ cls: 'card ' + (o.ring ? 'ring ' : '') + (o.cls || ''), style: { width, '--r': radius + 'px', ...(o.style || {}) } })}>${crop(src, r, width)}</div>`;
}

/** Frameless screen. h = viewport height (defaults to full image). scroll = auto-scroll distance (true = to bottom). */
export function screen(src, { w, h, r = 14, scroll, d, dl } = {}) {
  const full = hAt(src, w);
  const vh = h ?? full;
  const dist = scroll === true ? -(full - vh) : scroll;
  return `<div class="screen" style="width:${w}px;height:${vh}px;--r:${r}px">${shot(src, { scroll: dist, d, dl })}</div>`;
}

/** Browser window. h = total height incl. bar (defaults to image height + bar). */
export function browser(src, { w, h, url: u = 'app.eightfold.ai', bar = 30, r = 12, scroll, d, dl, zoom, x0 } = {}) {
  const full = hAt(src, w * (zoom || 1));
  const vh = (h ?? full + bar) - bar;
  const dist = scroll === true ? -(full - vh) : scroll;
  return `<div class="browser" style="width:${w}px;--bar:${bar}px;--r:${r}px"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">${u}</div><div style="width:39px"></div></div><div class="view" style="height:${vh}px">${shot(src, { scroll: dist, d, dl, zoom, x0 })}</div></div>`;
}

/** Laptop (MacBook-like). Screen shows the top of the screenshot; scroll true = auto-scroll to bottom. */
export function laptop(src, { w, scroll, d, dl, silver } = {}) {
  const lcdW = w * (1 - 0.15) - w * 0.029; // matches kit.css margins/padding
  const lcdH = lcdW * (10.35 / 16);
  const full = hAt(src, lcdW);
  const dist = scroll === true ? -(full - lcdH) : scroll;
  return `<div class="laptop${silver ? ' silver' : ''}" style="width:${w}px"><div class="lid"><div class="lcd">${shot(src, { scroll: dist, d, dl })}</div></div><div class="base"></div><div class="shadow"></div></div>`;
}

/** Phone (iPhone 15 Pro-like). status: show iOS status bar (pass false if the screenshot has its own).
 *  skipTop: source px to hide from the top of the screenshot (e.g. a baked-in status bar). scroll true = to bottom. */
export function phone(src, { w = 300, scroll, d, dl, status = true, skipTop = 0, variant = '', scrBg = '#fff', statusBg, statusInk, frameless = false, time = '9:41', extra = '' } = {}) {
  const pad = w * 0.039;
  const sw = frameless ? w : w - 2 * pad;
  const sh = frameless ? w * 852 / 393 : (w * 852 / 393) - 2 * pad;
  const topPx = status ? w * 0.135 : 0;
  const d0 = dims(src);
  const k = sw / d0.w;
  const full = d0.h * k - skipTop * k;
  const vh = sh - topPx;
  const dist = scroll === true ? -Math.max(0, full - vh) : scroll;
  const img = `<img src="${url(src)}" class="${dist ? 'm-scroll' : ''}" style="margin-top:${-skipTop * k}px;${dist ? st({ '--dist': dist + 'px', '--d': d, '--dl': dl }) : ''}">`;
  const sb = status ? `<div class="status" style="${st({ '--status-bg': statusBg, '--status-ink': statusInk })}"><span>${time}</span><span class="ic"><b></b><b></b><b></b></span></div>` : '';
  return `<div class="phone ${variant}${frameless ? ' frameless' : ''}" style="--pw:${w}px;--scr-bg:${scrBg}"><div class="body"><div class="scr">${frameless ? '' : '<div class="island"></div>'}${sb}<div class="content" style="--top:${topPx}px">${img}</div>${extra}${frameless ? '' : '<div class="home"></div>'}</div></div></div>`;
}

export function chip(text, o = {}) {
  return `<div ${attrs({ cls: 'chip ' + (o.glass ? 'glass ' : '') + (o.cls || ''), motion: o.motion, style: { left: o.x, top: o.y, 'z-index': o.z ?? 20, ...(o.style || {}), ...(o.vars || {}) } })}>${o.dot === false ? '' : `<span class="dot" style="${o.color ? 'background:' + o.color : ''}"></span>`}${text}</div>`;
}
export const label = (text, x, y, o = {}) => `<div class="label" style="left:${x}px;top:${y}px;${o.style || ''}">${text}</div>`;

// ---------- keyframe helpers for loopable sequences ----------
let _k = 0;
/** Generic keyframes. frames = {0:'opacity:0', 20:'opacity:1', ...}. Returns {name, css}. */
export function keyframes(frames, name = 'k' + ++_k) {
  const body = Object.entries(frames).sort((a, b) => +a[0] - +b[0]).map(([p, v]) => `${p}%{${v}}`).join('');
  return { name, css: `@keyframes ${name}{${body}}` };
}
/** Element visible between in% and out% of the loop (fades/scales in & out over `ease` %). */
export function window_(inP, outP, { from = 'opacity:0;translate:0 12px;scale:.96', to = 'opacity:1;translate:0 0;scale:1', ease = 4 } = {}) {
  const f = {};
  if (inP > 0) { f[0] = from; f[Math.max(0, inP - 0.01)] = from; }
  f[Math.min(100, inP + ease)] = to;
  f[Math.max(inP + ease, outP - ease)] = to;
  if (outP < 100) { f[outP] = from; f[100] = from; } else f[100] = to;
  if (inP <= 0) f[0] = to;
  return keyframes(f);
}
/** Cursor path: points [[pct, x, y, click?]]; returns {html, css} for a cursor + click ripples. Loop must return to the start point. */
export function cursorPath(points, loop) {
  const k = keyframes(Object.fromEntries(points.map(([p, x, y]) => [p, `left:${x}px;top:${y}px`])));
  let html = `<div class="cursor" style="animation:${k.name} ${loop}s cubic-bezier(.45,.05,.3,1) infinite"></div>`;
  let css = k.css;
  points.filter((p) => p[3]).forEach(([p, x, y]) => {
    const r = keyframes({ 0: 'opacity:0;scale:.3', [Math.max(0, p - 0.1)]: 'opacity:0;scale:.3', [p + 0.5]: 'opacity:.9;scale:.4', [Math.min(99.9, p + 6)]: 'opacity:0;scale:1.6', 100: 'opacity:0;scale:1.6' });
    css += r.css;
    html += `<div class="click" style="left:${x + 4}px;top:${y + 3}px;animation:${r.name} ${loop}s linear infinite"></div>`;
  });
  return { html, css };
}
/** Apply a keyframes object as an animation style string for `loop` seconds. */
export const anim = (k, loop, easing = 'cubic-bezier(.2,.7,.2,1)') => `animation:${k.name} ${loop}s ${easing} infinite`;
