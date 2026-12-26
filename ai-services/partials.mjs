export const services = [
  { id: 'anyone-can-code', name: 'Anyone can code', line: 'Front-end code from anyone on your team', live: true },
  { id: 'lead-generation', name: 'Lead generation', line: 'Leads, and the first conversation', live: true },
  { id: 'video-ads', name: 'Video ads', line: 'Realistic AI video, at volume', live: false },
  { id: 'business-intelligence', name: 'Business intelligence', line: 'Reports that tell you what to do', live: false },
];

export const arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 4.5V13H4.5" /></svg>';
export const tick = '<i class="tick" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M3 6.2 5.2 8.4 9 4.4" /></svg></i>';
export const cta = (label, href = '#book') =>
  `<a class="btn btn-lime" href="${href}"><span class="btn-ico">${arrow}</span><span class="btn-txt">${label}</span></a>`;
export const eyebrow = (text) => `<p class="eyebrow">${text}</p>`;
export const head = (label, title, cls = '') => `<div class="head ${cls}">${eyebrow(label)}<h2 class="h2">${title}</h2></div>`;
export const checks = (items) => `<ul class="checks">${items.map((i) => `<li>${tick}${i}</li>`).join('')}</ul>`;
export const status = (live) => `<span class="pill ${live ? 'pill-lime' : ''}">${live ? 'Available now' : 'Coming soon'}</span>`;

export const faq = (title, items) => `
<section class="wrap section faq" id="faq">
  ${head('FAQ', title)}
  <div class="faq-grid">
    <aside class="founder">
      <div class="founder-top"><img src="{{root}}assets/umesh.webp" width="64" height="64" alt="Umesh Dinde" loading="lazy" />
        <div><strong class="serif">Umesh Dinde</strong><span>Founder</span></div></div>
      <p>Bring one idea your team has been waiting on. We’ll show you what it takes to build it.</p>
      ${cta('Talk to Umesh')}
    </aside>
    <div class="questions">
      ${items.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>`;

export const book = ({ title, text, service }) => `
<section class="section glow-both" id="book">
  <div class="book">
    ${checks(['Free audit', 'Stop at any stage'])}
    <h2 class="book-h">${title}</h2>
    <p>${text}</p>
    <form id="book-form">
      <label>Your name<input name="name" autocomplete="name" required /></label>
      <label>Work email<input name="email" type="email" autocomplete="email" required /></label>
      <label class="full">Service<select name="service">${services
        .map((s) => `<option${s.id === service ? ' selected' : ''}>${s.name}${s.live ? '' : ' (coming soon)'}</option>`)
        .join('')}</select></label>
      <label class="full">What would you build first?<textarea name="idea" rows="2"></textarea></label>
      <div class="full form-end"><button class="btn btn-lime"><span class="btn-ico">${arrow}</span><span class="btn-txt">Write the email</span></button>
      <small role="status">Opens your email app with a message to hello@superthincr.com.</small></div>
    </form>
  </div>
</section>`;

const serviceHref = (s) => (s.id === 'anyone-can-code' ? '{{root}}anyone-can-code/' : `{{root}}#${s.id}`);

export function layout({ path, title, description, body }) {
  const root = path ? '../' : './';
  const url = 'https://services.superthincr.com/' + path;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title}</title>
<meta name="description" content="${description}" />
<meta name="theme-color" content="#0b0b0b" />
<link rel="canonical" href="${url}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:url" content="${url}" />
<script>/* Relative links need the trailing slash. */ if (!/(\\/|\\.html)$/.test(location.pathname)) location.replace(location.pathname + '/' + location.search + location.hash);</script>
<link rel="stylesheet" href="{{root}}assets/site.css" />
<script type="module" src="{{root}}assets/site.js"></script>
</head>
<body class="${path ? 'page' : 'home'}">
<a class="skip" href="#main">Skip to content</a>
<header class="nav">
  <a class="brand" href="{{root}}">superthincr</a>
  <nav id="menu" aria-label="Main">
    <details class="drop"><summary>Services</summary><div class="drop-panel">
      ${services
        .map((s) => `<a href="${serviceHref(s)}"><strong>${s.name}</strong><span>${s.line}</span>${s.live ? '' : '<em>Coming soon</em>'}</a>`)
        .join('\n      ')}
    </div></details>
    <a href="{{root}}anyone-can-code/#how">How it works</a>
    <a href="{{root}}anyone-can-code/#pricing">Pricing</a>
    <a href="#faq">FAQ</a>
  </nav>
  <a class="nav-cta" href="#book">Book a free audit<i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg></i></a>
  <button class="burger" aria-controls="menu" aria-expanded="false" aria-label="Menu"><i></i><i></i></button>
</header>
<main id="main">
${body}
</main>
<footer class="footer">
  <div class="wrap footer-grid">
    <div><a class="brand" href="{{root}}">superthincr</a><p class="footer-line">Experience <em class="serif">abundance</em></p><h3>Drop us a line</h3><a class="mail" href="mailto:hello@superthincr.com">hello@superthincr.com</a></div>
    <nav aria-label="Services"><h3>Services</h3>${services.map((s) => `<a href="${serviceHref(s)}">${s.name}</a>`).join('')}</nav>
    <nav aria-label="Get started"><h3>Get started</h3><a href="{{root}}anyone-can-code/#how">How it works</a><a href="{{root}}anyone-can-code/#pricing">Pricing</a><a href="#book">Book a free audit</a></nav>
    <nav aria-label="Superthincr"><h3>Superthincr</h3><a href="https://superthincr.com/">Design and development ↗</a></nav>
  </div>
  <div class="wrap footer-end">© 2026 Superthincr</div>
</footer>
</body>
</html>
`.replaceAll('{{root}}', root);
}
