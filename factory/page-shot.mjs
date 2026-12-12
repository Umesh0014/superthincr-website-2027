// Builds one case page (with its factory slot overlay) into a private temp site and screenshots it.
// Usage: node factory/page-shot.mjs <slug> [--mobile] [--at=seconds]
// Writes /tmp/factory-preview/page-<slug>[-m]-NN.jpg (viewport-height slices of the full page) and prints image/video slot boxes.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || '/opt/node-tools/node_modules/playwright');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const slug = process.argv[2];
const mobile = process.argv.includes('--mobile');
const tmp = `/tmp/pageshot-${slug}`;
fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
execFileSync('node', [path.join(root, 'cs-works-pages.mjs'), '--only', slug], { stdio: 'ignore' });
execFileSync('node', [path.join(root, 'build-site.mjs')], { cwd: tmp, stdio: 'ignore' });
const pub = path.join(tmp, 'public');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2', '.avif': 'image/avif' };
const srv = http.createServer((q, r) => {
  let f = path.join(pub, decodeURIComponent(q.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const port = srv.address().port;
const b = await chromium.launch();
const vw = mobile ? 390 : 1440, vh = mobile ? 844 : 900;
const p = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1 });
await p.goto(`http://localhost:${port}/case/${slug}/`, { waitUntil: 'networkidle', timeout: 120000 }).catch(() => {});
// scroll through so lazy images and reveal animations fire
const H = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < H; y += vh / 2) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1500);
const slots = await p.evaluate(() => [...document.querySelectorAll('main img, main video, body section img, body section video')].map((e) => {
  const r = e.getBoundingClientRect(); return { tag: e.tagName, src: (e.currentSrc || e.getAttribute('src') || '').split('/').slice(-2).join('/'), x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) };
}).filter((s) => s.w > 80 && /v2\//.test(s.src)));
fs.mkdirSync('/tmp/factory-preview', { recursive: true });
const total = await p.evaluate(() => document.documentElement.scrollHeight);
let i = 0;
for (let y = 0; y < total; y += vh) {
  await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(400);
  await p.screenshot({ path: `/tmp/factory-preview/page-${slug}${mobile ? '-m' : ''}-${String(i++).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 70 });
}
console.log(JSON.stringify(slots));
console.log(`${i} slices -> /tmp/factory-preview/page-${slug}${mobile ? '-m' : ''}-NN.jpg (page ${total}px)`);
await b.close(); srv.close();
