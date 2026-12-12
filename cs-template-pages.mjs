// Builds Superthincr case pages on the exact Arounda "gradwork" case structure.
// Template: dist/case/gradwork/index.html. Same sections, same classes, same figure count per section.
// Images we don't have yet keep the template image as a placeholder (data-st-placeholder="true").
// Idempotent: always regenerates from the template.
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const TEMPLATE = path.join(root, 'dist/case/gradwork/index.html');
const tpl = fs.readFileSync(TEMPLATE, 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const once = (html, re, fn, label) => {
  let n = 0;
  const out = html.replace(re, (...m) => { n++; return fn(...m); });
  if (n !== 1) throw new Error(`${label}: expected 1 match, got ${n}`);
  return out;
};

// Template figures in the rich-content block, in order (placeholders).
const main = tpl.slice(tpl.indexOf('<section class="cs_section-rich-content">'), tpl.indexOf('<div class="cs_fs-components">'));
const gwFigs = [...main.matchAll(/<img id="" alt="__wf_reserved_inherit" src="([^"]+)"/g)].map((m) => m[1]);
const SHAPE = [1, 2, 1, 2, 2, 1]; // figures per section in the template

const fig = (src, alt, i) => {
  const ph = !src;
  const s = src || gwFigs[i % gwFigs.length];
  return `<figure id="" class="w-richtext-figure-type-image w-richtext-align-center" data-rt-type="image" data-rt-align="center"><div id=""><img id="" alt="${esc(alt || '__wf_reserved_inherit')}" src="${s}" width="auto" height="auto" loading="lazy"${ph ? ` data-st-placeholder="${esc(alt || 'screen')}"` : ''}></div></figure>`;
};

function build(c) {
  let h = tpl;
  h = once(h, /<title>[\s\S]*?<\/title>/, () => `<title>${esc(c.title)} | Superthincr</title>`, 'title');
  h = h.replace(/(<meta (?:content="[^"]*" )?(?:name|property)="(?:description|og:description|twitter:description)"[^>]*?content=")[^"]*(")/g, `$1${esc(c.about)}$2`);
  h = h.replace(/(<meta content=")[^"]*(" (?:name|property)="(?:description|og:description|twitter:description)")/g, `$1${esc(c.about)}$2`);
  h = h.replace(/(<meta content=")[^"]*(" (?:property|name)="(?:og:title|twitter:title)")/g, `$1${esc(c.title)} | Superthincr$2`);

  // Hero
  h = once(h, /(<div class="breadcrumbs_link is-current is-third">)[^<]*(<\/div>)/, (m, a, b) => a + esc(c.crumb) + b, 'crumb');
  h = once(h, /(<section class="cs_section-hero">[\s\S]*?<h1 class="heading-style-h1">)[\s\S]*?(<\/h1>)/, (m, a, b) => a + esc(c.h1) + b, 'h1');
  h = once(h, /(<div role="list" class="cs_hero-tags-list w-dyn-items">)[\s\S]*?(<\/div><\/div><\/div><\/div><\/section>)/, (m, a, b) =>
    a + c.tags.map((t) => `<div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/works" class="cs_case-tag">${esc(t)}</a></div>`).join('') + b, 'hero tags');

  // Subhero cards: Client (text instead of logo), Industry, website, funding
  h = once(h, /<img src="[^"]*" loading="lazy" alt="Gradwork" class="cs_subhero-card-logo"\/>/, () =>
    `<div class="cs_subhero-card-value">${esc(c.client)}</div>`, 'client');
  h = once(h, /(<div class="cs_subhero-card-value is-hidden">)[^<]*(<\/div>)/, (m, a, b) => a + esc(c.industry) + b, 'industry hidden');
  h = once(h, /(<a href="\/industries\/hr-tech" class="cs_subhero-card-value">)[^<]*(<\/a>)/, (m, a, b) => a + esc(c.industry) + b, 'industry');
  h = once(h, /(<div class="cs_subhero-label">)website(<\/div>\s*<a href=")#(" class="cs_subhero-card-value is-link">)Visit Website(<\/a>)/, (m, a, b, d, e) =>
    `${a}${esc(c.card3.label)}${b}${c.card3.href}${d}${esc(c.card3.text)}${e}`, 'website card');
  h = once(h, /(<div class="cs_subhero-label">)funding(<\/div>\s*<div class="cs_subhero-card-value">)[^<]*(<\/div>)/, (m, a, b, d) =>
    `${a}${esc(c.card4.label)}${b}${esc(c.card4.text)}${d}`, 'funding card');
  h = once(h, /(<div role="list" class="cs_hero-tags-list cs_subhero w-dyn-items">)[\s\S]*?(<\/div><\/div><\/div><div class="cs_subhero-about-right">)/, (m, a, b) =>
    a + c.tags.map((t) => `<div role="listitem" class="cs_hero-tag w-dyn-item"><div class="cs_case-tag is-colored">${esc(t)}</div></div>`).join('') + b, 'about tags');
  h = once(h, /(<div class="cs_subhero-about-timeframe">)[^<]*(<\/div>)/, (m, a, b) => a + esc(c.timeframe) + b, 'timeframe');
  h = once(h, /(<p class="cs_about-details">)[\s\S]*?(<\/p>)/, (m, a, b) => a + esc(c.about) + b, 'about');
  if (c.gridImage) h = once(h, /(<div class="cs_subhero-image-grid w-richtext">[\s\S]*?<img id="" alt=")__wf_reserved_inherit(" src=")[^"]+(")/, (m, a, b, d) => a + esc(c.gridAlt) + b + c.gridImage + d, 'grid image');
  else h = once(h, /(<div class="cs_subhero-image-grid w-richtext">[\s\S]*?<img id="")/, (m, a) => `${a} data-st-placeholder="${esc(c.gridAlt)}"`, 'grid placeholder');

  // Before / after
  let ba = 0;
  h = h.replace(/(<p class="cs_ba-text">)[\s\S]*?(<\/p>)/g, (m, a, b) => a + esc([c.challenge, c.solution][ba++]) + b);
  if (ba !== 2) throw new Error('ba blocks');

  // Rich content: same 6 sections, same figure counts as the template
  if (c.sections.length !== SHAPE.length) throw new Error(`${c.slug}: needs ${SHAPE.length} sections`);
  let fi = 0;
  const rich = c.sections.map((s, i) => {
    if (s.figs.length !== SHAPE[i]) throw new Error(`${c.slug} section ${i}: needs ${SHAPE[i]} figures`);
    return `<h2 id="">${esc(s.h)}</h2><p id="">${esc(s.p)}</p>` + s.figs.map((f) => fig(f.src, f.alt, fi++)).join('');
  }).join('');
  h = once(h, /(<div fs-richtext-element="rich-text" class="cs_rich-text-1024 w-richtext">)[\s\S]*?(<\/div><\/div><\/div><\/section>)/, (m, a, b) => a + rich + b, 'rich');

  // Results: 4 items, same classes
  let ri = 0;
  h = h.replace(/(<div class="cs_fs-results-richtext w-richtext">)[\s\S]*?(<\/div><\/div>)/g, (m, a, b) => {
    const r = c.results[ri++];
    return `${a}<h3>${esc(r[0])}</h3><p>${esc(r[1])}</p><p>${esc(r[2])}</p>${b}`;
  });
  if (ri !== 4) throw new Error('results');

  h = h.replace('href="/case/gradwork" rel="canonical"', `href="/case/${c.slug}" rel="canonical"`);
  h = h.replace(/data-wf-item-slug="gradwork"/g, `data-wf-item-slug="${c.slug}"`);
  h = h.replace(/"\/case\/gradwork"/g, `"/case/${c.slug}"`);
  h = h.replace(/"name": "Gradwork"/g, `"name": ${JSON.stringify(c.crumb)}`);
  h = h.replace(/"name": "Web and Mobile App Design for a recruitment platform"/g, `"name": ${JSON.stringify(c.h1)}`);
  h = h.replace(/"description": "Gradwork is a recruitment platform[^"]*"/g, `"description": ${JSON.stringify(c.about)}`);
  const dir = path.join(root, 'dist/case', c.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), h);
  return path.relative(root, dir);
}

const pages = JSON.parse(fs.readFileSync(path.join(root, 'cs-template-pages.json'), 'utf8'));
for (const c of pages) console.log('built', build(c));
