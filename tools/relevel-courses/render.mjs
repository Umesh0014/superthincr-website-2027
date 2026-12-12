// node render.mjs <dir> <outdir> ids...  -> renders exact branch of each dc.html at 3x
import fs from 'node:fs'; import path from 'node:path';
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const [dir, out, ...ids] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const SUBS = [['Raghu Krishnannda','Arjun Menon'],['Nitish Jha','Kabir Rao'],['Sandeep Kumar Singh','Rohan Verma'],['Nayanava De','Ishaan Bose'],['Sri Balaji','Aarav Mehta'],['sribalaji@relevel.com','aarav.mehta@email.com'],['8838033306','98765 43210'],['Umesh Dinde','Aarav Mehta'],['umesh.dinde@relevel.com ','aarav.mehta@email.com']];
function extract(html) {
  const helm = (html.match(/<helmet>([\s\S]*?)<\/helmet>/) || [, ''])[1];
  let body;
  const i = html.indexOf('<sc-if value="{{ exact }}"');
  if (i >= 0) {
    const s = html.indexOf('>', i) + 1; let depth = 1, p = s;
    const re = /<sc-if\b|<\/sc-if>/g; re.lastIndex = s; let m;
    while ((m = re.exec(html))) { depth += m[0] === '</sc-if>' ? -1 : 1; if (!depth) { body = html.slice(s, m.index); break; } }
  } else body = (html.match(/<x-dc>([\s\S]*?)<\/x-dc>/) || [, ''])[1].replace(/<helmet>[\s\S]*?<\/helmet>/, '');
  body = body.replace(/<sc-if[^>]*>|<\/sc-if>/g, '');
  return `<!doctype html><html><head><meta charset="utf-8">${helm}<style>body{margin:0;background:transparent}</style></head><body>${body}</body></html>`;
}
const b = await chromium.launch(); const pg = await b.newPage({ deviceScaleFactor: 3 });
for (const id of ids) {
  const f = path.join(dir, `${id}.dc.html`); const tmp = path.join(dir, `_r_${id}.html`);
  fs.writeFileSync(tmp, extract(fs.readFileSync(f, 'utf8')));
  await pg.goto('file://' + tmp); await pg.waitForTimeout(400);
  await pg.evaluate((subs) => { for (const [from, to] of subs) for (const el of document.querySelectorAll(`svg[aria-label="${from}"]`)) {
    const r = el.getBoundingClientRect(); const pr = el.parentElement.getBoundingClientRect(); const fill = (el.querySelector('[fill]') || el).getAttribute('fill') || '#1a1a1a';
    const sp = document.createElement('div'); sp.textContent = to;
    Object.assign(sp.style, { position: 'absolute', left: el.style.left, top: el.style.top, height: r.height + 'px', lineHeight: r.height + 'px', fontSize: (r.height * (r.height > 24 ? .82 : .74)) + 'px', fontFamily: 'Proxima Nova, Figtree, Arial, sans-serif', fontWeight: r.height > 24 ? 700 : 400, color: fill, whiteSpace: 'nowrap' });
    if (el.style.left === '' ) { sp.style.left = (r.left - pr.left) + 'px'; sp.style.top = (r.top - pr.top) + 'px'; }
    el.replaceWith(sp); } }, SUBS);
  const el = await pg.$('body > div'); const bb = await el.boundingBox();
  await pg.setViewportSize({ width: Math.ceil(bb.width), height: Math.min(Math.ceil(bb.height), 4000) });
  await el.screenshot({ path: path.join(out, `${id}.png`), omitBackground: true });
  console.log(id, bb.width, bb.height);
}
await b.close();
