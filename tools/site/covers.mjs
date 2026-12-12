// Makes the case cards' cover images (dist/assets/covers/<slug>.webp) from each case page's hero.
// Run after build-site.mjs, with public/ served at http://localhost:8090: node tools/site/covers.mjs
// Re-run (and build again) whenever a case hero changes.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { CASES } from '../../site.config.mjs';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const outDir = path.join(root, 'dist/assets/covers');
fs.mkdirSync(outDir, { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 968 } });
for (const c of CASES.filter((c) => (!process.argv[2] || c.slug === process.argv[2]) && c.slug !== 'eightfold-career-hub')) {
  await p.goto(`http://localhost:8090/case/${c.slug}/`, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await p.addStyleTag({ content: '.st-nav{display:none!important}' });
  await p.waitForTimeout(3500);
  // Largest visual (img/video/canvas) in the hero, screenshotted on its own and centred on a dark card.
  const only = 'img,video,canvas,svg'; // Career Hub cover is composed from assets/career-hub/motion-poster.webp instead
  const box = await p.evaluate((only) => {
    const secs = [...document.querySelectorAll('body section')].slice(0, 2);
    let best = null;
    for (const el of secs.flatMap((s) => [...s.querySelectorAll(only)])) {
      if (best && el.closest('section') !== secs[0] && best.inHero) continue;
      const r = el.getBoundingClientRect(); const a = r.width * r.height;
      if (r.width > 300 && r.width < innerWidth * 0.9 && r.height > 150 && getComputedStyle(el).visibility !== 'hidden' && (!best || a > best.a)) best = { a, x: r.x, y: r.y + scrollY, w: r.width, h: r.height, inHero: el.closest('section') === secs[0] };
    }
    return best;
  }, only);
  const png = `/tmp/cover-${c.slug}.png`;
  await p.screenshot({ path: png, fullPage: true, clip: { x: box.x, y: box.y, width: box.w, height: box.h } });
  execFileSync('python3', ['-c', `
from PIL import Image, ImageDraw, ImageFilter
W,H=1200,750
bg=Image.new('RGB',(W,H),(14,14,20))
glow=Image.new('RGB',(W,H),(0,0,0)); d=ImageDraw.Draw(glow); d.ellipse((W*0.35,-H*0.6,W*1.3,H*0.7),fill=(59,59,245)); glow=glow.filter(ImageFilter.GaussianBlur(160))
bg=Image.blend(bg,glow,0.55)
im=Image.open('${png}').convert('RGB'); s=min((W-120)/im.width,(H-100)/im.height); im=im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS)
m=Image.new('L',im.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,im.width-1,im.height-1),radius=18,fill=255)
bg.paste(im,((W-im.width)//2,(H-im.height)//2),m)
bg.save('${outDir}/${c.slug}.webp','WEBP',quality=88)`]);
  console.log('cover', c.slug);
}
await b.close();
