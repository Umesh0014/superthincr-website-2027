function calendarDay(iso, n = 0) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n));
}
function localDate(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return [now.getFullYear(), pad(now.getMonth() + 1), pad(now.getDate())].join('-');
}
function fmt(iso, n, month = 'long', year = false) {
  return calendarDay(iso, n).toLocaleDateString('en-US', {
    month,
    day: 'numeric',
    year: year ? 'numeric' : undefined,
    timeZone: 'UTC',
  });
}
function range(day, n) {
  const same = calendarDay(day, n).getUTCMonth() === calendarDay(day, n + 6).getUTCMonth();
  return (
    fmt(day, n, 'short') + ' – ' + (same ? calendarDay(day, n + 6).getUTCDate() : fmt(day, n + 6, 'short'))
  );
}
let chosen = '';
function display(day) {
  const date = day || localDate();
  for (const el of document.querySelectorAll('[data-week]'))
    el.textContent = range(date, Number(el.dataset.week) * 7);
  for (const el of document.querySelectorAll('[data-end]')) el.textContent = fmt(date, 30);
  for (const el of document.querySelectorAll('[data-start]'))
    el.textContent = date === localDate() ? 'today' : fmt(date, 0, 'short');
}

const input = document.querySelector('#kickoff');
const copy = document.querySelector('#copy');
const status = document.querySelector('#copyStatus');
const request = document.querySelector('#request');
const instructions = status.textContent;
function message() {
  return (
    'Hi Superthincr, I’d like to book a free audit starting ' +
    fmt(chosen, 0, 'long', true) +
    '. Our target ship date is ' +
    fmt(chosen, 30, 'long', true) +
    '. Can you confirm availability?'
  );
}
function update() {
  input.min = localDate();
  if (!chosen || chosen < input.min) chosen = input.min;
  input.value = chosen;
  display(chosen);
  status.textContent = instructions;
  request.href = 'mailto:hello@superthincr.com?subject=Free%20audit%20request&body=' + encodeURIComponent(message());
}
input.addEventListener('change', () => {
  if (input.validity.valid) {
    chosen = input.value;
    update();
  }
});
request.onclick = (event) => {
  if (!input.reportValidity()) event.preventDefault();
};
copy.onclick = async () => {
  if (!input.reportValidity()) return;
  try {
    await navigator.clipboard.writeText(message());
    status.textContent = 'Request copied. Send it to hello@superthincr.com to confirm availability.';
  } catch {
    status.textContent = 'hello@superthincr.com · ' + message();
  }
};
update();
document.querySelector('#audit').addEventListener('close', update);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !input.closest('dialog').open) update();
});
