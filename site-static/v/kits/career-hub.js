// Career Hub kit: the product UI rebuilt as HTML/CSS (no screenshots).
// Every text, colour and count comes from the layer's props, so it can be changed in the scene JSON or the editor.
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4" stroke-linecap="round"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="currentColor"><g>' + [5, 12, 19].flatMap((x) => [5, 12, 19].map((y) => `<circle cx="${x}" cy="${y}" r="2"/>`)).join('') + '</g></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="m12 12 7-7" stroke-linecap="round"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 18h6v2H9zM12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 4h6a2 2 0 0 1 2 2v1h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h3V6a2 2 0 0 1 2-2zm0 3h6V6H9z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M12 7v10M7 12h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 15a8 8 0 0 1 15-4M19 5v6h-6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 5 5 9-10" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4z" stroke-linejoin="round"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6l9-3 2 6-9 3zM9 13l9-3 3 9-9 3z" opacity=".9"/></svg>',
  cap: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4 1 9l11 5 9-4v6h2V9zM5 13v4c2 2 4.5 3 7 3s5-1 7-3v-4l-7 3z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17 17 7M9 7h8v8" stroke-linecap="round"/></svg>',
};
const TONES = ['#f3c9b0', '#c9d8f5', '#d8c7ef', '#bfe6d6', '#f6d79a', '#f2b9c6'];
// people are drawn as initials (placeholder data, no photos)
const av = (name, i = 0, size = 40) => {
  const ini = String(name || '?').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return `<span class="ch-av" style="--s:${size}px;background:${TONES[i % TONES.length]}">${esc(ini)}</span>`;
};
const logo = (p) => `<span class="ch-logo"><svg viewBox="0 0 32 32" fill="none" stroke="${p.brand || '#1d9bd7'}" stroke-width="3.4" stroke-linecap="round"><path d="M10 22a6 6 0 1 1 6-6v-4a6 6 0 1 1 6 6h-6"/></svg><i></i><b class="ch-bldg"></b>${esc(p.product || 'Career Hub')}</span>`;

function nav(p, items, active) {
  return `<div class="ch-nav">${logo(p)}<div class="ch-nav__items">${items.map((t, i) => `<span class="${i === active ? 'is-on' : ''}">${esc(t.replace('>', ''))}${t.includes('>') ? I.chev : ''}</span>`).join('')}</div>
  <div class="ch-nav__right"><span class="ch-ib">${I.search}</span><span class="ch-ib ch-bell">${I.bell}<em>${esc(p.notifications ?? 8)}</em></span><span class="ch-ib">${I.grid}</span>${av(p.user || 'Jamie Ross', 0, 44)}</div></div>`;
}

