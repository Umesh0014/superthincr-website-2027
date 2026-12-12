import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const fps = 24, T = 8, only = process.argv[2];
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1962, height: 824 } });
await pg.goto('file:///tmp/rl/motion.html', { waitUntil: 'networkidle' }); await pg.waitForTimeout(300);
const ts = only ? only.split(',').map(Number) : [...Array(fps * T).keys()].map((i) => i / fps);
let k = 0; for (const t of ts) { await pg.evaluate((t) => setT(t), t); await pg.screenshot({ path: `/tmp/rl/frames/${only ? 't' + t : String(k).padStart(4, '0')}.png` }); k++; }
await b.close();
