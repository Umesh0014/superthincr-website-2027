// Builds the published Superthincr site into public/.
// - Case pages: taken from dist/case/<slug> (made by cs-works-pages.mjs), given Superthincr chrome
//   (nav, related cases, contact, footer), template vendor files self-hosted, branding-only sections removed.
// - Own pages: home, industries, HR tech landing, coming-soon industries, 404.
// - Copies only the files those pages use. Vercel runs this (see vercel.json).
// Usage: node build-site.mjs
import fs from 'node:fs';
import path from 'node:path';
import { EMAIL, INDUSTRIES, COMPANIES, CASES } from './site.config.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const DIST = path.join(root, 'dist');
// Vercel builds from the project's root directory (dist/), so write next to the working directory.
const OUT = path.join(process.cwd(), 'public');
const STATIC = path.join(root, 'site-static');
const YEAR = 2026;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const caseUrl = (c) => `/case/${c.slug}/`;
const indUrl = (i) => `/industries/${i.slug}/`;
const cover = (c) => `/assets/covers/${c.slug}.webp`;
const hrCount = CASES.length;

// ---------- shared chrome ----------
const chev = '<svg class="st-chev" viewBox="0 0 10 10" fill="none"><path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function nav(active = '') {
  const items = INDUSTRIES.map((i) => `<a href="${indUrl(i)}"${i.live ? ' class="is-live"' : ''}><b>${esc(i.name)}</b><small>${i.live ? `${hrCount} case studies` : 'Coming soon'}</small></a>`).join('');
  const mitems = INDUSTRIES.map((i) => `<a href="${indUrl(i)}">${esc(i.name)}<small>${i.live ? `${hrCount} cases` : 'Soon'}</small></a>`).join('');
  const cur = (k) => (active === k ? ' aria-current="page"' : '');
  return `<header class="st-nav"><div class="st-nav__in">
<a class="st-logo" href="/" aria-label="Superthincr home"><i></i>superthincr</a>
<nav class="st-nav__links" aria-label="Main">
<a class="st-nav__link" href="/"${cur('home')}>Home</a>
<div class="st-dd"><a class="st-nav__link" href="/industries/"${cur('industries')}>Industries ${chev}</a><div class="st-dd__menu">${items}</div></div>
<a class="st-nav__link" href="/industries/hr-tech/"${cur('hr-tech')}>HR tech work</a>
<a class="st-btn st-btn--light" href="mailto:${EMAIL}">Contact</a>
</nav>
<details class="st-mnav"><summary>Menu</summary><div class="st-mnav__panel">
<a href="/">Home</a><a href="/industries/hr-tech/">HR tech work<small>${hrCount} cases</small></a>
<p>Industries</p>${mitems}
<p>Contact</p><a href="mailto:${EMAIL}">${EMAIL}</a>
</div></details>
</div></header>`;
}
function footer() {
  const inds = INDUSTRIES.map((i) => `<li><a href="${indUrl(i)}">${esc(i.name)}</a>${i.live ? '' : '<small>Soon</small>'}</li>`).join('');
  const cases = CASES.map((c) => `<li><a href="${caseUrl(c)}">${esc(c.title)}</a><small>${c.company === 'eightfold' ? 'Eightfold' : 'Relevel'}</small></li>`).join('');
  return `<footer class="st-foot"><div class="st-wrap">
<div class="st-foot__top">
<div><a class="st-logo" href="/"><i></i>superthincr</a><p class="st-foot__tag">Product design for complex products. Case studies by industry.</p></div>
<div><h4>Industries</h4><ul>${inds}</ul></div>
<div><h4>HR tech cases</h4><ul>${cases}</ul></div>
<div><h4>Contact</h4><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li></ul></div>
</div>
<div class="st-foot__bottom"><span>© ${YEAR} Superthincr</span><span>Screens use placeholder data.</span></div>
</div></footer>`;
}
function card(c, { tags = true } = {}) {
  return `<a class="st-card" href="${caseUrl(c)}"><div class="st-card__img"><img src="${cover(c)}" alt="${esc(c.title)} case study" loading="lazy" width="1200" height="750"></div><div class="st-card__body"><p class="st-card__co">${esc(COMPANIES[c.company].name)}</p><h3 class="st-card__title">${esc(c.title)}</h3><p class="st-card__line">${esc(c.line)}</p>${tags ? `<div class="st-tags">${c.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}</div></a>`;
}
function related(slug) {
  const i = CASES.findIndex((c) => c.slug === slug);
  const picks = [1, 2, 3].map((k) => CASES[(i + k) % CASES.length]);
  return `<section class="st-related"><div class="st-wrap"><div class="st-related__head"><div><p class="st-eyebrow"><b>{/}</b> HR tech</p><h2 class="st-h2">More <span class="st-serif">case</span> studies</h2></div><a class="st-btn st-btn--ghost" href="/industries/hr-tech/">All HR tech work <span class="st-arrow">→</span></a></div><div class="st-grid st-grid--3">${picks.map((c) => card(c, { tags: false })).join('')}</div></div></section>`;
}
function cta() {
  return `<section class="st-cta"><div class="st-wrap"><div class="st-cta__box"><div><h2 class="st-h2">Have a hard product <span class="st-serif">problem</span>?</h2><p>Tell me what you are building. I reply within two working days.</p></div><a class="st-btn st-btn--dark" href="mailto:${EMAIL}">${EMAIL} <span class="st-arrow">→</span></a></div></div></section>`;
}
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Libre+Baskerville:ital@1&display=swap" rel="stylesheet">';
const HEAD_EXTRA = `${FONTS}<link rel="stylesheet" href="/st-site.css"><link rel="icon" href="/favicon.svg" type="image/svg+xml">`;

// ---------- case pages ----------
// Balanced removal/replacement of an element that starts at index `start` with tag `tag`.
function elementEnd(html, start, tag) {
  const re = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
  re.lastIndex = start;
  let depth = 0, m;
  while ((m = re.exec(html))) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return m.index + m[0].length;
  }
  throw new Error(`unbalanced <${tag}> at ${start}`);
}
function replaceElement(html, startMarker, tag, replacement, { all = false, required = true } = {}) {
  let i = html.indexOf(startMarker), n = 0;
  if (i < 0 && required) throw new Error(`marker not found: ${startMarker}`);
  while (i >= 0) {
    const e = elementEnd(html, i, tag);
    html = html.slice(0, i) + replacement + html.slice(e);
    n++;
    if (!all) break;
    i = html.indexOf(startMarker, i + replacement.length);
  }
  return html;
}
// Sections whose first heading is one of these are brand-identity material: drop them on product cases.
const BRANDING_HEADINGS = /^(moodboard|mood board|logo|logotype|brand guidelines?|brand identity|branding)$/i;
const sectionHeading = (sec) => {
  const m = sec.match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/);
  return m ? m[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;|‍/g, ' ').replace(/\s+/g, ' ').trim() : '';
};
function dropBrandingSections(html) {
  const removed = [];
  let i = 0;
  while ((i = html.indexOf('<section', i)) >= 0) {
    const e = elementEnd(html, i, 'section');
    const sec = html.slice(i, e);
    const open = sec.slice(0, sec.indexOf('>') + 1);
    const h = sectionHeading(sec);
    if (!/w-condition-invisible/.test(open) && BRANDING_HEADINGS.test(h)) { removed.push(h); html = html.slice(0, i) + html.slice(e); continue; }
    i = i + 8;
  }
  // Rich-text cases (Career Hub): drop "<h2>Moodboard</h2>" and everything up to the next h2.
  html = html.replace(/<h2[^>]*>\s*(Moodboard|Mood board|Logo|Brand guidelines?|Brand identity|Branding)\s*<\/h2>[\s\S]*?(?=<h2|<\/div><\/div><\/div><\/section>)/gi, (m, h) => { removed.push(h); return ''; });
  return { html, removed };
}
const VENDOR = fs.readdirSync(path.join(STATIC, 'vendor'));
function vendorize(html) {
  return html.replace(/https:\/\/cdn\.prod\.website-files\.com\/65647bbe0d57c8abad78e939\/(?:css|js)\/arounda-website\.([^"]+)/g, (m, rest) => {
    const name = `site.${rest}`;
    if (!VENDOR.includes(name)) throw new Error(`vendor file missing: ${name} (download it into site-static/vendor)`);
    return `/vendor/${name}`;
  });
}
// Coded visuals (live HTML/CSS + motion, see site-static/v/): these slots no longer use rendered video.
const CODED = {
  'eightfold-career-hub': [['hero.webp', '/v/scenes/career-hub-hero.json'], ['layered.webp', '/v/scenes/career-hub-home.json']],
  'eightfold-talent-tracking': [['@hero', '/v/scenes/t3s-hero.json'], ['i35-duplicate.webp', '/v/scenes/t3s-duplicate.json'], ['i39-approvals.webp', '/v/scenes/t3s-approvals.json']],
  'eightfold-ta-dashboards': [['@hero', '/v/scenes/ta-hero.json'], ['org-goals.webp', '/v/scenes/ta-goals.json'], ['drill-time-hifi.webp', '/v/scenes/ta-drill.json']],
  'eightfold-ai-recruiter': [['@hero', '/v/scenes/air-hero.json'], ['agent-list.webp', '/v/scenes/air-agents.json'], ['meet-nikhil.webp', '/v/scenes/air-nikhil.json']],
  'relevel-one-score': [['@hero', '/v/scenes/os-hero.json'], ['testday.webp', '/v/scenes/os-test.json'], ['results.webp', '/v/scenes/os-results.json']],
  'relevel-courses': [['@hero', '/v/scenes/rc-hero.json'], ['not-qualified.webp', '/v/scenes/rc-notq.json'], ['learn.webp', '/v/scenes/rc-learn.json']],
  'relevel-achievers': [['@hero', '/v/scenes/ra-hero.json'], ['leaderboard.webp', '/v/scenes/ra-leaderboard.json'], ['recently-hired.webp', '/v/scenes/ra-hired.json']],
  'relevel-design-system': [['@hero', '/v/scenes/rds-hero.json'], ['foundations.webp', '/v/scenes/rds-foundations.json'], ['buttons.webp', '/v/scenes/rds-buttons.json']],
};
function codedVisuals(html, slug) {
  const list = CODED[slug]; if (!list) return html;
  for (const [poster, scene] of list) {
    const re = poster === '@hero' ? /<video class="(?:st-hero-v2|cs_subhero-banner|cs-hero-image)"[^>]*>[\s\S]*?<\/video>|<img [^>]*class="cs-hero-image"\/?>/ : new RegExp(`<video\\b[^>]*poster="[^"]*/${poster.replace('.', '\\.')}"[^>]*>[\\s\\S]*?</video>`);
    html = html.replace(re, `<div class="st-coded" data-stv="${scene}" style="width:100%"></div>`);
  }
  html = html.replace('</head>', '<style>figure>div:has(>.st-coded){display:block!important;width:100%}</style></head>');
  return html.replace('</body>', '<script type="module" src="/v/stv.js"></script></body>');
}
function buildCase(c) {
  let html = fs.readFileSync(path.join(DIST, 'case', c.slug, 'index.html'), 'utf8');
  html = html.replace(/\s?data-wf-domain="[^"]*"/, '');
  html = html.replace(/<meta content="[^"]*" name="google-site-verification"\/>/, '');
  html = html.replace(/<link href="[^"]*" rel="shortcut icon"[^>]*>/, '').replace(/<link href="[^"]*" rel="apple-touch-icon"[^>]*>/, '');
  html = html.replace(/<link href="\/case\/[^"]*" rel="canonical"\/>/, `<link href="${caseUrl(c)}" rel="canonical"/>`);
  html = vendorize(html);
  html = html.replace('</head>', `${HEAD_EXTRA}</head>`);
  // chrome
  html = replaceElement(html, '<nav id="navbar"', 'nav', nav('hr-tech'));
  html = replaceElement(html, '<section class="cs-section is-dark"', 'section', related(c.slug));
  if (html.includes('<section class="cs-work-together-section')) html = replaceElement(html, '<section class="cs-work-together-section', 'section', cta());
  if (html.includes('<section class="section_services-page-contact')) html = replaceElement(html, '<section class="section_services-page-contact', 'section', cta());
  html = replaceElement(html, '<footer', 'footer', footer());
  // breadcrumbs: Home / HR tech / Case
  html = html.replace(/<a href="\/works" class="breadcrumbs_link([^"]*)">\s*(?:ALL PROJECTS|Works)\s*<\/a>/g, '<a href="/industries/hr-tech/" class="breadcrumbs_link">HR tech</a>');
  // branding sections (the design system case keeps its foundations: that is the work itself)
  let removed = [];
  if (c.slug !== 'relevel-design-system') ({ html, removed } = dropBrandingSections(html));
  // template cookie banner and leftover links
  html = html.replace(/https?:\/\/(www\.)?(clutch\.co|dribbble\.com|behance\.net|goodfirms\.co|webflow\.com)\/[^"]*arounda[^"]*/gi, '/');
  html = html.replace(/arounda\.agency/gi, 'superthincr.com').replace(/Arounda/g, 'Superthincr').replace(/arounda/g, 'superthincr');
  html = codedVisuals(html, c.slug);
  const out = path.join(OUT, 'case', c.slug, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  return removed;
}

