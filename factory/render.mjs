// Superthincr visual factory renderer.
// Usage: node factory/render.mjs factory/cases/<slug>.mjs [--only name1,name2] [--preview] [--still]
// A case module exports { slug, comps: [{ name, w, h, html, css?, loop?, fps?, still? }] }
//  - w,h  : OUTPUT pixel size of the slot (layout is done in CSS px at w/2 x h/2, rendered @2x)
//  - loop : seconds of a seamless loop (all CSS animations must be periodic in it). 0/undefined = static image.
// Outputs to dist/assets/v2/<slug>/: <name>.webp (static or poster @2x), and for motion <name>.mp4 + <name>.webm (max 1920 wide).
// --preview also writes small JPEGs to /tmp/factory-preview/ (motion: a 4-frame strip) for quick visual review.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || '/opt/node-tools/node_modules/playwright');
import { ROOT } from './lib.mjs';

const args = process.argv.slice(2);
const caseFile = path.resolve(args[0]);
const only = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const oi = args.indexOf('--only'); if (oi >= 0 && args[oi + 1]) only.push(...args[oi + 1].split(','));
const preview = args.includes('--preview');
const forceStill = args.includes('--still');
const mod = await import('file://' + caseFile + '?t=' + Date.now());
const { slug } = mod;
const comps = (typeof mod.comps === 'function' ? await mod.comps() : mod.comps).filter((c) => !only.length || only.includes(c.name));
const outDir = path.join(ROOT, 'dist/assets/v2', slug);
fs.mkdirSync(outDir, { recursive: true });
const prevDir = '/tmp/factory-preview'; fs.mkdirSync(prevDir, { recursive: true });
const kit = fs.readFileSync(path.join(ROOT, 'factory/kit.css'), 'utf8');

const doc = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>${kit}</style><style>:root{--W:${c.w / 2}px;--H:${c.h / 2}px}${c.css || ''}</style></head><body>${c.html}</body></html>`;

async function seek(page, t) {
  await page.evaluate((ms) => {
    for (const a of document.getAnimations()) { a.pause(); a.currentTime = ms; }
    if (window.gsap) window.gsap.globalTimeline.pause().time(ms / 1000);
    if (window.__seek) window.__seek(ms / 1000);
  }, t * 1000);
}
const ffmpeg = (a) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a], { stdio: 'inherit' });

const browser = await chromium.launch({ args: ['--font-render-hinting=none', '--disable-gpu-vsync'] });
for (const c of comps) {
  const t0 = Date.now();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fx-'));
  const htmlPath = path.join(tmp, 'c.html');
  fs.writeFileSync(htmlPath, doc(c));
  if (c.debugHtml) fs.copyFileSync(htmlPath, path.join(prevDir, `${slug}-${c.name}.html`));
  const W = c.w / 2, H = c.h / 2;
  const motion = c.loop && !c.still && !forceStill;
  // stills @2x; motion at a scale so the video is <= 1920 wide (and even sized)
  const vScale = Math.min(2, (c.maxVideoW || 1920) / W);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await page.goto('file://' + htmlPath, { waitUntil: 'load' });
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await seek(page, c.posterAt || 0);
  await page.waitForTimeout(120);
  const poster = path.join(tmp, 'poster.png');
  await page.screenshot({ path: poster });
  ffmpeg(['-i', poster, '-c:v', 'libwebp', '-quality', String(c.q || 86), '-compression_level', '5', path.join(outDir, c.name + '.webp')]);
  let note = 'still';
  if (motion) {
    await page.close();
    const vp = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: vScale });
    await vp.goto('file://' + htmlPath, { waitUntil: 'load' });
    await vp.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    const fps = c.fps || 24, n = Math.round(c.loop * fps);
    const fdir = path.join(tmp, 'f'); fs.mkdirSync(fdir);
    for (let i = 0; i < n; i++) {
      await seek(vp, i / fps);
      await vp.screenshot({ path: path.join(fdir, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 94 });
    }
    await vp.close();
    const vf = 'scale=trunc(iw/2)*2:trunc(ih/2)*2';
    const mp4 = path.join(outDir, c.name + '.mp4'), webm = path.join(outDir, c.name + '.webm');
    ffmpeg(['-framerate', String(fps), '-i', path.join(fdir, '%05d.jpg'), '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(c.crf || 22), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4]);
    ffmpeg(['-framerate', String(fps), '-i', path.join(fdir, '%05d.jpg'), '-vf', vf, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', String((c.crf || 22) + 12), '-row-mt', '1', '-deadline', 'good', '-cpu-used', '3', '-pix_fmt', 'yuv420p', '-an', webm]);
    const kb = (f) => Math.round(fs.statSync(f).size / 1024);
    note = `motion ${c.loop}s@${fps} mp4 ${kb(mp4)}KB webm ${kb(webm)}KB`;
    if (preview) {
      const picks = [0, 0.25, 0.5, 0.75].map((p) => path.join(fdir, String(Math.floor(p * n)).padStart(5, '0') + '.jpg'));
      ffmpeg([...picks.flatMap((p) => ['-i', p]), '-filter_complex', `${picks.map((_, i) => `[${i}:v]scale=600:-2[v${i}]`).join(';')};${picks.map((_, i) => `[v${i}]`).join('')}hstack=inputs=4`, '-q:v', '4', path.join(prevDir, `${slug}-${c.name}-strip.jpg`)]);
    }
  } else await page.close();
  if (preview) ffmpeg(['-i', poster, '-vf', 'scale=1400:-2', '-q:v', '3', path.join(prevDir, `${slug}-${c.name}.jpg`)]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`${slug}/${c.name} ${c.w}x${c.h} ${note} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}
await browser.close();
