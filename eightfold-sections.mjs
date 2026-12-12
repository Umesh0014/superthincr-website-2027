// Eightfold T3S case study additions: product walkthrough with real screens,
// and an "Out in the world" proof section built from public Eightfold announcements.
// Injected idempotently by brand-rewrite.mjs into /works/hrworkcycles.

const heights = { 'eightfold-t3s-intake-pending-approval': 1940 };
const img = (file, alt) =>
  `<img src="/assets/${file}.webp" alt="${alt}" width="2880" height="${heights[file] || 1800}" loading="lazy" decoding="async">`;

const steps = [
  {
    n: '01',
    title: 'Start from what exists',
    text: 'Recruiters rebuilt every position from scratch. I gave them three faster starts.',
    shots: [['eightfold-t3s-start-options', 'Three ways to start a position: from a role, duplicate, or manual']],
  },
  {
    n: '02',
    title: 'Reuse a past position',
    text: 'Search a role, see its live positions, duplicate in one click. Then pick exactly what carries over.',
    shots: [
      ['eightfold-t3s-duplicate-from-role', 'Duplicate from role: search results with open and filled positions'],
      ['eightfold-t3s-duplicate-modal', 'Duplicate modal with checkboxes for the data to copy'],
    ],
  },
  {
    n: '03',
    title: 'Templates per region',
    text: 'India and USA hire differently. Regional templates prefill the right fields before anyone types.',
    shots: [['eightfold-t3s-template-selection', 'Template selection with a live preview of the India template']],
  },
  {
    n: '04',
    title: 'One guided wizard',
    text: 'Seven steps, optional ones marked. Hiring benchmarks sit beside the form. Approval status sits beside the title.',
    shots: [
      ['eightfold-t3s-position-wizard', 'Seven-step position wizard with time-to-hire and past-hire insights'],
      ['eightfold-t3s-intake-pending-approval', 'Intake form showing a pending approval status'],
    ],
  },
  {
    n: '05',
    title: 'Offers admins can configure',
    text: 'Offer letters are built from variables, not hand-edited documents. Calculated fields like CTC are testable before saving.',
    shots: [
      ['eightfold-t3s-offer-letter-variables', 'Offer letter template editor with a variables panel'],
      ['eightfold-t3s-calculated-variable', 'Calculated variable modal with a live CTC formula test'],
    ],
  },
];

const press = [
  {
    date: 'May 15, 2024',
    source: 'Eightfold AI · Press release',
    title: 'Eightfold AI Talent Tracking brings an AI-native ATS to every organization',
    href: 'https://eightfold.ai/company/press/press-releases/eightfold-ai-talent-tracking-brings-an-ai-native-ats-to-every-organization/',
  },
  {
    date: 'Jan 14, 2025',
    source: 'PR Newswire · Customer go-live',
    title: 'Foley Equipment goes live with Eightfold AI Talent Tracking',
    href: 'https://prnewswire.com/news-releases/foley-equipment-goes-live-with-eightfold-ai-talent-tracking-302349993.html',
  },
];

export const eightfoldWalkthroughStyles = `
<style data-superthincr-eightfold-walkthrough>
.st-ef { padding: 8rem 0; background: #fff; color: #0a0a0a; }
.st-ef-container { width: 100%; max-width: 90rem; margin: 0 auto; padding: 0 2.5rem; box-sizing: border-box; }
.st-ef-eyebrow { font-size: 1rem; letter-spacing: .08em; text-transform: uppercase; color: #6b6b6b; margin: 0 0 1.5rem; }
.st-ef-heading { font-size: clamp(2.6rem, 4.4vw, 5.2rem); line-height: 1.05; letter-spacing: -.03em; font-weight: 500; margin: 0 0 1.5rem; max-width: 18ch; }
.st-ef-heading em { font-style: italic; font-weight: 400; }
.st-ef-lede { font-size: 1.25rem; line-height: 1.55; color: #3d3d3d; max-width: 40rem; margin: 0 0 5rem; }
.st-ef-step { display: grid; grid-template-columns: minmax(0, 22rem) minmax(0, 1fr); gap: 3rem; padding: 3.5rem 0; border-top: 1px solid #e8e6e1; }
.st-ef-step-copy { position: sticky; top: 7rem; align-self: start; }
.st-ef-num { font-size: 1rem; color: #8a8680; font-variant-numeric: tabular-nums; margin-bottom: .75rem; display: block; }
.st-ef-step h3 { font-size: 1.75rem; line-height: 1.2; font-weight: 500; letter-spacing: -.02em; margin: 0 0 1rem; }
.st-ef-step p { font-size: 1.125rem; line-height: 1.55; color: #3d3d3d; margin: 0; }
.st-ef-shots { display: grid; gap: 1.5rem; }
.st-ef-shot { margin: 0; background: #f1f4f8; border-radius: 1.5rem; padding: clamp(.75rem, 2vw, 2rem); }
.st-ef-shot img { display: block; width: 100%; height: auto; border-radius: .75rem; box-shadow: 0 1px 2px rgba(16,24,40,.06), 0 12px 32px -8px rgba(16,24,40,.18); }
.st-ef-shot figcaption { font-size: .95rem; color: #6b6b6b; margin-top: 1rem; }
.st-ef-proof { background: #0a0a0a; color: #fff; }
.st-ef-proof .st-ef-eyebrow { color: #9a9a9a; }
.st-ef-proof .st-ef-lede { color: #c8c8c8; }
.st-ef-press { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem; }
.st-ef-card { display: flex; flex-direction: column; justify-content: space-between; gap: 2.5rem; min-height: 15rem; padding: 2rem; border-radius: 1.5rem; background: #161616; border: 1px solid #262626; color: #fff; text-decoration: none; transition: background .2s, border-color .2s; }
.st-ef-card:hover { background: #1d1d1d; border-color: #3a3a3a; }
.st-ef-card-meta { display: flex; justify-content: space-between; gap: 1rem; font-size: .95rem; color: #9a9a9a; }
.st-ef-card-title { font-size: 1.6rem; line-height: 1.25; letter-spacing: -.01em; font-weight: 500; }
.st-ef-card-link { font-size: .95rem; color: #7fd4c1; }
.st-ef-quote { margin: 0; padding: 2.5rem; border-radius: 1.5rem; background: #f1f8ff; color: #0a0a0a; }
.st-ef-quote p { font-size: clamp(1.5rem, 2.4vw, 2.2rem); line-height: 1.3; letter-spacing: -.02em; margin: 0 0 1.5rem; }
.st-ef-quote footer { font-size: 1rem; color: #3d3d3d; }
.st-ef-note { font-size: .9rem; color: #8a8a8a; margin: 2rem 0 0; }
@media (max-width: 991px) {
  .st-ef { padding: 5rem 0; }
  .st-ef-step { grid-template-columns: 1fr; gap: 1.5rem; }
  .st-ef-step-copy { position: static; }
  .st-ef-press { grid-template-columns: 1fr; }
}
@media (max-width: 767px) {
  .st-ef-container { padding: 0 1.25rem; }
  .st-ef-lede { margin-bottom: 3rem; }
  .st-ef-card, .st-ef-quote { padding: 1.5rem; }
}
</style>`;

