// Builds Superthincr case pages 1:1 on a chosen Arounda reference page (dist/works/* or dist/case/*).
// Every text node in the main content is addressed by index; images keep their exact slot and size.
// Usage: node cs-works-pages.mjs            -> build all pages in cs-works-pages.json
//        node cs-works-pages.mjs --dump works/mojo-cx  -> list text nodes and images of a reference
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const read = (ref) => fs.readFileSync(path.join(root, 'dist', ref, 'index.html'), 'utf8');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, ' ');
const enc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function bounds(html) {
  const starts = ['<section class="cs-hero-section', '<section class="cs_section-hero'];
  const ends = ['<section class="cs-section is-dark', '<section class="cs-work-together', '<section class="section_services-page-contact'];
  const a = Math.min(...starts.map((s) => html.indexOf(s)).filter((i) => i >= 0));
  const b = Math.min(...ends.map((s) => html.indexOf(s, a)).filter((i) => i >= 0));
  return [a, b];
}
// Text nodes outside <script>/<style>, skipping whitespace, url-encoded blobs and code.
function textNodes(seg) {
  const skip = [];
  for (const m of seg.matchAll(/<(script|style)\b[\s\S]*?<\/\1>/g)) skip.push([m.index, m.index + m[0].length]);
  const out = [];
  for (const m of seg.matchAll(/>([^<>]+)</g)) {
    const start = m.index + 1, raw = m[1];
    if (skip.some(([x, y]) => start >= x && start < y)) continue;
    const t = decode(raw).trim();
    if (!t || /^[‍ \s]+$/.test(t) || /%3C/.test(raw) || t === 'No items found.') continue;
    out.push({ start, end: start + raw.length, raw, text: t });
  }
  return out;
}
const imgTags = (seg) => [...seg.matchAll(/<img\b[^>]*>/g)].map((m) => ({ start: m.index, end: m.index + m[0].length, tag: m[0] }));

if (process.argv[2] === '--dump') {
  const html = read(process.argv[3]); const [a, b] = bounds(html); const seg = html.slice(a, b);
  textNodes(seg).forEach((n, i) => console.log(`T${i}\t${n.text.slice(0, 140)}`));
  imgTags(seg).forEach((m, i) => console.log(`I${i}\t${(m.tag.match(/class="([^"]*)"/) || [, ''])[1]}\t${(m.tag.match(/src="([^"]*)"/) || [, ''])[1].split('/').pop().slice(0, 60)}`));
  process.exit(0);
}

