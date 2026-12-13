// Generic product UI kit: screens are built from blocks described in the scene JSON.
// Works for Eightfold (desktop, theme "ef") and Relevel (phone, theme "rl"). Every word, number,
// colour and list item is a prop, so the editor can change it.
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = (d, o = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${o}>${d}</svg>`;
const IC = {
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  bell: svg('<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/>'),
  grid: '<svg viewBox="0 0 24 24" fill="currentColor">' + [5, 12, 19].flatMap((x) => [5, 12, 19].map((y) => `<circle cx="${x}" cy="${y}" r="1.8"/>`)).join('') + '</svg>',
  chev: svg('<path d="m6 9 6 6 6-6"/>'),
  right: svg('<path d="m9 6 6 6-6 6"/>'),
  left: svg('<path d="m15 6-6 6 6 6"/>'),
  check: svg('<path d="m5 12 5 5 9-10"/>', 'stroke-width="3"'),
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
  x: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  warn: '<svg viewBox="0 0 24 24"><path d="M12 3 2 20h20z" fill="#b7791f"/><path d="M12 10v4M12 17v.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20 21 12 3 4l2 8z"/></svg>',
  user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
  ban: svg('<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>'),
  doc: svg('<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/>'),
  brief: svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/><circle cx="12" cy="13" r="2"/>'),
  copy: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V4h12"/>'),
  clip: svg('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/>'),
  chat: svg('<path d="M4 5h16v11H8l-4 4z"/>'),
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  trophy: svg('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8"/>'),
  book: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'),
  home: svg('<path d="M3 11 12 4l9 7v9H3z"/>'),
};
const LOGO = '<svg class="u-efl" viewBox="0 0 32 32" fill="none" stroke-width="3.4" stroke-linecap="round"><defs><linearGradient id="efg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1f6fd1"/><stop offset="1" stop-color="#4cc7a6"/></linearGradient></defs><path d="M10 22a6 6 0 1 1 6-6v-4a6 6 0 1 1 6 6h-6" stroke="url(#efg)"/></svg>';
const icon = (n) => IC[n] || (n ? `<b>${esc(n)}</b>` : '');
const TONE = { draft: ['#eceef1', '#4b5563'], pending: ['#fde6b6', '#6b4e00'], danger: ['#fbd5d5', '#9b1c1c'], ok: ['#d6f5e6', '#13684a'], info: ['#d8f1fb', '#0e5e7a'], violet: ['#ece8ff', '#4b3bc7'] };
const tag = (t, tone = 'draft') => { const [b, c] = TONE[tone] || TONE.draft; return `<span class="u-tag" style="background:${b};color:${c}">${esc(t)}</span>`; };
const AVC = ['#9b3d6e', '#11717d', '#3b5bdb', '#a35d0f', '#2f7d4f', '#6b46c1'];
const av = (name, i = 0, s = 36, color) => `<span class="u-av" style="--s:${s}px;background:${color || AVC[i % AVC.length]}">${esc(String(name || '?').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase())}</span>`;
const bars = (vals = [], color = 'var(--acc)', h = 40, last = '#8a8f98') => `<span class="u-bars" style="height:${h}px">${vals.map((v, i) => `<i style="height:${Math.max(6, v)}%;background:${i === vals.length - 1 && last ? last : color}"></i>`).join('')}</span>`;

// ---------------- blocks ----------------
const B = {};
B.h1 = (p) => `${p.crumb ? `<div class="u-crumb">${esc(p.crumb)}</div>` : ''}<h1 class="u-h1">${esc(p.text)}${p.tag ? ` <span class="u-dot">•</span> ${tag(p.tag, p.tone)}` : ''}</h1>${p.sub ? `<p class="u-sub">${esc(p.sub)}</p>` : ''}`;
B.text = (p) => `<p class="u-p" style="${p.size ? `font-size:${p.size}px;` : ''}${p.color ? `color:${p.color};` : ''}${p.weight ? `font-weight:${p.weight};` : ''}">${esc(p.text)}</p>`;
B.title = (p) => `<div class="u-title"><h3>${esc(p.text)}</h3>${p.action ? `<a>${esc(p.action)}</a>` : ''}</div>`;
B.tabs = (p) => `<div class="u-tabs${p.pill ? ' is-pill' : ''}">${(p.items || []).map((t, i) => { const o = typeof t === 'string' ? { label: t } : t; return `<span class="${i === (p.active ?? 0) ? 'is-on' : ''}">${esc(o.label)}${o.count != null ? `<em>${esc(o.count)}</em>` : ''}</span>`; }).join('')}</div>`;
B.stepper = (p) => `<div class="u-steps">${(p.steps || []).map((s, i) => `<div class="u-step${i < (p.active ?? 0) ? ' is-done' : i === (p.active ?? 0) ? ' is-on' : ''}"><span>${i < (p.active ?? 0) ? IC.check : i + 1}</span><div><b>${esc(s.label)}</b>${s.sub ? `<small>${esc(s.sub)}</small>` : ''}</div></div>`).join('<i class="u-step__ln"></i>')}</div>`;
B.grid = (p) => `<div class="u-grid" style="grid-template-columns:${p.cols || '1fr 1fr'};gap:${p.gap ?? 24}px;align-items:${p.align || 'start'}">${(p.items || []).map(block).join('')}</div>`;
B.stack = (p) => `<div class="u-stack" style="gap:${p.gap ?? 20}px">${(p.items || []).map(block).join('')}</div>`;
B.card = (p) => `<div class="u-card${p.flat ? ' is-flat' : ''}" style="${p.tint ? `background:${p.tint};` : ''}${p.pad != null ? `padding:${p.pad}px;` : ''}">${p.title ? `<div class="u-card__h"><h3>${esc(p.title)}</h3>${p.action ? `<a>${esc(p.action)}</a>` : ''}${p.menu ? `<span class="u-ib">${IC.chat}</span><span class="u-ib">${IC.dots}</span>` : ''}</div>` : ''}${(p.items || []).map(block).join('')}</div>`;
B.kv = (p) => `<dl class="u-kv">${(p.rows || []).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${Array.isArray(v) ? `<ul>${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : esc(v)}</dd>`).join('')}</dl>`;
B.option = (p) => `<div class="u-opt"><span class="u-opt__ic">${icon(p.icon || 'brief')}</span><div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div><span class="u-btn is-out">${esc(p.cta || 'Continue')}</span></div>`;
B.stat = (p) => `<div class="u-stat"${p.tint ? ` style="background:${p.tint}"` : ''}><small>${esc(p.label)}</small><b>${esc(p.value)}</b></div>`;
B.logos = (p) => `<div class="u-logos"><small>${esc(p.title)}</small><div>${(p.items || []).map((l) => `<span>${esc(l)}</span>`).join('')}</div></div>`;
B.field = (p) => `<label class="u-field"><span>${esc(p.label)}</span><span class="u-input${p.kind === 'select' ? ' is-sel' : ''}">${esc(p.value)}${p.kind === 'select' ? IC.chev : ''}</span></label>`;
B.statusList = (p) => `<div class="u-slist">${(p.items || []).map((it, i) => `<div class="u-sli${it.on ? ' is-on' : ''}">${tag(it.tag, it.tone)}<b>${esc(it.title)}</b><small>${esc(it.meta)}</small>${it.warn ? `<em>${IC.warn}${esc(it.warn)}</em>` : ''}</div>`).join('')}</div>`;
B.people = (p) => `<div class="u-people">${p.title ? `<h3>${esc(p.title)}</h3>` : ''}${p.badge ? tag(p.badge, 'pending') : ''}${(p.items || []).map((it, i) => `<div class="u-person">${p.check !== false ? `<span class="u-chk${it.done === false ? ' is-open' : ''}">${it.done === false ? '' : IC.check}</span>` : ''}${av(it.name, i, 44, it.color)}<div><b>${esc(it.name)}</b><small>${esc(it.role)}</small></div></div>`).join('')}</div>`;
B.goal = (p) => `<div class="u-goal"><small>${esc(p.label)}</small><div class="u-goal__row"><div><b>${esc(p.value)}</b>${p.delta ? tag(p.delta, p.tone || 'ok') : ''}<small>${esc(p.goal)}</small></div>${bars(p.bars, p.color, 52)}</div><div class="u-goal__m">${(p.months || 'JFMAMJ').split('').map((m) => `<i>${m}</i>`).join('')}</div></div>`;
B.tasks = (p) => `<div class="u-tasks"><div class="u-tasks__h"><b>${esc(p.title)}</b>${IC.chev}</div><div class="u-tasks__row">${(p.items || []).map((t) => `<div class="u-task"><span>${esc(t.text)}${IC.dots}</span>${t.cta ? `<a>${esc(t.cta)}</a>` : ''}</div>`).join('')}${p.viewAll ? `<div class="u-task is-all">${esc(p.viewAll)}</div>` : ''}</div></div>`;
B.filters = (p) => `<div class="u-filters">${(p.items || []).map((f, i) => `<span class="${i === p.active ? 'is-on' : ''}">${esc(f)}${IC.chev}</span>`).join('')}${p.right ? `<span class="u-sp"></span><small>${esc(p.right)}</small>` : ''}</div>`;
function cell(c, i) {
  if (c && typeof c === 'object') {
    if (c.person) return `<div class="u-pc">${av(c.person, i, 38)}<div><b>${esc(c.person)}</b><small>${esc(c.sub || '')}</small></div></div>`;
    if (c.bars) return `<div class="u-bc"><b>${esc(c.value ?? '')}</b>${bars(c.bars, c.color, 30)}</div>`;
    if (c.dots != null) return `<span class="u-dots">${[0, 1, 2, 3, 4].map((k) => `<i class="${k < c.dots ? 'is-on' : ''}"></i>`).join('')}</span>`;
    if (c.chips) return c.chips.map((x) => `<span class="u-chip">${esc(x)}</span>`).join('');
    if (c.tag) return tag(c.tag, c.tone);
    if (c.score != null) return `<span class="u-score" style="--v:${c.score}">${esc(c.score)}</span>`;
  }
  return esc(c);
}
B.table = (p) => `<table class="u-table"><thead><tr>${p.check ? '<th></th>' : ''}${(p.cols || []).map((c) => `<th style="${c.w ? `width:${c.w}px` : ''}">${esc(c.label ?? c)}</th>`).join('')}</tr></thead><tbody>${(p.rows || []).map((r, ri) => `<tr class="u-tr u-tr${ri}">${p.check ? '<td><span class="u-cb"></span></td>' : ''}${r.map((c) => `<td>${cell(c, ri)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
B.timeline = (p) => `<div class="u-tl">${p.note ? `<p class="u-p">${esc(p.note)}</p>` : ''}${p.button ? `<span class="u-btn is-out is-sm">${esc(p.button)}</span>` : ''}${(p.items || []).map((it) => `<div class="u-tl__i"><span></span><div><b>${esc(it.title)}</b>${[].concat(it.sub || []).map((s) => `<small>${esc(s)}</small>`).join('')}</div></div>`).join('')}</div>`;
B.ring = (p) => { const v = +p.value || 0; const C = 2 * Math.PI * 70; return `<div class="u-ring">${p.label ? `<small>${esc(p.label)}</small>` : ''}<svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="80" fill="none" stroke="var(--ink-3)" stroke-width="1.5"/><circle cx="90" cy="90" r="70" fill="none" stroke="#e8edf1" stroke-width="14"/><circle class="u-ring__v" cx="90" cy="90" r="70" fill="none" stroke="${p.color || '#f6c76a'}" stroke-width="14" stroke-linecap="round" pathLength="1" stroke-dasharray="${v / 100} 1" transform="rotate(-90 90 90)"/><text x="90" y="100" text-anchor="middle" font-size="34" font-weight="600" fill="currentColor">${esc(v)}<tspan font-size="16">%</tspan></text></svg></div>`; };
B.todo = (p) => `<div class="u-todo"><b>${esc(p.title)}</b>${(p.items || []).map((it) => `<div class="u-todo__i">${icon(it.icon || 'user')}<div><span>${esc(it.title)}</span><small>${esc(it.sub)}</small></div>${IC.chat}</div>`).join('')}</div>`;
B.chat = (p) => `<div class="u-chat"><div class="u-chat__h">${p.logo === 'copilot' ? '<span class="u-cop"></span>' : '' + LOGO + ''}<b>${esc(p.title)}</b>${IC.x}</div><div class="u-chat__b">${(p.messages || []).map((m, i) => `<div class="u-msg u-msg${i} is-${m.from || 'ai'}">${m.from === 'user' ? av(m.name || 'User', 2, 30) : m.from === 'bot' ? '' : '<span class="u-cop is-sm"></span>'}<div>${m.text ? `<p>${esc(m.text)}</p>` : ''}${m.time ? `<small>${esc(m.time)}</small>` : ''}${m.card ? `<div class="u-mcard"><b>${esc(m.card.title)}</b>${m.card.warn ? `<p class="u-warn">${esc(m.card.warn)}</p>` : ''}${(m.card.items || []).map((it) => `<div class="u-mi"><span class="u-mi__ic${it.bad ? ' is-bad' : ''}">${icon(it.icon || 'user')}</span><div><b>${esc(it.title)}</b><small>${esc(it.sub)}</small>${it.cta ? `<span class="u-btn is-out is-sm">${esc(it.cta)}</span>` : ''}</div></div>`).join('')}</div>` : ''}${m.options ? `<div class="u-mopts">${m.options.map((o, k) => `<span class="${k === m.picked ? 'is-on' : ''}">${esc(o)}</span>`).join('')}</div>` : ''}</div></div>`).join('')}</div>${p.suggestions ? `<div class="u-sugg">${p.suggestions.map((s) => `<span>${esc(s)}</span>`).join('')}</div>` : ''}<div class="u-chat__in"><span>${esc(p.input || 'Type here to ask anything...')}</span><i>${IC.send}</i></div></div>`;
B.button = (p) => `<span class="u-btn${p.style ? ' is-' + p.style : ''}">${esc(p.text)}</span>`;
B.buttons = (p) => `<div class="u-btns" style="justify-content:${p.align || 'flex-start'}">${(p.items || []).map((b, i) => `<span class="u-btn ${i === (p.primary ?? -1) ? 'is-pri' : 'is-out'}">${esc(b)}</span>`).join('')}</div>`;
B.footer = (p) => `<div class="u-footbar"><span class="u-btn is-ghost">${IC.left}${esc(p.back || 'Back')}</span><small>${IC.check}${esc(p.note || '')}</small><span class="u-sp"></span><span class="u-btn is-pri">${esc(p.next)}${IC.right}</span></div>`;
B.pager = (p) => `<div class="u-pager"><i>${IC.left}</i>${Array.from({ length: p.pages || 4 }, (_, i) => `<i class="${i === 0 ? 'is-on' : ''}">${i + 1}</i>`).join('')}<i>${IC.right}</i></div>`;
B.banner = (p) => `<div class="u-banner" style="background:${p.bg || 'linear-gradient(90deg,#e9fbfd,#fff6e9)'};height:${p.h || 180}px">${p.art !== false ? '<i class="a1"></i><i class="a2"></i><i class="a3"></i>' : ''}</div>`;
B.space = (p) => `<div style="height:${p.h ?? 20}px"></div>`;
B.progress = (p) => `<div class="u-prog"><div class="u-prog__t"><span>${esc(p.label)}</span><b>${esc(p.value)}%</b></div><div class="u-bar"><span class="u-bar__f" style="width:${p.value}%;background:${p.color || 'var(--acc)'}"></span></div></div>`;
B.list = (p) => `<div class="u-list">${(p.items || []).map((it, i) => `<div class="u-li u-li${i}">${it.icon ? `<span class="u-li__ic" style="${it.color ? `background:${it.color}` : ''}">${icon(it.icon)}</span>` : it.person ? av(it.person, i, 40) : ''}<div><b>${esc(it.title)}</b>${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</div>${it.right ? `<span class="u-li__r">${esc(it.right)}</span>` : ''}${it.tag ? tag(it.tag, it.tone) : ''}</div>`).join('')}</div>`;
// Relevel-style blocks
B.score = (p) => `<div class="u-scorecard" style="background:${p.bg || 'linear-gradient(135deg,#6b5cff,#3d2bd1)'}"><small>${esc(p.label)}</small><div><b>${esc(p.value)}</b><span>/ ${esc(p.max)}</span></div>${p.tag ? `<em>${esc(p.tag)}</em>` : ''}<div class="u-scorecard__bar"><i style="width:${(100 * p.value) / p.max}%"></i></div>${p.foot ? `<p>${esc(p.foot)}</p>` : ''}</div>`;
B.question = (p) => `<div class="u-q"><div class="u-q__top"><span>${esc(p.counter)}</span><span class="u-q__t">${IC.clock}${esc(p.timer)}</span></div><div class="u-q__bar"><i style="width:${p.progress || 30}%"></i></div><h3>${esc(p.text)}</h3>${(p.options || []).map((o, i) => `<div class="u-q__o u-q__o${i}${i === p.picked ? ' is-on' : ''}"><span>${'ABCD'[i]}</span>${esc(o)}</div>`).join('')}</div>`;
B.course = (p) => `<div class="u-course"><div class="u-course__art" style="background:${p.color || '#efeafe'}">${icon(p.icon || 'book')}${p.badge ? `<em>${esc(p.badge)}</em>` : ''}</div><div><b>${esc(p.title)}</b><small>${esc(p.meta)}</small>${p.progress != null ? `<div class="u-bar"><span class="u-bar__f" style="width:${p.progress}%"></span></div>` : ''}</div></div>`;
B.cert = (p) => `<div class="u-cert"><span class="u-cert__ic">${IC.trophy}</span><small>${esc(p.kicker)}</small><b>${esc(p.name)}</b><p>${esc(p.text)}</p><div class="u-cert__f"><span>${esc(p.left)}</span><span>${esc(p.right)}</span></div></div>`;
B.swatches = (p) => `<div class="u-sw">${(p.items || []).map((s) => `<div><i style="background:${s.color}"></i><b>${esc(s.name)}</b><small>${esc(s.color)}</small></div>`).join('')}</div>`;
B.typeScale = (p) => `<div class="u-ts">${(p.items || []).map((t) => `<div><span style="font-size:${t.size}px;font-weight:${t.weight || 600}">${esc(t.sample || 'Aa')}</span><small>${esc(t.name)} · ${esc(t.size)}/${esc(t.lh || Math.round(t.size * 1.3))}</small></div>`).join('')}</div>`;

function block(b) {
  if (!b) return '';
  const f = B[b.type];
  return `<div class="b b-${b.type}${b.cls ? ' ' + b.cls : ''}"${b.style ? ` style="${b.style}"` : ''}>${f ? f(b) : esc(b.type + '?')}</div>`;
}

// ---------------- screens & frames ----------------
function appNav(a) {
  return `<div class="u-nav"><span class="u-logo">${LOGO}<span class="u-prod"><i></i>${(a.product || 'Talent Acquisition').length > 12 ? esc(a.product || 'Talent Acquisition').replace(' ', '<br>') : esc(a.product)}</span></span>
  <div class="u-nav__items">${(a.items || []).map((t, i) => `<span class="${i === (a.active ?? 0) ? 'is-on' : ''}">${esc(t.replace('>', ''))}${t.includes('>') ? IC.chev : ''}</span>`).join('')}</div>
  <span class="u-search">${IC.search}${esc(a.search || 'Type to search...')}</span>${a.copilot !== false ? '<span class="u-cop is-btn"></span>' : ''}<span class="u-ib">${IC.bell}${a.bell ? `<em>${esc(a.bell)}</em>` : ''}</span><span class="u-ib">${IC.grid}</span>${av(a.user || 'James Lee', 1, 44)}</div>`;
}
function overlay(o) {
  if (!o) return '';
  const inner = (o.blocks || []).map(block).join('');
  if (o.kind === 'modal') return `<div class="u-dim"></div><div class="u-modal" style="width:${o.width || 640}px;left:calc(50% - ${(o.width || 640) / 2}px);top:${o.top ?? 160}px">${o.title ? `<div class="u-modal__h"><h3>${esc(o.title)}</h3>${IC.x}</div>` : ''}${inner}</div>`;
  return `${o.dim !== false ? '<div class="u-dim"></div>' : ''}<div class="u-panel" style="width:${o.width || 480}px">${inner}</div>`;
}
function screen(p) {
  return `<div class="u-scr t-${p.theme || 'ef'}" style="width:${p.screenWidth || 1600}px;min-height:${p.minHeight || 0}px;${p.bg ? `background:${p.bg};` : ''}">${p.app ? appNav(p.app) : ''}<div class="u-body" style="padding:${p.pad ?? '32px 48px'}">${(p.blocks || []).map(block).join('')}</div>${overlay(p.overlay)}</div>`;
}
function browser(p) {
  const zoom = p.zoom ?? 0.7, sw = p.screenWidth || 1600;
  return `<div class="u-browser" style="width:${sw * zoom}px;height:${p.height || 760}px"><div class="u-chrome"><i></i><i></i><i></i><span>${esc(p.url || 'app.eightfold.ai')}</span></div><div class="u-view"><div class="u-zoom" style="transform:scale(${zoom});margin-top:${-(p.scroll || 0) * zoom}px">${screen({ ...p, minHeight: (p.height || 760) / zoom })}</div></div></div>`;
}
function phone(p) {
  const w = p.width || 390, z = w / 390;
  return `<div class="u-phone" style="width:${w + 24}px;height:${(p.height || 844) * z + 24}px"><div class="u-phone__s"><div class="u-zoom" style="transform:scale(${z})"><div class="u-scr t-${p.theme || 'rl'} is-phone" style="width:390px;min-height:${p.height || 844}px;${p.bg ? `background:${p.bg};` : ''}"><div class="u-status"><b>9:41</b><i></i></div>${p.header ? `<div class="u-phead">${p.back ? IC.left : ''}<b>${esc(p.header)}</b>${p.headerRight ? `<small>${esc(p.headerRight)}</small>` : ''}</div>` : ''}<div class="u-body" style="padding:${p.pad ?? '8px 20px 24px'}">${(p.blocks || []).map(block).join('')}</div>${p.tabbar ? `<div class="u-tabbar">${p.tabbar.map((t, i) => `<span class="${i === (p.tab ?? 0) ? 'is-on' : ''}">${icon(t.icon)}${esc(t.label)}</span>`).join('')}</div>` : ''}${overlay(p.overlay)}</div></div></div><i class="u-notch"></i></div>`;
}
// a floating piece of UI (card, panel, chat) at true size
function blocks(p) {
  return `<div class="u-float t-${p.theme || 'ef'}" style="width:${p.width || 420}px;${p.pad != null ? `padding:${p.pad}px;` : ''}${p.bg ? `background:${p.bg};` : ''}">${(p.blocks || []).map(block).join('')}</div>`;
}
function badge(p) {
  return `<div class="u-badge t-${p.theme || 'ef'}" style="${p.bg ? `background:${p.bg};` : ''}${p.color ? `color:${p.color};` : ''}">${p.icon ? `<span>${icon(p.icon)}</span>` : ''}<div><b>${esc(p.value)}</b><small>${esc(p.label)}</small></div></div>`;
}

export const COMPONENTS = { uiBrowser: browser, uiPhone: phone, uiBlocks: blocks, uiBadge: badge };

export const CSS = `
.t-ef{--acc:#1f7ab8;--acc-2:#16a3c4;--acc-soft:#d9f4fb;--ink:#1e2430;--ink-2:#5b6472;--ink-3:#dfe3e8;--bg-2:#f5f6f8;--radius:18px;font-family:Figtree,system-ui,sans-serif}
.t-rl{--acc:#5b4cf0;--acc-2:#ff8a3d;--acc-soft:#ece9ff;--ink:#17142e;--ink-2:#6a6780;--ink-3:#e6e3f2;--bg-2:#f6f5fb;--radius:16px;font-family:Figtree,system-ui,sans-serif}
.u-scr,.u-float,.u-badge{color:var(--ink);-webkit-font-smoothing:antialiased;line-height:1.35}
.u-scr{background:#fff;position:relative;overflow:hidden}.u-scr svg{display:block}
.u-browser{position:relative;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(15,23,42,.08),0 40px 80px -24px rgba(15,23,42,.35),0 12px 24px -12px rgba(15,23,42,.18)}
.u-chrome{height:38px;background:#f4f5f7;border-bottom:1px solid #e6e8ec;display:flex;align-items:center;gap:8px;padding:0 16px}.u-chrome i{width:11px;height:11px;border-radius:50%;background:#ff6058}.u-chrome i+i{background:#ffbd2e}.u-chrome i+i+i{background:#28c941}
.u-chrome span{margin:0 auto;transform:translateX(-30px);background:#fff;border-radius:8px;padding:4px 60px;font:500 13px Figtree,sans-serif;color:#5b6270;border:1px solid #e6e8ec}
.u-view{position:absolute;top:38px;left:0;right:0;bottom:0;overflow:hidden}.u-zoom{transform-origin:0 0;width:max-content}
.u-phone{position:relative;border-radius:56px;background:#111;padding:12px;box-shadow:0 0 0 2px #2b2b30 inset,0 50px 90px -30px rgba(20,16,50,.55),0 14px 30px -14px rgba(20,16,50,.35)}
.u-phone__s{width:100%;height:100%;border-radius:44px;overflow:hidden;background:#fff;position:relative}.u-notch{position:absolute;top:22px;left:50%;width:110px;height:32px;margin-left:-55px;border-radius:20px;background:#000}
.u-status{height:50px;display:flex;align-items:center;justify-content:space-between;padding:0 30px;font-size:15px}.u-status i{width:60px;height:12px;border-radius:4px;background:linear-gradient(90deg,var(--ink) 0 70%,transparent 70%);opacity:.8}
.u-phead{display:flex;align-items:center;gap:10px;padding:8px 20px 12px;font-size:19px}.u-phead svg{width:22px}.u-phead small{margin-left:auto;color:var(--ink-2);font-size:13px}
.u-tabbar{position:absolute;left:0;right:0;bottom:0;height:78px;border-top:1px solid var(--ink-3);background:#fff;display:flex;justify-content:space-around;padding-top:10px;font-size:11px;color:var(--ink-2)}.u-tabbar span{display:flex;flex-direction:column;align-items:center;gap:4px}.u-tabbar svg{width:24px}.u-tabbar .is-on{color:var(--acc)}
.u-nav{height:84px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;padding:0 28px;gap:20px;font-size:19px}
.u-logo{display:flex;align-items:center;gap:14px}.u-efl{display:block;width:34px;height:34px}
.u-prod{display:flex;align-items:center;gap:10px;font-size:16px;line-height:1.1;color:#4b5563;padding-left:14px;border-left:1px solid #d1d5db}.u-prod i{width:30px;height:30px;border-radius:50% 50% 8px 8px;background:linear-gradient(160deg,#5ac8e8,#2a86cf)}
.u-nav__items{display:flex;gap:40px;margin-left:24px;height:100%;color:#4b5563}.u-nav__items span{display:flex;align-items:center;gap:6px;position:relative}.u-nav__items svg{width:16px}
.u-nav__items .is-on{color:var(--acc)}.u-nav__items .is-on:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:4px;border-radius:3px 3px 0 0;background:var(--acc)}
.u-search{margin-left:auto;width:360px;height:44px;border:1.5px solid #6b7280;border-radius:24px;display:flex;align-items:center;gap:10px;padding:0 16px;color:#6b7280;font-size:17px}.u-search svg{width:20px}
.u-ib{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#374151;position:relative;flex:none}.u-ib svg{width:22px}.u-ib em{position:absolute;top:4px;right:-6px;font:600 12px Figtree;font-style:normal;background:#bff0fb;color:#0e5e7a;border-radius:6px;padding:1px 5px}
.u-cop{display:inline-block;width:26px;height:26px;border-radius:50% 50% 50% 8px;border:5px solid #2c2f7a;box-sizing:border-box;flex:none}.u-cop.is-btn{width:44px;height:44px;border:0;background:radial-gradient(circle,#2c2f7a 0 7px,transparent 8px),linear-gradient(135deg,#c9d6ff,#e9d7ff);border-radius:50%}.u-cop.is-sm{width:24px;height:24px;border-width:4px}
.u-av{width:var(--s);height:var(--s);border-radius:50%;display:inline-grid;place-items:center;color:#fff;font-weight:600;font-size:calc(var(--s)*.36);flex:none}
.u-body{position:relative}.b{position:relative}.b+.b{margin-top:22px}.u-grid>.b,.u-stack>.b{margin-top:0}.u-grid{display:grid}.u-stack{display:flex;flex-direction:column}
.u-crumb{font-size:15px;margin-bottom:10px}.u-h1{font-size:40px;font-weight:600;margin:0;letter-spacing:-.01em;display:flex;align-items:center;gap:10px}.u-sub{font-size:16px;color:var(--ink-2);margin:10px 0 0}.u-dot{font-size:24px}
.u-tag{display:inline-block;font-size:15px;font-weight:500;padding:3px 8px;border-radius:5px;letter-spacing:0;white-space:nowrap}.u-h1 .u-tag{font-size:20px;padding:4px 10px}
.u-p{font-size:16px;margin:0;color:var(--ink-2);line-height:1.5}.u-title{display:flex;justify-content:space-between;align-items:center}.u-title h3{font-size:22px;font-weight:500;margin:0}.u-title a{color:var(--acc);font-size:19px}
.u-tabs{display:flex;gap:30px;overflow:hidden;border-bottom:1.5px solid var(--ink-3);font-size:18px;color:var(--ink-2)}.u-tabs span{white-space:nowrap;padding-bottom:12px;display:flex;align-items:center;gap:8px}.u-tabs em{font-style:normal;font-size:14px;background:#e5e7eb;color:#374151;border-radius:5px;padding:0 6px}
.u-tabs .is-on{color:var(--acc);box-shadow:inset 0 -3px var(--acc)}.u-tabs.is-pill{border:0;gap:6px;background:var(--bg-2);border-radius:30px;padding:6px;display:inline-flex}.u-tabs.is-pill span{padding:8px 18px;border-radius:24px}.u-tabs.is-pill .is-on{box-shadow:none;background:var(--acc-soft);outline:1.5px solid var(--acc)}
.u-steps{display:flex;align-items:center;gap:0}.u-step{display:flex;align-items:center;gap:12px;font-size:17px}.u-step>span{width:44px;height:44px;border-radius:50%;border:1.5px solid var(--acc);display:grid;place-items:center;color:var(--acc);font-size:18px;flex:none}.u-step>span svg{width:18px}
.u-step.is-on>span{background:var(--acc-soft);border-width:2px}.u-step.is-done>span{background:var(--acc);color:#fff}.u-step b{font-weight:500;display:block}.u-step small{color:var(--ink-2);font-size:14px}.u-step__ln{flex:1;height:1.5px;background:var(--acc);margin:0 14px;min-width:20px}
.u-card{background:#fff;border:1.5px solid var(--ink-3);border-radius:var(--radius);padding:26px 28px}.u-card.is-flat{border:0}.u-card__h{display:flex;align-items:center;gap:8px;margin-bottom:16px}.u-card__h h3{font-size:22px;font-weight:500;margin:0;flex:1}.u-card__h a{color:var(--acc);font-size:16px}.u-card__h .u-ib{background:var(--acc-soft);color:var(--acc);width:36px;height:36px}.u-card__h .u-ib+.u-ib{background:none;color:var(--ink-2)}.u-card__h .u-ib svg{width:18px}
.u-kv{display:grid;grid-template-columns:42% 1fr;gap:12px 10px;margin:0;font-size:16px}.u-kv dt{color:var(--ink-2)}.u-kv dd{margin:0}.u-kv ul{margin:0;padding-left:18px}
.u-opt{display:flex;align-items:center;gap:26px;border:1.5px solid var(--ink-3);border-radius:22px;padding:26px 30px}.u-opt__ic{color:#2f8a6e;width:44px}.u-opt__ic svg{width:44px}.u-opt h3{font-size:26px;font-weight:500;margin:0 0 8px}.u-opt p{margin:0;font-size:17px;color:#374151;max-width:560px}.u-opt .u-btn{margin-left:auto}
.u-btn{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 18px;border-radius:24px;font-size:17px;font-weight:500;white-space:nowrap;box-sizing:border-box}.u-btn svg{width:18px}.u-btn.is-out{border:1.5px solid var(--acc-2);color:var(--acc)}.u-btn.is-pri{background:#b8eefb;color:#0e4f6b}.u-btn.is-ghost{background:var(--bg-2)}.u-btn.is-sm{height:32px;font-size:15px;padding:0 12px}
.t-rl .u-btn.is-pri{background:var(--acc);color:#fff}.u-btns{display:flex;gap:10px}
.u-stat{text-align:center;padding:22px;border-radius:var(--radius);background:#fff;overflow:hidden}.u-stat small{display:block;font-size:16px}.u-stat b{display:block;font-size:30px;font-weight:500;margin-top:8px}
.u-logos{text-align:center;padding:22px;border-radius:var(--radius);background:#fff}.u-logos small{font-size:16px}.u-logos div{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:18px}.u-logos span{font-size:21px;font-weight:700;color:#3a3f4a;letter-spacing:-.02em}
.u-field{display:block}.u-field>span:first-child{display:block;font-size:17px;margin-bottom:10px}.u-input{display:flex;align-items:center;justify-content:space-between;height:52px;border:1.5px solid #c9ccd2;border-radius:12px;padding:0 16px;font-size:19px}.u-input svg{width:18px}
.u-slist{display:flex;flex-direction:column;background:var(--bg-2);padding:20px 0}.u-sli{padding:22px 40px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}.u-sli.is-on{background:#fff;border-radius:22px 0 0 22px;margin-left:30px;padding-left:28px}.u-sli b{font-size:21px;font-weight:500}.u-sli small{font-size:15px;color:var(--ink-2)}.u-sli em{font-style:normal;font-size:15px;color:#8a5a00;display:flex;gap:6px;align-items:center}.u-sli em svg{width:16px}
.u-people h3{font-size:26px;font-weight:500;margin:0 0 16px}.u-people>.u-tag{margin-left:68px;margin-bottom:6px}.u-person{display:flex;align-items:center;gap:16px;padding:12px 0;position:relative}.u-person b{font-size:19px;font-weight:500;display:block}.u-person small{font-size:15px;color:var(--ink-2)}
.u-chk{width:32px;height:32px;border-radius:50%;background:#c4f1fb;color:#0e6d89;display:grid;place-items:center;flex:none}.u-chk svg{width:16px}.u-chk.is-open{background:#fff;border:2px solid var(--acc-2);box-sizing:border-box}
.u-goal{border:1.5px solid var(--ink-3);border-radius:16px;padding:18px}.u-goal>small{font-size:15px}.u-goal__row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:10px}.u-goal__row b{font-size:30px;font-weight:500;margin-right:8px}.u-goal__row small{display:block;font-size:13px;margin-top:6px;color:var(--ink-2)}
.u-bars{display:flex;align-items:flex-end;gap:8px}.u-bars i{width:12px;border-radius:2px;transform-origin:50% 100%;background:var(--acc)}.u-goal__m{display:flex;justify-content:flex-end;gap:13px;font-size:12px;color:var(--ink-2);margin-top:6px;padding-right:1px}.u-goal__m i{font-style:normal;width:7px;text-align:center}
.u-tasks{background:linear-gradient(90deg,#e9fbfd,#f3f0ff);border-radius:20px;padding:20px}.u-tasks__h{display:flex;justify-content:space-between;font-size:22px;margin-bottom:16px}.u-tasks__h b{font-weight:500}.u-tasks__h svg{width:20px;transform:rotate(180deg)}.u-tasks__row{display:grid;grid-template-columns:1fr 1fr 1fr 140px;gap:16px}
.u-task{background:#fff;border:1.5px solid var(--ink-3);border-radius:10px;padding:16px;font-size:16px}.u-task span{display:flex;justify-content:space-between;gap:6px}.u-task span svg{width:18px;flex:none}.u-task a{display:inline-block;margin-top:14px;background:#e3f7fb;color:#0e4f6b;border-radius:14px;padding:3px 10px;font-size:14px}.u-task.is-all{display:grid;place-items:center;color:var(--acc);font-size:18px;border:0}
.u-filters{display:flex;gap:12px;align-items:center}.u-filters span{display:flex;align-items:center;gap:8px;background:var(--bg-2);border-radius:20px;padding:8px 16px;font-size:16px}.u-filters svg{width:16px}.u-filters .is-on{background:#c6f3e7;color:#0f6b52}.u-filters .u-sp{background:none;padding:0}.u-filters small{font-size:15px;color:var(--ink-2)}.u-sp{flex:1}
.u-table{width:100%;border-collapse:collapse;font-size:16px}.u-table th{font-weight:500;font-size:14px;text-align:left;padding:12px 10px;border-bottom:1px solid var(--ink-3);color:var(--ink)}.u-table td{padding:14px 10px;border-bottom:1px solid #f0f1f3;vertical-align:middle}
.u-cb{display:block;width:20px;height:20px;border:2px solid #4b5563;border-radius:3px}.u-pc{display:flex;gap:12px;align-items:center}.u-pc b{font-weight:500;display:block}.u-pc small{color:var(--ink-2);font-size:14px}.u-bc{display:flex;gap:14px;align-items:center}.u-bc b{font-weight:400;font-size:18px}.u-bc .u-bars{gap:5px}.u-bc .u-bars i{width:9px}
.u-dots{display:flex;gap:3px}.u-dots i{width:14px;height:14px;border-radius:50%;border:2px solid #1d7ed1;box-sizing:border-box}.u-dots i.is-on{background:#1d7ed1}
.u-chip{display:inline-block;background:#eceef1;border-radius:4px;padding:2px 7px;font-size:13px;margin-right:6px}.u-score{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;background:conic-gradient(#21a67a calc(var(--v)*10%),#e5e7eb 0);font-weight:600;font-size:15px;position:relative}
.u-tl__i{display:flex;gap:16px;padding:10px 0;position:relative}.u-tl__i>span{width:22px;height:22px;border-radius:50%;border:2px solid var(--acc-2);flex:none;box-sizing:border-box;background:radial-gradient(circle,#fff 0 4px,var(--acc-2) 4.5px 5.5px,#fff 6px)}.u-tl__i:not(:last-child)>span:after{content:"";position:absolute;left:10px;top:34px;bottom:-8px;border-left:1.5px dashed #9fb6c4}
.u-tl__i b{font-weight:500;font-size:16px;display:block}.u-tl__i small{display:block;font-size:14px;color:var(--ink-2)}.u-tl .u-btn{margin:10px 0}
.u-ring{text-align:left}.u-ring small{font-size:15px}.u-ring svg{width:200px;margin:20px auto;color:var(--ink)}
.u-todo{background:#e9fbfd;border-radius:16px;padding:18px}.u-todo>b{font-weight:500;font-size:16px;display:block;padding-bottom:12px;border-bottom:1.5px dashed #9cd6e3}.u-todo__i{display:flex;gap:14px;align-items:center;padding:14px 0;border-bottom:1px solid #cdeef5}.u-todo__i svg{width:20px;flex:none}.u-todo__i div{flex:1}.u-todo__i span{display:block;font-size:15px}.u-todo__i small{font-size:13px;color:var(--ink-2)}
.u-chat{display:flex;flex-direction:column;height:100%;background:#fff}.u-chat__h{display:flex;align-items:center;gap:14px;padding:22px 24px;background:linear-gradient(90deg,#e8f0ff,#f6efff);font-size:24px}.u-chat__h b{font-weight:500;flex:1}.u-chat__h svg{width:24px}
.u-chat__b{flex:1;padding:18px 22px;display:flex;flex-direction:column;gap:20px}.u-msg{display:flex;gap:12px;align-items:flex-start}.u-msg p{margin:0;font-size:17px;line-height:1.45}.u-msg small{font-size:13px;color:var(--ink-2);display:block;margin-top:6px}.u-msg.is-ai p{color:#4b5563}
.u-msg.is-bot>div{background:var(--bg-2);border:1px solid var(--ink-3);border-radius:18px;padding:14px 18px;max-width:78%}.u-msg.is-user{flex-direction:row-reverse}.u-msg.is-user>div{background:var(--acc-soft);border-radius:18px;padding:12px 16px;max-width:78%}.u-msg.is-user p{color:var(--ink)}
.u-mcard{border:1.5px solid var(--ink-3);border-radius:22px;padding:18px;margin-top:14px;margin-left:-36px}.u-mcard>b{font-size:20px;font-weight:500}.u-warn{color:#7a4f00!important;font-size:14px!important;margin:6px 0 4px!important}
.u-mi{display:flex;gap:14px;margin-top:18px}.u-mi__ic{width:40px;height:40px;border-radius:50%;background:#f1f2f4;display:grid;place-items:center;flex:none;color:#4b5563}.u-mi__ic svg{width:20px}.u-mi__ic.is-bad{background:#fde2e2;color:#c53030}.u-mi b{font-size:19px;font-weight:500;display:block}.u-mi small{font-size:14px;margin:2px 0 10px}
.u-mopts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.u-mopts span{border:1.5px solid var(--acc-2);border-radius:18px;padding:6px 12px;font-size:14px;color:var(--acc)}.u-mopts .is-on{background:var(--acc-soft)}
.u-sugg{display:flex;gap:10px;padding:0 20px 12px;flex-wrap:wrap}.u-sugg span{border:1.5px solid #5b5fc7;border-radius:20px;padding:7px 14px;font-size:15px;color:#2c2f7a}
.u-chat__in{margin:0 18px 18px;display:flex;align-items:center;gap:10px;border-radius:24px;background:linear-gradient(90deg,#eef4ff,#f7f0ff);padding:10px 10px 10px 18px;font-size:16px;color:#4b5563}.u-chat__in span{flex:1}.u-chat__in i{width:38px;height:38px;border-radius:50%;background:#bdeefb;display:grid;place-items:center;color:#1d2b6b}.u-chat__in svg{width:18px}
.u-footbar{display:flex;align-items:center;gap:20px;border-top:1px solid var(--ink-3);padding:14px 0 0}.u-footbar small{display:flex;gap:6px;align-items:center;font-size:16px;color:var(--ink-2)}.u-footbar small svg{width:16px}
.u-pager{display:flex;gap:8px}.u-pager i{width:38px;height:38px;border-radius:6px;background:var(--bg-2);display:grid;place-items:center;font-style:normal}.u-pager i.is-on{background:#c4f1fb;outline:1.5px solid #2bb4d4}.u-pager svg{width:16px}
.u-banner{position:relative;border-radius:0;overflow:hidden;margin:-32px -48px 0}.u-banner i{position:absolute;border-radius:12px}.u-banner .a1{width:90px;height:80px;background:#8fe0c9;left:58%;top:40%}.u-banner .a2{width:80px;height:72px;background:#a9b2f5;left:68%;top:22%}.u-banner .a3{width:360px;height:260px;right:-60px;top:30px;border-radius:50%;background:#3d8f74}
.u-prog__t{display:flex;justify-content:space-between;font-size:15px;margin-bottom:8px}.u-bar{height:8px;border-radius:5px;background:var(--acc-soft);overflow:hidden}.u-bar__f{display:block;height:100%;background:var(--acc);border-radius:5px;transform-origin:0 50%}
.u-list{display:flex;flex-direction:column;gap:10px}.u-li{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid var(--ink-3);border-radius:14px;padding:12px 14px}.u-li>div{flex:1}.u-li b{font-weight:600;font-size:15px;display:block}.u-li small{font-size:13px;color:var(--ink-2)}.u-li__ic{width:40px;height:40px;border-radius:12px;background:var(--acc-soft);color:var(--acc);display:grid;place-items:center;flex:none}.u-li__ic svg{width:20px}.u-li__r{font-weight:600;color:var(--acc);font-size:15px}
.u-dim{position:absolute;inset:0;background:rgba(17,24,39,.38);z-index:5}.u-modal{position:absolute;z-index:6;background:#fff;border-radius:20px;padding:28px;box-shadow:0 30px 80px rgba(0,0,0,.3)}.u-modal__h{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}.u-modal__h h3{margin:0;font-size:24px;font-weight:500}.u-modal__h svg{width:24px}
.u-panel{position:absolute;top:0;right:0;bottom:0;z-index:6;background:#fff;box-shadow:-20px 0 60px rgba(0,0,0,.18);display:flex;flex-direction:column}.u-panel>.b{margin:0;flex:1;display:flex;flex-direction:column}.u-panel .u-chat{flex:1}
.u-float{background:#fff;border-radius:20px;padding:22px;box-sizing:border-box;box-shadow:0 0 0 1px rgba(15,23,42,.06),0 30px 60px -18px rgba(15,23,42,.35),0 8px 18px -8px rgba(15,23,42,.18)}
.u-float .u-chat{border-radius:20px;overflow:hidden}.u-float .u-chat__h{border-radius:0}
.u-badge{display:inline-flex;align-items:center;gap:14px;background:#fff;border-radius:18px;padding:14px 20px 14px 14px;box-shadow:0 20px 40px -14px rgba(15,23,42,.35),0 0 0 1px rgba(15,23,42,.05);white-space:nowrap}.u-badge>span{width:44px;height:44px;border-radius:12px;background:var(--acc-soft);color:var(--acc);display:grid;place-items:center}.u-badge>span svg{width:22px}.u-badge b{display:block;font-size:24px;font-weight:600}.u-badge small{font-size:14px;color:var(--ink-2)}
.u-scorecard{color:#fff;border-radius:22px;padding:22px;position:relative;overflow:hidden}.u-scorecard small{font-size:14px;opacity:.85}.u-scorecard>div:first-of-type{display:flex;align-items:baseline;gap:6px;margin-top:6px}.u-scorecard b{font-size:54px;font-weight:700;letter-spacing:-.03em}.u-scorecard span{font-size:18px;opacity:.8}.u-scorecard em{position:absolute;right:18px;top:18px;font-style:normal;background:rgba(255,255,255,.2);border-radius:12px;padding:4px 10px;font-size:13px}
.u-scorecard__bar{height:8px;border-radius:5px;background:rgba(255,255,255,.25);margin-top:14px;overflow:hidden}.u-scorecard__bar i{display:block;height:100%;background:#ffd36b;border-radius:5px;transform-origin:0 50%}.u-scorecard p{margin:12px 0 0;font-size:13px;opacity:.9}
.u-q__top{display:flex;justify-content:space-between;font-size:14px;color:var(--ink-2)}.u-q__t{display:flex;gap:6px;align-items:center;color:var(--acc-2);font-weight:600}.u-q__t svg{width:16px}.u-q__bar{height:6px;background:var(--ink-3);border-radius:4px;margin:10px 0 18px;overflow:hidden}.u-q__bar i{display:block;height:100%;background:var(--acc);transform-origin:0 50%}
.u-q h3{font-size:19px;font-weight:600;line-height:1.4;margin:0 0 16px}.u-q__o{display:flex;gap:12px;align-items:center;border:1.5px solid var(--ink-3);border-radius:14px;padding:13px 14px;font-size:15px;margin-bottom:10px}.u-q__o span{width:28px;height:28px;border-radius:8px;background:var(--bg-2);display:grid;place-items:center;font-weight:600;font-size:13px;flex:none}.u-q__o.is-on{border-color:var(--acc);background:var(--acc-soft)}.u-q__o.is-on span{background:var(--acc);color:#fff}
.u-course{display:flex;gap:14px;align-items:center;background:#fff;border:1px solid var(--ink-3);border-radius:16px;padding:12px}.u-course__art{width:76px;height:76px;border-radius:12px;display:grid;place-items:center;color:var(--acc);position:relative;flex:none}.u-course__art svg{width:30px}.u-course__art em{position:absolute;bottom:-6px;font-style:normal;font-size:10px;font-weight:700;background:var(--acc-2);color:#fff;border-radius:6px;padding:2px 6px}.u-course>div:last-child{flex:1}.u-course b{font-size:15px;display:block}.u-course small{font-size:12px;color:var(--ink-2);display:block;margin:4px 0 8px}
.u-cert{border-radius:22px;padding:24px;text-align:center;background:linear-gradient(160deg,#fff7ec,#f1edff);border:1px solid #efe4d2}.u-cert__ic{display:inline-grid;place-items:center;width:58px;height:58px;border-radius:50%;background:#ffd36b;color:#6b4300}.u-cert__ic svg{width:28px}.u-cert small{display:block;margin-top:12px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}.u-cert b{display:block;font-size:24px;margin:6px 0}.u-cert p{font-size:14px;color:var(--ink-2);margin:0}.u-cert__f{display:flex;justify-content:space-between;margin-top:18px;font-size:12px;color:var(--ink-2);border-top:1px dashed #d9cdb8;padding-top:12px}
.u-sw{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.u-sw i{display:block;height:70px;border-radius:12px}.u-sw b{display:block;font-size:14px;margin-top:8px}.u-sw small{font-size:12px;color:var(--ink-2)}
.u-ts div{display:flex;align-items:baseline;justify-content:space-between;border-bottom:1px solid var(--ink-3);padding:8px 0}.u-ts small{font-size:12px;color:var(--ink-2)}
`;