// ---------- own pages ----------
function page({ title, desc, active, body }) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">${HEAD_EXTRA}</head><body class="st-root">${nav(active)}<main>${body}</main>${footer()}</body></html>`;
}
function industryCards(current) {
  return `<div class="st-ind">${INDUSTRIES.map((i) => `<a href="${indUrl(i)}" class="${i.live ? 'is-live' : ''}${i.slug === current ? ' is-current' : ''}"><div><h3>${esc(i.name)}</h3><p>${esc(i.blurb)}</p></div><div class="st-ind__foot">${i.live ? `<span class="st-pill st-pill--live">${hrCount} case studies</span>` : '<span class="st-pill">Coming soon</span>'}<span class="st-arrow">→</span></div></a>`).join('')}</div>`;
}
const pages = {};
pages['index.html'] = page({
  title: 'Superthincr: product design for complex products',
  desc: 'Product design case studies by industry. HR tech is live: Eightfold AI and Relevel by Unacademy.',
  active: 'home',
  body: `<section class="st-hero"><div class="st-wrap"><p class="st-eyebrow"><b>{/}</b> Superthincr</p><h1 class="st-h1">Product design for <span class="st-serif">complex</span> products</h1><p class="st-lead">Hiring platforms, AI agents, dashboards and design systems. Shipped work, shown with the real screens, sorted by industry.</p><div class="st-actions"><a class="st-btn st-btn--light" href="/industries/hr-tech/">See HR tech work <span class="st-arrow">→</span></a><a class="st-btn st-btn--ghost" href="/industries/">All industries</a></div></div></section>
<section class="st-sec"><div class="st-wrap"><div class="st-sec__head"><div><p class="st-eyebrow"><b>{/}</b> Industries</p><h2 class="st-h2">Where I've <span class="st-serif">worked</span></h2><p>Six industries. HR tech is published; the others are being written up.</p></div></div>${industryCards()}</div></section>
<section class="st-sec st-sec--soft"><div class="st-wrap"><div class="st-sec__head"><div><p class="st-eyebrow"><b>{/}</b> HR tech</p><h2 class="st-h2">Latest <span class="st-serif">case</span> studies</h2><p>Eightfold AI and Relevel by Unacademy: hiring, internal mobility and upskilling.</p></div><a class="st-btn st-btn--dark" href="/industries/hr-tech/">All ${hrCount} cases <span class="st-arrow">→</span></a></div><div class="st-grid">${CASES.map((c) => card(c)).join('')}</div></div></section>
${cta()}`,
});
pages['industries/index.html'] = page({
  title: 'Industries | Superthincr',
  desc: 'Product design work by industry: HR tech, AI, SaaS, crypto and Web3, ads and offers, mobility.',
  active: 'industries',
  body: `<section class="st-hero"><div class="st-wrap"><nav class="st-crumbs"><a href="/">Home</a><span>/</span><span>Industries</span></nav><h1 class="st-h1">Industries</h1><p class="st-lead">The industries I've designed products in. HR tech is live, the rest are coming soon.</p></div></section>
<section class="st-sec"><div class="st-wrap">${industryCards()}</div></section>${cta()}`,
});
{
  const groups = Object.entries(COMPANIES).map(([k, co]) => {
    const cs = CASES.filter((c) => c.company === k);
    return `<div class="st-company"><div><h2>${esc(co.name)}</h2><p>${esc(co.blurb)}</p><span class="st-company__n">${cs.length} case studies</span></div><div class="st-grid">${cs.map((c) => card(c)).join('')}</div></div>`;
  }).join('');
  pages['industries/hr-tech/index.html'] = page({
    title: 'HR tech case studies | Superthincr',
    desc: 'Eight HR tech case studies: Eightfold AI (ATS, TA dashboards, AI Recruiter, Career Hub) and Relevel by Unacademy (test-based hiring, courses, achievers, design system).',
    active: 'hr-tech',
    body: `<section class="st-hero"><div class="st-wrap"><nav class="st-crumbs"><a href="/">Home</a><span>/</span><a href="/industries/">Industries</a><span>/</span><span>HR tech</span></nav><p class="st-eyebrow"><b>{/}</b> Industry</p><h1 class="st-h1">HR <span class="st-serif">tech</span></h1><p class="st-lead">Products that help people get hired and grow: an AI-native ATS, recruiting dashboards, an AI recruiter, internal mobility, and a test-based hiring platform with courses.</p>
<div class="st-stats"><div><b>${hrCount}</b><span>Case studies</span></div><div><b>2</b><span>Companies: Eightfold AI and Relevel</span></div><div><b>~$1M</b><span>Relevel monthly revenue at its peak</span></div></div></div></section>
<section class="st-sec"><div class="st-wrap">${groups}</div></section>
<section class="st-sec st-sec--soft"><div class="st-wrap"><div class="st-sec__head"><div><p class="st-eyebrow"><b>{/}</b> Industries</p><h2 class="st-h2">Other <span class="st-serif">industries</span></h2></div></div>${industryCards('hr-tech')}</div></section>${cta()}`,
  });
}
for (const ind of INDUSTRIES.filter((i) => !i.live)) {
  const aiNote = ind.slug === 'ai'
    ? `<div class="st-note"><div><h3>Looking for AI work now?</h3><p>The AI Recruiter case, an agent that screens and schedules candidates, sits under HR tech.</p></div><a class="st-btn st-btn--dark" href="/case/eightfold-ai-recruiter/">Read AI Recruiter <span class="st-arrow">→</span></a></div>`
    : `<div class="st-note"><div><h3>Meanwhile, see the HR tech work</h3><p>${hrCount} case studies from Eightfold AI and Relevel by Unacademy.</p></div><a class="st-btn st-btn--dark" href="/industries/hr-tech/">See HR tech <span class="st-arrow">→</span></a></div>`;
  pages[`industries/${ind.slug}/index.html`] = page({
    title: `${ind.name} case studies, coming soon | Superthincr`,
    desc: `${ind.name} product design case studies by Superthincr are coming soon.`,
    active: 'industries',
    body: `<section class="st-hero"><div class="st-wrap"><nav class="st-crumbs"><a href="/">Home</a><span>/</span><a href="/industries/">Industries</a><span>/</span><span>${esc(ind.name)}</span></nav><p class="st-eyebrow"><b>{/}</b> Industry</p><h1 class="st-h1">${esc(ind.name)}</h1><p class="st-lead">${esc(ind.blurb)} These case studies are being written up.</p><div class="st-soon"><span class="st-soon__dot"></span><span>Coming soon</span></div></div></section>
<section class="st-sec"><div class="st-wrap">${aiNote}</div></section>
<section class="st-sec st-sec--soft"><div class="st-wrap"><div class="st-sec__head"><div><p class="st-eyebrow"><b>{/}</b> Industries</p><h2 class="st-h2">All <span class="st-serif">industries</span></h2></div></div>${industryCards(ind.slug)}</div></section>${cta()}`,
  });
}
pages['404.html'] = page({
  title: 'Page not found | Superthincr',
  desc: 'This page does not exist.',
  body: `<section class="st-hero"><div class="st-wrap"><p class="st-eyebrow"><b>{/}</b> 404</p><h1 class="st-h1">This page <span class="st-serif">doesn't</span> exist</h1><p class="st-lead">It may have moved. Start from the home page or the HR tech work.</p><div class="st-actions"><a class="st-btn st-btn--light" href="/">Home</a><a class="st-btn st-btn--ghost" href="/industries/hr-tech/">HR tech work</a></div></div></section>`,
});

