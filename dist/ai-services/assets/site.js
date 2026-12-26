const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Menu */
const burger = $('.burger'), menu = $('#menu'), drop = $('.drop');
const setMenu = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', (e) => {
  if (!drop.contains(e.target) || e.target.closest('a')) drop.open = false;
  if (e.target.closest('#menu a') || !e.target.closest('.nav')) setMenu(false);
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { drop.open = false; setMenu(false); } });

/* Booking form: composes an email, because the site has no backend. */
const form = $('#book-form');
$$('[data-service]').forEach((a) => a.addEventListener('click', () => { form.elements.service.value = a.dataset.service; }));
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(form));
  const text = `Name: ${v.name}\nEmail: ${v.email}\nService: ${v.service}\n\nWhat we would build first:\n${v.idea || '-'}`;
  location.href = `mailto:hello@superthincr.com?subject=${encodeURIComponent('Free audit: ' + v.service)}&body=${encodeURIComponent(text)}`;
  $('small', form).textContent = 'If no email opened, write to hello@superthincr.com.';
});

/* Manifesto lights up word by word as it scrolls. */
const lit = $('.light-up');
if (lit && !still) {
  lit.innerHTML = lit.textContent.split(' ').map((w) => `<span class="dim">${w}</span>`).join(' ');
  const words = $$('span', lit);
  const update = () => {
    const r = lit.getBoundingClientRect();
    const n = ((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3)) * words.length;
    words.forEach((w, i) => w.classList.toggle('dim', i > n));
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

/* Steps: a line follows the scroll and lights each step it reaches. */
const steps = $('.steps');
if (steps && !still) {
  steps.classList.add('on');
  const items = $$('li', steps);
  const follow = () => {
    const line = innerHeight * 0.6, r = steps.getBoundingClientRect();
    steps.style.setProperty('--p', Math.max(0, Math.min(1, (line - r.top) / r.height)));
    items.forEach((li) => li.classList.toggle('lit', li.getBoundingClientRect().top < line));
  };
  addEventListener('scroll', follow, { passive: true });
  follow();
}

/* Demo */
const studio = $('#studio');
if (studio) {
  const app = $('#app'), prompt = $('#prompt'), audit = $('#audit'), rails = $('#rails'), code = $('#code');
  const base = [['#2044', 'Bright & Co', ''], ['#2043', 'Mistral Tea', ''], ['#2041', 'Halden Foods', '3 days late'], ['#2039', 'Finch Paper', ''], ['#2038', 'Orla Studio', '1 day late']];
  const asks = {
    support: { text: 'Put late orders first, and let me message the customer from here.', slug: 'orders-late-first', made: 'Badge, Button and Table from your library',
      code: `<Table rows={lateFirst(orders)}>\n  <Column name="Status">\n    <Badge tone={order.late ? "danger" : "success"} />\n  </Column>\n  <Column>\n    {order.late && (\n      <Button onClick={messageCustomer}>Message</Button>\n    )}\n  </Column>\n</Table>\n\n<i>// Back end: connect messageCustomer()</i>` },
    ceo: { text: 'Show me today’s revenue and the number of late orders before anything else.', slug: 'revenue-at-top', made: 'Stat cards from your library',
      code: `<StatGroup>\n  <Stat label="Revenue today" value={revenue} />\n  <Stat label="Late orders" value={lateCount} />\n</StatGroup>\n\n<Table rows={orders} />\n\n<i>// Back end: connect revenue and lateCount</i>` },
    janitor: { text: 'I keep finding broken shelves in the warehouse. Give me a way to report one with a photo.', slug: 'report-damage', made: 'Form, Field and Button from your library',
      code: `<Button onClick={openReport}>Report damage</Button>\n\n<Form title="Report damage" onSubmit={sendReport}>\n  <Field name="details" />\n  <PhotoField name="photo" />\n  <Button type="submit">Send to warehouse</Button>\n</Form>\n\n<i>// Back end: connect sendReport()</i>` },
  };
  const tick = '<i class="tick" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M3 6.2 5.2 8.4 9 4.4" /></svg></i>';
  let who = 'support', done = false, timer;

  const rows = () => {
    const changed = done && who === 'support';
    const list = changed ? [...base].sort((a, b) => b[2].localeCompare(a[2])) : base;
    $('#orders').innerHTML = list.map(([id, name, late]) => `<tr class="${changed && late ? 'fresh' : ''}"><td>${id}</td><td>${name.replace('&', '&amp;')}</td><td><span class="badge ${late ? 'late' : ''}">${late || 'On time'}</span></td><td>${changed && late ? '<button class="a-btn" type="button">Message</button>' : ''}</td></tr>`).join('');
  };
  const render = () => {
    const on = rails.checked;
    app.dataset.who = who;
    app.classList.toggle('done', done);
    app.classList.toggle('off', !on);
    $('#share').textContent = 'mocks.yourcompany.com/' + (done ? asks[who].slug : 'orders');
    code.innerHTML = on
      ? asks[who].code.replace(/</g, '&lt;').replace(/&lt;(\/?i)>/g, '<$1>')
      : '<i>// No shared components found.\n// Styles written from scratch, again.</i>\n\n&lt;div style="background:#ff0; font-family:Courier"&gt;\n  &lt;a class="btn2-new-final" onclick="doIt()"&gt;';
    audit.innerHTML = !done ? '' : on
      ? `<li>${tick}${asks[who].made}</li><li>${tick}No new styles added</li><li>${tick}Ready for back end</li>`
      : '<li class="bad">New fonts and colors your product doesn’t use</li><li class="bad">No shared components</li><li class="bad">Engineering has to rebuild it</li>';
    rows();
  };
  const ask = (id) => {
    clearInterval(timer);
    who = id; done = still;
    $$('[data-who]', studio).forEach((b) => b.matches('button') && b.setAttribute('aria-pressed', b.dataset.who === id));
    const { text } = asks[id];
    prompt.textContent = still ? text : '';
    render();
    if (still) return;
    prompt.classList.add('typing');
    let i = 0;
    timer = setInterval(() => {
      prompt.textContent = text.slice(0, ++i);
      if (i < text.length) return;
      clearInterval(timer);
      timer = setTimeout(() => { prompt.classList.remove('typing'); done = true; render(); }, 450);
    }, 26);
  };
  const tab = (showCode) => {
    app.hidden = showCode; code.hidden = !showCode;
    $('#tab-code').setAttribute('aria-pressed', showCode); $('#tab-mock').setAttribute('aria-pressed', !showCode);
  };
  $$('.who button', studio).forEach((b) => b.addEventListener('click', () => ask(b.dataset.who)));
  $('#tab-mock').addEventListener('click', () => tab(false));
  $('#tab-code').addEventListener('click', () => tab(true));
  rails.addEventListener('change', render);
  render();
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); if (!done && !prompt.textContent) ask(who); } }, { threshold: 0.3 });
  seen.observe(studio);
}

/* The header turns solid once the page scrolls under it. */
const nav = $('.nav');
const solid = () => nav.classList.toggle('scrolled', scrollY > 12);
addEventListener('scroll', solid, { passive: true });
solid();
