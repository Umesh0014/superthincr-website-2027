const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('.mobile-menu');

menuButton.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
});

mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
}));

const cases = [
  { type: 'Web 3.0', result: '$2.4M raised', title: 'MYSO Finance raised $2.4M and reached 85% user engagement with our design', quote: 'Arounda excels with meticulous attention to detail, commitment to excellence, and creative problem-solving.', person: 'Aetienne Sardon · Founder, MYSO Finance', image: './assets/reference/58fc07db44cf0dfd.avif' },
  { type: 'AI', result: 'Digital Voice Analysing Tool', title: 'MOJO-CX by TMAC streamlines contact centers with AI-powered coaching and prompts.', quote: 'I was impressed with the high levels of detail and polish for all the features.', person: 'Jimmy Hosang · Founder & CEO', image: './assets/reference/6c400ecbc3d2e582.avif' },
  { type: 'UI/UX', result: 'Crypto', title: 'Enzyme helps businesses and developers create and manage tokenized financial products.', quote: 'Working with Arounda is really smooth in terms of communication and workflow.', person: 'Stephane Heip · CMO, Enzyme', image: './assets/reference/9df9c146f4c55158.avif' }
];

let caseIndex = 0;
const caseTitle = document.querySelector('.case-copy h2');
const caseType = document.querySelector('.case-type');
const caseResult = document.querySelector('.case-result');
const caseQuote = document.querySelector('.quote p');
const casePerson = document.querySelector('.quote small');
const caseImage = document.querySelector('.case-visual');
const caseProgress = document.querySelector('.case-controls i');

function renderCase() {
  const item = cases[caseIndex];
  caseTitle.textContent = item.title;
  caseType.textContent = item.type;
  caseResult.textContent = item.result;
  caseQuote.textContent = item.quote;
  casePerson.textContent = item.person;
  caseImage.src = item.image;
  caseImage.alt = `${item.type} case study`;
  caseProgress.style.width = `${((caseIndex + 1) / cases.length) * 100}%`;
}

document.querySelector('[data-case="next"]').addEventListener('click', () => { caseIndex = (caseIndex + 1) % cases.length; renderCase(); });
document.querySelector('[data-case="prev"]').addEventListener('click', () => { caseIndex = (caseIndex - 1 + cases.length) % cases.length; renderCase(); });

const reviews = [
  ['“I was impressed with the high levels of detail and polish for all the features.”', 'Jimmy Hosang', 'Founder & CEO', './assets/reference/19a8f352d90abc28.avif'],
  ['“The team delivered a polished, thoughtful product and made the entire process feel effortless.”', 'Aetienne Sardon', 'Founder, MYSO Finance', './assets/reference/c7a234c48bd57951.avif'],
  ['“Arounda combined speed, strong product thinking, and excellent visual craft.”', 'Alex Baker', 'Product Lead', './assets/reference/c1f6b40da91fc1b7.avif'],
  ['“Working with Arounda is really smooth in terms of communication and workflow.”', 'Stephane Heip', 'CMO, Enzyme', './assets/reference/31b5069429744843.avif']
];

const reviewQuote = document.querySelector('.reviews blockquote>p');
const reviewName = document.querySelector('.reviews blockquote footer strong');
const reviewRole = document.querySelector('.reviews blockquote footer small');
const reviewAvatar = document.querySelector('.reviews blockquote footer>img:first-child');

document.querySelectorAll('[data-review]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-review]').forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  const [quote, name, role, avatar] = reviews[Number(button.dataset.review)];
  reviewQuote.textContent = quote;
  reviewName.textContent = name;
  reviewRole.textContent = role;
  reviewAvatar.src = avatar;
}));

const revealTargets = document.querySelectorAll('.section-kicker,.display,.metric-grid article,.service-grid article,.founder-band,.case-stage,.about-grid,.award-grid article,.reviews blockquote,.industry-grid a,.blog-grid article,.cta-card');
revealTargets.forEach((element) => element.classList.add('reveal'));
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.08 });
revealTargets.forEach((element) => observer.observe(element));

document.querySelector('.copy-email').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('info@arounda.agency'); }
  catch { /* Clipboard access can be unavailable in local previews. */ }
  const toast = document.querySelector('.toast');
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 1500);
});