export const eightfoldWalkthroughSection = `<section class="st-ef" data-superthincr-eightfold-walkthrough aria-labelledby="st-ef-walkthrough-title"><div class="st-ef-container"><p class="st-ef-eyebrow">Product walkthrough</p><h2 class="st-ef-heading" id="st-ef-walkthrough-title">Hiring, <em>screen by screen</em></h2><p class="st-ef-lede">Real screens from the shipped T3S flows. From an empty position to a configurable offer.</p>${steps
  .map(
    (s) =>
      `<div class="st-ef-step"><div class="st-ef-step-copy"><span class="st-ef-num">${s.n}</span><h3>${s.title}</h3><p>${s.text}</p></div><div class="st-ef-shots">${s.shots
        .map(([file, alt]) => `<figure class="st-ef-shot">${img(file, alt)}<figcaption>${alt}</figcaption></figure>`)
        .join('')}</div></div>`,
  )
  .join('')}</div></section>`;

export const eightfoldProofSection = `<section class="st-ef st-ef-proof" data-superthincr-eightfold-proof aria-labelledby="st-ef-proof-title"><div class="st-ef-container"><p class="st-ef-eyebrow">Out in the world</p><h2 class="st-ef-heading" id="st-ef-proof-title">What we designed <em>is live now</em></h2><p class="st-ef-lede">T3S launched publicly as Eightfold AI Talent Tracking. Enterprise customers now hire on it.</p><div class="st-ef-press">${press
  .map(
    (p) =>
      `<a class="st-ef-card" href="${p.href}" target="_blank" rel="noopener"><div class="st-ef-card-meta"><span>${p.source}</span><span>${p.date}</span></div><div class="st-ef-card-title">${p.title}</div><span class="st-ef-card-link">Read the announcement ↗</span></a>`,
  )
  .join('')}</div><blockquote class="st-ef-quote"><p>“We’re not wasting time jumping between different platforms—everything’s right there in one place.”</p><footer>Michelle Fichtl, Director, Learning &amp; Organizational Development, Foley Equipment</footer></blockquote><p class="st-ef-note">Public announcements by Eightfold AI. Quoted from the Foley Equipment go-live release.</p></div></section>`;

export function applyEightfoldT3sSections(html) {
  let out = html
    .replace(/\n*<style data-superthincr-eightfold-walkthrough>[\s\S]*?<\/style>/g, '')
    .replace(/<section class="st-ef"[^>]*data-superthincr-eightfold-walkthrough[\s\S]*?<\/section>/g, '')
    .replace(/<section class="st-ef st-ef-proof"[^>]*data-superthincr-eightfold-proof[\s\S]*?<\/section>/g, '');
  out = out.replace('</head>', `${eightfoldWalkthroughStyles}</head>`);
  out = out.replace('<section class="cs-results-section cs-section">', `${eightfoldWalkthroughSection}<section class="cs-results-section cs-section">`);
  out = out.replace(
    /(<section class="cs-results-section cs-section">[\s\S]*?<\/section>)/,
    `$1${eightfoldProofSection}`,
  );
  return out;
}