// ---------------- screens ----------------
function navigator(p) {
  const rows = p.rows || [];
  const rowH = 424;
  return `<div class="ch-scr" style="--accent:${p.accent || '#1d71b8'}">
  ${nav(p, ['Home', 'Marketplace>', 'My career>', 'Team>', 'Resources>'], 2)}
  <div class="ch-head"><h1>${esc(p.title || 'Career Navigator')}</h1>
    <svg class="ch-wave" viewBox="0 0 1080 230" preserveAspectRatio="none"><defs><linearGradient id="chg" x1="0" x2="1"><stop offset="0" stop-color="${p.wave1 || '#e0703f'}"/><stop offset=".55" stop-color="${p.wave2 || '#d55279'}"/><stop offset="1" stop-color="${p.wave3 || '#8f4f96'}"/></linearGradient></defs>
    <path d="M60 0H1080V230H0C40 190 70 150 50 110 30 70 120 40 60 0Z" fill="url(#chg)"/><path class="ch-wave__s" d="M260 0c60 60-20 120 40 230M520 0c-40 80 60 140 0 230M800 0c50 70-30 150 30 230" stroke="rgba(255,255,255,.12)" stroke-width="60" fill="none"/></svg></div>
  <div class="ch-tools"><span class="ch-input">${I.search}${esc(p.searchPlaceholder || 'Search Roles...')}</span><span class="ch-sp"></span>
    <span class="ch-pill ch-pill--grey">${esc(p.view || 'View: Recommendations')}${I.chev}</span><span class="ch-div"></span>
    <span class="ch-pill ch-pill--out ch-interests">${I.target}${esc(p.interestsLabel || 'My career interests')}</span>
    <span class="ch-pill ch-pill--out">${I.bulb}${esc(p.spotlightLabel || 'Spotlight roles')}</span></div>
  <div class="ch-tree">
    <div class="ch-me">${av(p.user || 'Jamie Ross', 1, 110)}<b>${esc(p.currentRole || 'User Experience Designer')}</b><small>${esc(p.currentYears || '3 years in')}</small><em>Current Role</em></div>
    <svg class="ch-trunk" width="120" height="${rowH * rows.length}"><path class="ch-path" pathLength="1" d="M0 60 H40 q36 0 36 36 V${rowH * (rows.length - 1) + 60 - 36} q0 36 36 36 H120" stroke="${rows[1]?.color || '#5b5fc7'}"/><path class="ch-path" pathLength="1" d="M0 60H120" stroke="${rows[0]?.color || '#2e7bd6'}"/></svg>
    ${rows.map((r, i) => `<div class="ch-row ch-row${i + 1}" style="top:${i * rowH}px;--c:${r.color || '#2e7bd6'}">
      <span class="ch-tag">${I.spark}${esc(r.label)}</span>
      <div class="ch-card ch-card--a">${(r.badges || []).map((b) => `<span class="ch-badge ch-badge--${b === 'Spotlight role' ? 'spot' : 'next'}">${b === 'Spotlight role' ? I.bulb : I.next}${esc(b)}</span>`).join('')}
        <span class="ch-ic">${I.target}</span><h3>${esc(r.role)}</h3><small>${esc(r.years)}</small>
        <div class="ch-people"><span class="ch-stack">${(r.people || []).map((n, k) => av(n, k + i * 2, 52)).join('')}<span class="ch-more">+${esc(r.more ?? 12)}</span></span><p>${esc(r.peopleText)}</p></div>
        <div class="ch-foot"><span>${I.bolt}${esc(r.skills)}</span><a>${I.bag}${esc(r.jobs)}</a></div></div>
      <svg class="ch-link" viewBox="0 0 520 20" preserveAspectRatio="none"><path class="ch-path" pathLength="1" d="M0 10H520" stroke="${r.color || '#2e7bd6'}"/></svg>
      ${(r.mids || []).map((m, k) => `<span class="ch-mid" style="left:${577 + k * 146}px">${I.plus}<b>${esc(m)}</b></span>`).join('')}
      <div class="ch-card ch-card--b"><span class="ch-ic">${I.target}</span><h3>${esc(r.end)}</h3><small>${esc(r.endYears)}</small>
        <div class="ch-people">${av(r.endPerson, i + 3, 52)}<p>${esc(r.endText)}</p></div><div class="ch-foot"><span></span><a>${I.bag}${esc(r.endJobs)}</a></div></div>
    </div>`).join('')}
  </div></div>`;
}

