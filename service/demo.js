const $ = (id) => document.getElementById(id);
let inclusive = false;
let second = true;
// prettier-ignore
function selectInvoices(invoices, today, includeToday = inclusive) {
  return invoices.filter(invoice =>
    !invoice.paid &&
    (includeToday ? invoice.due <= today : invoice.due < today)
  );
}

// prettier-ignore
function overdueTotal(invoices, today) {
  const overdue = selectInvoices(invoices, today);
  return overdue.reduce(
    (sum, invoice) => sum + invoice.amount, 0
  );
}

const invoices = [
  { name: 'Orbit Studio', number: 1048, amount: 2800, due: '2026-12-12', paid: false },
  { name: 'Fieldwork', number: 1049, amount: 1450, due: '2026-12-15', paid: true },
  { name: 'Forma', number: 1050, amount: 3600, due: '2026-12-18', paid: false },
  { name: 'Layers', number: 1051, amount: 900, due: '2026-12-21', paid: false },
  { name: 'Kite', number: 1052, amount: 1200, due: '2026-12-27', paid: false },
];
const today = '2026-12-21';

function studio(mode) {
  const root = $(mode);
  const get = (id) => root.querySelector('[data-ref="' + id + '"]') || root.querySelector('#' + id);
  let added = true,
    filtered = true;
  const cash = (value) => '$' + value.toLocaleString('en-US');
  const marks = ['◉', '✳', '▲', '◩', '✦'];
  function refresh() {
    const rule = mode !== 'team' && inclusive;

    const list = filtered ? selectInvoices(invoices, today, rule) : invoices;
    get('tbody').replaceChildren();
    for (const item of list) {
      const ix = invoices.indexOf(item);
      const tr = document.createElement('tr');
      const values = [
        item.name,
        '#' + item.number,
        'Dec ' + item.due.slice(-2),
        item.paid ? 'Paid' : 'Unpaid',
        cash(item.amount),
      ];
      values.forEach((value, i) => {
        const cell = document.createElement('td');
        if (!i) {
          const icon = document.createElement('i');
          icon.textContent = marks[ix];
          icon.className = 'mark m' + ix;
          icon.setAttribute('aria-hidden', 'true');
          cell.append(icon);
        }
        const label = document.createElement('span');
        label.textContent = value;
        if (i === 3) label.className = item.paid ? 'paid' : 'open';
        cell.append(label);
        tr.append(cell);
      });
      if (item.due === today) tr.className = 'today';
      get('tbody').append(tr);
    }
    get('count').textContent = list.length + ' invoices';
    if (get('sum')) {
      const relevant = selectInvoices(invoices, today, rule);
      get('sum').textContent = cash(overdueTotal(invoices, today));
      get('numLate').textContent = relevant.length + ' unpaid invoices';
      get('sumName').textContent = inclusive ? 'Due or overdue' : 'Total overdue';
    }
    get('all').setAttribute('aria-pressed', String(!filtered));
    get('late').setAttribute('aria-pressed', String(filtered));
    get('late').textContent =
      (rule ? 'Due or overdue' : 'Overdue') + ' · ' + selectInvoices(invoices, today, rule).length;
  }
  get('late').onclick = () => {
    filtered = true;
    refresh();
  };
  get('all').onclick = () => {
    filtered = false;
    refresh();
  };

  function draw() {
    if (mode === 'team') {
      root.querySelector('.opts').hidden = !added;
    } else if (mode === 'solo') {
      $('summary').hidden = !added;
      $('totalPrompt').textContent = inclusive
        ? 'Total the unpaid invoices due today or earlier.'
        : 'Add the total overdue above the list.';
    } else {
      $('strict').setAttribute('aria-pressed', String(!inclusive));
      $('plus').setAttribute('aria-pressed', String(inclusive));
      $('promptText').textContent = inclusive
        ? 'Show unpaid invoices due today or earlier.'
        : 'Show unpaid invoices past their due date.';
    }
    if (get('toggle')) get('toggle').textContent = added ? 'Undo change' : 'Apply change';
    refresh();
  }
  if (get('toggle'))
    get('toggle').onclick = () => {
      added = !added;
      filtered = mode === 'team' ? added : true;
      draw();
    };
  draw();
  return () => {
    filtered = true;
    draw();
  };
}

studio('team');
const compare = studio('demo');
const solo = studio('solo');
function showCode(next) {
  second = next;
  $('filterTab').setAttribute('aria-pressed', String(!second));
  $('totalTab').setAttribute('aria-pressed', String(second));
  const snippet = document.querySelector('.snippet');
  snippet.replaceChildren();
  const code = second
    ? overdueTotal.toString()
    : selectInvoices
        .toString()
        .replace(', includeToday = inclusive', '')
        .replace(
          '(includeToday ? invoice.due <= today : invoice.due < today)',
          inclusive ? 'invoice.due <= today' : 'invoice.due < today',
        );
  for (const line of code.split('\n')) {
    const row = document.createElement('div');
    row.textContent = line;
    if (line.includes(second ? 'selectInvoices' : 'invoice.due')) row.className = 'active';
    snippet.append(row);
  }
  document.querySelector('.unit').textContent = second
    ? 'Reuses the first change'
    : inclusive
      ? '3 matches · Includes today'
      : '2 matches · Excludes today';
}
function change(rule) {
  inclusive = rule;
  compare();
  solo();
  showCode(second);
}
$('strict').onclick = () => change(false);
$('plus').onclick = () => change(true);
$('filterTab').onclick = () => showCode(false);
$('totalTab').onclick = () => showCode(true);
document.querySelector('.codeLink').onclick = () => showCode(true);
let examples;
$('openSrc').onclick = async () => {
  examples ??= await fetch('./examples.json').then((r) => r.json());
  const sample = examples[Number(second)].replace('__RULE__', String(inclusive));
  $('src').textContent = sample;
  $('download').href = URL.createObjectURL(new Blob([sample], { type: 'text/html' }));
  $('source').showModal();
  $('src').scrollTop = 0;
};
$('source').onclose = () => URL.revokeObjectURL($('download').href);
showCode(true);