// ---------- write ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const report = {};
for (const c of CASES) report[c.slug] = buildCase(c);
for (const [p, html] of Object.entries(pages)) {
  const f = path.join(OUT, p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}
fs.cpSync(STATIC, OUT, { recursive: true });

// Copy every local file the pages reference (from dist/).
const seen = new Set();
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(OUT).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?<![\w/:.])\/((?:assets|images|media|video|videos|fonts)\/[^"'\s)&<>?#,]+)/g)) {
    let rel;
    try { rel = decodeURIComponent(m[1]); } catch { rel = m[1]; }
    if (seen.has(rel)) continue;
    seen.add(rel);
    const src = path.join(DIST, rel);
    if (fs.existsSync(src) && fs.statSync(src).isFile()) {
      fs.mkdirSync(path.dirname(path.join(OUT, rel)), { recursive: true });
      fs.copyFileSync(src, path.join(OUT, rel));
    } else if (path.extname(rel) && !fs.existsSync(path.join(OUT, rel))) console.warn(`missing: /${rel} (in ${path.relative(OUT, f)})`);
  }
}
for (const [slug, r] of Object.entries(report)) if (r.length) console.log(`${slug}: removed branding sections: ${r.join(', ')}`);
console.log(`built ${Object.keys(pages).length + CASES.length} pages, ${seen.size} files into public/`);