function home(p) {
  const tabs = p.tabs || ['All', 'Career opportunity', 'Build skills'];
  const jobs = p.jobs || [];
  return `<div class="ch-scr ch-home">
  ${nav(p, ['Home', 'Career planner', 'Goals', 'Opportunities>', 'People', 'Team'], 0)}
  <div class="ch-hello"><h1>${esc(p.greeting || 'Good morning, Jamie!')}</h1><svg class="ch-geo" viewBox="0 0 900 230"><path d="M0 70 130 0h180v230H0z" fill="${p.geo1 || '#3d4cf5'}"/><path d="M130 0h180v150L130 230z" fill="${p.geo2 || '#ec7193'}"/><path d="M310 0h170l-90 60z" fill="#c44c97"/><path d="M310 0h170v180L310 120z" fill="${p.geo1 || '#3d4cf5'}"/><path d="M540 0h140l120 60V0z" fill="${p.geo2 || '#ec7193'}"/><path d="M680 0h120v230H680z" fill="${p.geo1 || '#3d4cf5'}"/><path d="M800 0h100v200L800 140z" fill="${p.geo2 || '#ec7193'}"/></svg></div>
  <div class="ch-body">
    <div class="ch-side">${[['Home', I.home, 1], ['Saved', I.book], ['My activities', I.check, 0, 8], ['Team culture', I.spark, 0, 8]].map(([t, ic, on, n]) => `<span class="${on ? 'is-on' : ''}">${ic}${t}${n ? `<em>${n}</em>` : ''}</span>`).join('')}</div>
    <div class="ch-main">
      <div class="ch-tabs">${tabs.map((t, i) => `<span class="ch-tab ch-tab${i}">${[I.cards, I.bag, I.cap][i] || ''}${esc(t)}</span>`).join('')}<span class="ch-tab__hl"></span></div>
      <div class="ch-recs"><div class="ch-recs__h"><h2>${esc(p.recsTitle || 'Job recommendations')}</h2><span class="ch-see">${esc(p.seeAll || 'See all jobs')}</span></div>
        <div class="ch-jobs">${jobs.map((j, i) => `<div class="ch-job ch-job${i}${j.spotlight ? ' is-spot' : ''}"><div class="ch-job__top">${j.spotlight ? `<span class="ch-spot">${esc(p.spotlightTag || 'Spotlight Role')}</span>` : ''}<span class="ch-job__ic">${I.book}${I.dots}</span><h3>${esc(j.title)}</h3><small>${esc(j.meta)}</small></div>
          <div class="ch-skills">${(j.skills || []).map((s) => `<span>${I.check}${esc(s)}</span>`).join('')}</div><div class="ch-match ch-match--${j.match === 'Strong Match' ? 'strong' : 'good'}"><i></i>${esc(j.match)}</div></div>`).join('')}</div>
        <p class="ch-note">${esc(p.note || 'Keep your recommendations relevant.')} <a>${esc(p.noteLink || 'Manage goals')}</a></p></div>
    </div>
    <div class="ch-rail"><div class="ch-panel"><h4>${I.spark}${esc(p.tasksTitle || 'Tasks')}<i>${I.arrow}</i></h4>
      <div class="ch-task"><b>${esc(p.task1 || 'Complete your profile')}</b><div class="ch-task__m"><span><span class="ch-pct">${esc(p.progress ?? 53)}</span>% completed</span><span>${esc(p.task1When || '4 days ago')}</span></div><div class="ch-bar"><span class="ch-bar__fill" style="width:${p.progress ?? 53}%"></span></div></div>
      <div class="ch-task"><b>${esc(p.task2 || 'Complete your skills and interests')}</b><div class="ch-task__m"><span>${esc(p.task2When || 'Complete by 25 Oct')}</span></div></div>
      <div class="ch-task"><b>${esc(p.task3 || 'Get your mobile app')}</b></div></div>
      <div class="ch-panel"><h4><span class="ch-gcal">31</span>${esc(p.calTitle || 'Google calendar')}<i>${I.arrow}</i></h4>
      ${(p.events || []).map((e, i) => `<div class="ch-ev ch-ev${i}" style="background:${e.color}"><b>${esc(e.title)}</b><span>${esc(e.time)}</span></div>`).join('')}</div></div>
  </div></div>`;
}

function browser(p) {
  const S = { navigator, home }[p.screen] || navigator;
  const zoom = p.zoom ?? 0.8, sw = p.screenWidth || 1440;
  return `<div class="ch-browser" style="width:${sw * zoom}px;height:${p.height || 760}px">
    <div class="ch-chrome"><i></i><i></i><i></i><span>${esc(p.url || 'careerhub.eightfold.ai')}</span></div>
    <div class="ch-view"><div class="ch-zoom" style="width:${sw}px;transform:scale(${zoom});--scroll:${p.scroll || 0}px">${S(p)}</div></div>
    ${p.dim ? '<div class="ch-dim"></div>' : ''}</div>`;
}