function build(c) {
  let html = read(c.ref);
  const [a, b] = bounds(html);
  let seg = html.slice(a, b);
  // 1) text
  const nodes = textNodes(seg);
  const edits = [];
  for (const [k, v] of Object.entries(c.texts)) {
    const n = nodes[+k];
    if (!n) throw new Error(`${c.slug}: no text node ${k}`);
    if (c.expect && c.expect[k] && !n.text.startsWith(c.expect[k])) throw new Error(`${c.slug}: node ${k} is "${n.text.slice(0, 40)}"`);
    const lead = n.raw.match(/^\s*/)[0], trail = n.raw.match(/\s*$/)[0];
    edits.push({ start: n.start, end: n.end, rep: lead + enc(v) + trail });
  }
  // 2) images: ours where given, otherwise the reference image greyed out as a same-size placeholder
  imgTags(seg).forEach((m, i) => {
    const mine = c.images && c.images[i];
    const vid = c.videos && c.videos[i];
    let tag = m.tag;
    if (vid) {
      // Motion slot: keep the img's class so the layout stays identical, autoplay a silent loop.
      const cls = (m.tag.match(/class="([^"]*)"/) || [, ''])[1];
      const id = (m.tag.match(/\sid="([^"]*)"/) || [, ''])[1];
      // first motion slot (the hero) autoplays at once; the rest load and play only when scrolled into view (see stMotion script)
      const first = i === Math.min(...Object.keys(c.videos).map(Number));
      const play = first ? 'autoplay preload="auto"' : 'data-st-lazy preload="none"';
      tag = `<video${id ? ` id="${id}"` : ''} class="${cls}" ${play} muted loop playsinline poster="${vid.poster}" style="width:100%;height:100%;object-fit:cover;display:block">` +
        (vid.webm ? `<source src="${vid.webm}" type="video/webm">` : '') + `<source src="${vid.mp4}" type="video/mp4"></video>`;
    } else if (mine) {
      tag = tag.replace(/\s(srcset|sizes)="[^"]*"/g, '').replace(/src="[^"]*"/, `src="${mine}"`);
      // optional phone-only art direction for this slot
      const mob = c.mobileImages && c.mobileImages[i];
      if (mob) tag = `<picture><source media="(max-width: 767px)" srcset="${mob}">${tag}</picture>`;
    } else if (!/class="[^"]*(icon|logo|arrow|bg|gradient)/i.test(tag)) {
      tag = tag.replace(/<img\b/, '<img data-st-placeholder="true" style="filter:grayscale(1);opacity:.18"');
    }
    if (tag !== m.tag) edits.push({ start: m.start, end: m.end, rep: tag });
  });
  edits.sort((x, y) => y.start - x.start).forEach((e) => { seg = seg.slice(0, e.start) + e.rep + seg.slice(e.end); });
  // optional literal swaps inside the content (e.g. the reference's accent colours -> Superthincr colours)
  for (const [from, to] of c.replace || []) seg = seg.split(from).join(to);
  html = html.slice(0, a) + seg + html.slice(b);
  // motion slots: play only while on screen, honour reduced motion
  if (c.videos && Object.keys(c.videos).length && !html.includes('id="st-motion"')) {
    const js = `<script id="st-motion">(function(){var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;var vs=[].slice.call(document.querySelectorAll('video[data-st-lazy],video[autoplay]'));if(!('IntersectionObserver' in window)){vs.forEach(function(v){v.preload='auto';if(!rm)v.play().catch(function(){})});return}var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(v.preload==='none'){v.preload='auto';v.load()}if(!rm)v.play().catch(function(){})}else v.pause()})},{rootMargin:'200px 0px'});vs.forEach(function(v){if(rm)v.removeAttribute('autoplay');io.observe(v)})})();</script>`;
    html = html.replace('</body>', js + '</body>');
    // hero motion box: full 2:1 frame, rounded, no blend/mask (factory heroes are 1800x900)
    html = html.replace('</head>', '<style id="st-hero-box">.cs_hero-bottom video.cs-hero-image,.cs_hero-bottom .st-hero-v2{aspect-ratio:2/1!important;height:auto!important;min-height:0!important;border-radius:24px!important;mix-blend-mode:normal!important;-webkit-mask-image:none!important;mask-image:none!important;filter:none!important;object-fit:cover}</style></head>');
  }
  // optional extra blocks (e.g. proof cards), inserted before a marker string inside the page
  for (const ins of c.inserts || []) {
    const i = html.indexOf(ins.before);
    if (i < 0) throw new Error(`${c.slug}: insert marker not found: ${ins.before}`);
    html = html.slice(0, i) + ins.html + html.slice(i);
  }
  // 3) head
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${enc(c.title)} | Superthincr</title>`);
  html = html.replace(/(<meta content=")[^"]*(" name="description")/, `$1${enc(c.description)}$2`);
  html = html.replace(/(<meta content=")[^"]*(" property="og:description")/, `$1${enc(c.description)}$2`);
  html = html.replace(/(<meta content=")[^"]*(" property="og:title")/, `$1${enc(c.title)}$2`);
  html = html.replace(/(<meta content=")[^"]*(" (?:name|property)="twitter:title")/, `$1${enc(c.title)}$2`);
  html = html.replace(/(<meta content=")[^"]*(" (?:name|property)="twitter:description")/, `$1${enc(c.description)}$2`);
  html = html.replace(/("@type": "CreativeWork",\s*"name": )"[^"]*"/, `$1${JSON.stringify(c.title)}`);
  html = html.replace(/("@type": "CreativeWork",[\s\S]*?"description": )"[^"]*"/, `$1${JSON.stringify(c.description)}`);
  html = html.replace(/("position": 3,\s*"name": )"[^"]*"/g, `$1${JSON.stringify(c.crumb || c.title)}`);
  const refSlug = c.ref.split('/').pop();
  html = html.split(`/${c.ref}"`).join(`/case/${c.slug}"`).split(`data-wf-item-slug="${refSlug}"`).join(`data-wf-item-slug="${c.slug}"`);
  const dir = path.join(root, 'dist/case', c.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  return `dist/case/${c.slug} <- ${c.ref} (${Object.keys(c.texts).length}/${nodes.length} texts)`;
}

const file = path.join(root, 'cs-works-pages.json');
// Visual factory overlay: factory/cases/<slug>.slots.json ({images, videos, mobileImages, drop}) overrides the slots of a case.
function overlay(c) {
  const f = path.join(root, 'factory/cases', c.slug + '.slots.json');
  if (!fs.existsSync(f)) return c;
  const o = JSON.parse(fs.readFileSync(f, 'utf8'));
  const images = { ...(c.images || {}) }, videos = { ...(c.videos || {}) }, mobileImages = { ...(c.mobileImages || {}) };
  for (const [k, v] of Object.entries(o.images || {})) { images[k] = v; delete videos[k]; }
  for (const [k, v] of Object.entries(o.videos || {})) { videos[k] = v; }
  for (const [k, v] of Object.entries(o.mobileImages || {})) { if (v) mobileImages[k] = v; else delete mobileImages[k]; }
  for (const k of o.dropMobile || []) delete mobileImages[k];
  return { ...c, images, videos, mobileImages, inserts: [...(c.inserts || []), ...(o.inserts || [])] };
}
const onlyIdx = process.argv.indexOf('--only');
const only = onlyIdx > 0 ? process.argv[onlyIdx + 1].split(',') : null;
for (const c of JSON.parse(fs.readFileSync(file, 'utf8'))) if (!only || only.includes(c.slug)) console.log('built', build(overlay(c)));