// floating, real-size pieces of the product
function roleCard(p) {
  return `<div class="ch-float ch-rc" style="width:${p.width || 400}px"><div>${(p.badges || ['Next role']).map((b) => `<span class="ch-badge ch-badge--${/spot/i.test(b) ? 'spot' : 'next'}">${/spot/i.test(b) ? I.bulb : I.next}${esc(b)}</span>`).join('')}</div>
    <h3>${esc(p.role || 'Senior User Experience Designer')}</h3><small>${esc(p.years || '1-2 years')}</small>
    <div class="ch-rc__fit"><span>${esc(p.fitLabel || 'Skill match')}</span><b>${esc(p.fit ?? 82)}%</b></div><div class="ch-bar"><span class="ch-bar__fill" style="width:${p.fit ?? 82}%"></span></div>
    <div class="ch-chips">${(p.skills || []).map((s, i) => `<span class="${i < (p.have ?? 2) ? 'is-have' : ''}">${i < (p.have ?? 2) ? I.check : ''}${esc(s)}</span>`).join('')}</div>
    <div class="ch-foot"><span>${I.bolt}${esc(p.footLeft || '7 relevant skills')}</span><a>${I.bag}${esc(p.footRight || '2 open jobs')}</a></div></div>`;
}
function interests(p) {
  return `<div class="ch-float ch-pop" style="width:${p.width || 360}px"><h4>${esc(p.title || 'My career interests')}</h4><small>${esc(p.sub || 'Pick what you want next')}</small>
    ${(p.items || []).map((it, i) => `<label class="ch-opt ch-opt${i}"><span class="ch-box${it.on ? ' is-on' : ''}">${I.check}</span>${esc(it.label)}</label>`).join('')}
    <span class="ch-btn">${esc(p.cta || 'Save interests')}</span></div>`;
}
function chip(p) {
  return `<span class="ch-chipf" style="background:${p.bg || '#fff'};color:${p.color || '#1f2533'}"><i style="background:${p.dot || '#22b07d'}"></i>${esc(p.text || 'Label')}</span>`;
}
function cursor(p) {
  return `<svg class="stv-cursor" style="--ring:${p.ring || 'rgba(59,108,245,.35)'}" viewBox="0 0 24 24"><path d="M4 2l16 9-7 1.6L9.6 20z" fill="${p.color || '#111'}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
}
function text(p) {
  return `<div style="font:${p.weight || 600} ${p.size || 40}px/1.15 Figtree,sans-serif;color:${p.color || '#111'};letter-spacing:-.02em">${esc(p.text || '')}</div>`;
}

export const COMPONENTS = { browser, roleCard, interests, chip, cursor, text };

export const CSS = `@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap');
.ch-browser{position:relative;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(15,23,42,.08),0 40px 80px -24px rgba(15,23,42,.35),0 12px 24px -12px rgba(15,23,42,.18)}
.ch-chrome{height:40px;background:#f4f5f7;border-bottom:1px solid #e6e8ec;display:flex;align-items:center;gap:8px;padding:0 16px}
.ch-chrome i{width:11px;height:11px;border-radius:50%;background:#dfe1e6}.ch-chrome i:nth-child(1){background:#ff6058}.ch-chrome i:nth-child(2){background:#ffbd2e}.ch-chrome i:nth-child(3){background:#28c941}
.ch-chrome span{margin:0 auto;transform:translateX(-30px);background:#fff;border-radius:8px;padding:5px 60px;font:500 13px Figtree,sans-serif;color:#5b6270;border:1px solid #e6e8ec}
.ch-view{position:absolute;top:40px;left:0;right:0;bottom:0;overflow:hidden}.ch-zoom{transform-origin:0 0;margin-top:calc(var(--scroll) * -1)}
.ch-dim{position:absolute;inset:40px 0 0;background:rgba(17,24,39,.32)}
.ch-scr{font-family:Figtree,system-ui,sans-serif;color:#1f2533;background:#fff;-webkit-font-smoothing:antialiased;position:relative}
.ch-scr svg{display:block}
.ch-nav{height:80px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;padding:0 24px;gap:40px;position:relative;z-index:2;background:#fff}
.ch-logo{display:flex;align-items:center;gap:12px;font-size:20px;color:#4b5563}.ch-logo svg{width:30px}.ch-logo i{width:1px;height:28px;background:#d1d5db}
.ch-bldg{width:28px;height:28px;border-radius:4px;background:linear-gradient(135deg,#46c3ea,#2c86cf 60%,#1f5fa8)}
.ch-nav__items{display:flex;gap:44px;font-size:21px;color:#4b5563;height:100%}.ch-nav__items span{display:flex;align-items:center;gap:6px;position:relative}.ch-nav__items svg{width:16px}
.ch-nav__items .is-on{color:var(--accent,#1d71b8)}.ch-nav__items .is-on:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:5px;border-radius:3px 3px 0 0;background:var(--accent,#1d71b8)}
.ch-nav__right{margin-left:auto;display:flex;align-items:center;gap:14px}.ch-ib{width:44px;height:44px;border-radius:50%;background:#f3f4f6;display:grid;place-items:center;color:#374151;position:relative}.ch-ib svg{width:22px}
.ch-bell em{position:absolute;top:2px;right:4px;background:#f87171;color:#fff;font:600 11px Figtree;font-style:normal;border-radius:9px;padding:1px 5px}
.ch-av{width:var(--s);height:var(--s);border-radius:50%;display:inline-grid;place-items:center;font-weight:700;font-size:calc(var(--s) * .36);color:#3b2f2f;box-shadow:0 0 0 3px #fff;flex:none}
.ch-head{height:230px;position:relative}.ch-head h1{position:absolute;left:24px;top:130px;margin:0;font-size:34px;font-weight:600;letter-spacing:-.01em}
.ch-wave{position:absolute;right:0;top:0;width:75%;height:230px}
.ch-tools{display:flex;align-items:center;gap:12px;padding:30px 24px 0}.ch-input{width:440px;height:50px;border:1.5px solid #6b7280;border-radius:26px;display:flex;align-items:center;gap:12px;padding:0 18px;color:#6b7280;font-size:20px}.ch-input svg{width:22px}
.ch-sp{flex:1}.ch-div{width:1px;height:40px;background:#d1d5db;margin:0 4px}
.ch-pill{height:50px;border-radius:26px;display:flex;align-items:center;gap:10px;padding:0 20px;font-size:21px;font-weight:500}.ch-pill svg{width:22px}
.ch-pill--grey{background:#e5e7eb;color:#374151}.ch-pill--out{border:1.5px solid #2a7fc1;color:#1d71b8}
.ch-tree{position:relative;height:870px;margin-top:70px}
.ch-me{position:absolute;left:38px;top:0;width:170px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px}.ch-me .ch-av{box-shadow:0 0 0 4px #1ba5c5,0 0 0 8px #fff}
.ch-me b{font-size:21px;font-weight:600;margin-top:22px;line-height:1.35}.ch-me small{font-size:18px;color:#6b7280;margin-top:6px}.ch-me em{font-style:normal;font-size:16px;font-weight:600;background:#e5e7eb;padding:4px 10px;border-radius:4px;margin-top:8px}
.ch-trunk{position:absolute;left:180px;top:0;overflow:visible}
.ch-path{fill:none;stroke-width:2.5;stroke-dasharray:1;stroke-dashoffset:0}
.ch-row{position:absolute;left:300px;right:0;height:300px;margin-top:-40px}
.ch-tag{position:absolute;left:0;top:-32px;display:inline-flex;gap:8px;align-items:center;background:var(--c);color:#fff;font-size:19px;font-weight:500;padding:5px 12px;border-radius:3px}.ch-tag svg{width:16px}
.ch-card{position:absolute;top:18px;width:430px;min-height:250px;background:#fff;border:1.5px solid #d9dce1;border-radius:20px;padding:20px;box-sizing:border-box}.ch-card--a{left:-4px}.ch-card--b{left:870px;width:460px}
.ch-badge{display:inline-flex;align-items:center;gap:6px;font-size:18px;font-weight:500;padding:4px 10px;border-radius:4px;margin-right:8px}.ch-badge svg{width:16px}
.ch-badge--next{background:#d8f5ea;color:#16704f}.ch-badge--spot{background:#fde8b6;color:#6b4e00}
.ch-ic{position:absolute;right:18px;top:16px;width:44px;height:44px;border-radius:50%;background:#f3f4f6;display:grid;place-items:center;color:#4b5563}.ch-ic svg{width:24px}
.ch-card h3{font-size:21px;font-weight:600;margin:16px 0 6px}.ch-card--b h3{margin-top:12px;padding-right:50px}.ch-card small{font-size:18px;color:#6b7280}
.ch-people{display:flex;align-items:center;gap:14px;margin:22px 0 18px}.ch-people p{margin:0;font-size:18px;line-height:1.5}.ch-stack{display:flex}.ch-stack .ch-av+.ch-av{margin-left:-8px}
.ch-more{width:52px;height:52px;border-radius:50%;background:#eef0f3;display:grid;place-items:center;font-size:22px;color:#4b5563;margin-left:-8px;box-shadow:0 0 0 3px #fff}
.ch-foot{display:flex;justify-content:space-between;border-top:1.5px solid #e5e7eb;padding-top:16px;font-size:18px}.ch-foot span,.ch-foot a{display:flex;align-items:center;gap:8px}.ch-foot svg{width:18px}.ch-foot a{color:#1d71b8;font-weight:500}
.ch-link{position:absolute;left:426px;top:58px;width:446px;height:20px}
.ch-mid{position:absolute;top:56px;width:120px;margin-left:-60px;display:flex;flex-direction:column;align-items:center;color:#1d4f8f;text-align:center}.ch-mid svg{width:22px;color:var(--c)}.ch-mid b{font-weight:500;font-size:18px;color:#2a72b8;margin-top:14px;line-height:1.5}
.ch-float{background:#fff;border-radius:18px;padding:22px;box-sizing:border-box;font-family:Figtree,sans-serif;color:#1f2533;box-shadow:0 0 0 1px rgba(15,23,42,.06),0 30px 60px -18px rgba(15,23,42,.35),0 8px 18px -8px rgba(15,23,42,.18)}
.ch-rc h3{font-size:21px;font-weight:600;margin:14px 0 4px}.ch-rc small{font-size:16px;color:#6b7280}
.ch-rc__fit{display:flex;justify-content:space-between;margin:16px 0 8px;font-size:15px;color:#4b5563}.ch-rc__fit b{color:#16704f;font-size:17px}
.ch-bar{height:8px;border-radius:5px;background:#d9f3fb;overflow:hidden}.ch-bar__fill{display:block;height:100%;background:linear-gradient(90deg,#0f7d8f,#18a3b8);border-radius:5px;transform-origin:0 50%}
.ch-chips{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.ch-chips span{display:inline-flex;align-items:center;gap:5px;font-size:14px;padding:5px 10px;border-radius:14px;background:#f3f4f6;color:#4b5563}.ch-chips svg{width:13px}.ch-chips .is-have{background:#e3f6ee;color:#16704f}
.ch-rc .ch-foot{font-size:15px;padding-top:12px}
.ch-pop h4{margin:0;font-size:20px;font-weight:600}.ch-pop small{display:block;font-size:15px;color:#6b7280;margin:4px 0 14px}
.ch-opt{display:flex;align-items:center;gap:12px;font-size:16px;padding:10px 12px;border-radius:10px;background:#f7f8fa;margin-bottom:8px}
.ch-box{width:22px;height:22px;border-radius:6px;border:1.5px solid #9ca3af;display:grid;place-items:center;color:transparent;flex:none}.ch-box svg{width:14px}.ch-box.is-on{background:#1d71b8;border-color:#1d71b8;color:#fff}
.ch-btn{display:block;text-align:center;margin-top:12px;background:#1d71b8;color:#fff;border-radius:22px;padding:11px;font-size:16px;font-weight:600}
.ch-chipf{display:inline-flex;align-items:center;gap:10px;font:600 17px Figtree,sans-serif;padding:11px 18px;border-radius:30px;white-space:nowrap;box-shadow:0 14px 30px -10px rgba(15,23,42,.3),0 0 0 1px rgba(15,23,42,.05)}.ch-chipf i{width:9px;height:9px;border-radius:50%}
.ch-hello{height:230px;position:relative}.ch-hello h1{position:absolute;left:48px;top:70px;margin:0;font-size:52px;font-weight:600;letter-spacing:-.02em}.ch-geo{position:absolute;right:0;top:0;width:50%;height:230px}
.ch-body{display:grid;grid-template-columns:230px minmax(0,1fr) 330px;gap:26px;padding:40px 30px 40px 36px}
.ch-side span{display:flex;align-items:center;gap:14px;font-size:19px;padding:14px 0}.ch-side svg{width:24px;color:#1f2533}.ch-side .is-on{color:#1d71b8}.ch-side .is-on svg{color:#1d71b8}.ch-side em{font-style:normal;font-size:13px;background:#e5e7eb;border-radius:9px;padding:1px 6px}
.ch-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;position:relative}
.ch-tab{position:relative;z-index:1;height:70px;border-radius:14px;border:1.5px solid #d9dce1;background:#f6f7f9;display:flex;align-items:center;justify-content:center;gap:12px;font-size:20px;color:#374151}.ch-tab svg{width:24px}
.ch-tab__hl{position:absolute;left:0;top:0;width:calc((100% - 44px)/3);height:70px;border-radius:14px;background:#aeeefc;border:1.5px solid #3cb9d6;box-sizing:border-box;z-index:2;mix-blend-mode:multiply}
.ch-recs{margin-top:34px;border-radius:16px;box-shadow:0 2px 14px rgba(15,23,42,.1);padding:26px 26px 18px;background:#fff;overflow:hidden}
.ch-recs__h{display:flex;justify-content:space-between;align-items:center}.ch-recs h2{font-size:24px;font-weight:600;margin:0}.ch-see{background:#bdf0fb;color:#0e5e7a;font-size:18px;font-weight:500;padding:6px 14px;border-radius:18px}
.ch-jobs{display:flex;gap:22px;margin-top:24px;width:max-content}
.ch-job{width:290px;border-radius:16px;border:1.5px solid #eceef1;padding:8px;box-sizing:border-box;background:#fff}.ch-job.is-spot{border-color:#d1d5db}
.ch-job__top{position:relative;height:250px;border-radius:12px;background:#f3f4f6;padding:16px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end}.is-spot .ch-job__top{background:#fefce8}
.ch-job__ic{position:absolute;right:12px;top:14px;display:flex;gap:10px}.ch-job__ic svg{width:20px;color:#4b5563}
.ch-spot{position:absolute;left:8px;top:6px;background:#fbf28c;font-size:16px;padding:4px 8px;border-radius:5px;color:#4a3d00}
.ch-job h3{font-size:27px;font-weight:500;margin:0 0 auto;padding-top:60px;line-height:1.25}.is-spot h3{color:#4e4a05}.ch-job small{font-size:15px;color:#4b5563}
.ch-skills{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:14px 8px 6px;font-size:15px;color:#4b5563}.ch-skills span{display:flex;gap:5px;align-items:center}.ch-skills svg{width:15px;color:#16865e}
.ch-match{display:flex;align-items:center;gap:10px;font-size:16px;padding:8px}.ch-match i{width:22px;height:22px;border-radius:50%;display:grid;place-items:center}.ch-match i:after{content:"";width:10px;height:10px;border-radius:50%}
.ch-match--strong i{background:#c9ecf7}.ch-match--strong i:after{background:#1d9bd7}.ch-match--good i{background:#fbeeb0}.ch-match--good i:after{background:#c9a400}
.ch-note{text-align:center;font-size:18px;color:#4b5563;margin:22px 0 4px}.ch-note a{color:#1d71b8}
.ch-panel{border:1.5px solid #e5e7eb;border-radius:18px;padding:20px;margin-bottom:22px}.ch-panel h4{display:flex;align-items:center;gap:12px;font-size:23px;font-weight:500;margin:0 0 16px}.ch-panel h4 svg{width:24px}.ch-panel h4 i{margin-left:auto;color:#1d71b8}
.ch-gcal{width:26px;height:26px;border-radius:5px;border:2px solid #4285f4;font-size:11px;display:grid;place-items:center;color:#4285f4;font-weight:700}
.ch-task{background:#ecfbfe;border-radius:12px;padding:14px 16px;margin-bottom:10px}.ch-task b{font-weight:500;font-size:16px}.ch-task__m{display:flex;justify-content:space-between;font-size:15px;color:#374151;margin:10px 0 8px}
.ch-ev{border-radius:12px;padding:14px 16px;margin-bottom:12px;display:flex;flex-direction:column;gap:6px;font-size:16px}.ch-ev b{font-weight:600}
`;
