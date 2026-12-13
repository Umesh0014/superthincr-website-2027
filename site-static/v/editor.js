// Superthincr visual editor. Loaded only when the page URL has ?edit, so visitors never download it.
// Click a layer to select it, drag to move, arrow keys to nudge, double-click any text to rewrite it.
// The panel edits everything else in the scene file: content, colours, sizes, timing and motion keys.
// Edits autosave in this browser. "Copy scene" gives the JSON to paste into the repo or send to Claude.
const css = `body{padding-right:384px}.stve{position:fixed;top:12px;right:12px;bottom:12px;width:360px;z-index:99999;background:#111318;color:#e8eaf0;border-radius:14px;font:13px/1.4 Figtree,system-ui,sans-serif;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.stve *{box-sizing:border-box}.stve header{padding:12px 14px;border-bottom:1px solid #262a33;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.stve header b{font-size:14px;flex:1}.stve button{background:#262a33;color:#e8eaf0;border:0;border-radius:7px;padding:6px 10px;font:inherit;cursor:pointer}.stve button:hover{background:#343947}.stve button.pri{background:#3b6cf5}
.stve select,.stve input,.stve textarea{background:#1b1e25;color:#e8eaf0;border:1px solid #2c313c;border-radius:6px;padding:5px 7px;font:inherit;width:100%}
.stve input[type=color]{padding:0;width:30px;height:28px;flex:none}.stve input[type=checkbox]{width:auto}
.stve .tl{padding:10px 14px;border-bottom:1px solid #262a33;display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center}
.stve .body{overflow:auto;flex:1;padding:6px 14px 20px}.stve h5{margin:14px 0 6px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#8b93a5}
.stve .layers div{padding:6px 8px;border-radius:6px;cursor:pointer;display:flex;gap:6px;align-items:center}.stve .layers div:hover{background:#1b1e25}.stve .layers .on{background:#23345f}
.stve .layers small{color:#8b93a5;margin-left:auto}
.stve .f{display:grid;grid-template-columns:110px 1fr;gap:6px;align-items:center;margin:4px 0}.stve .f label{color:#aab1c0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.stve .f .row{display:flex;gap:6px}
.stve .grp{border-left:2px solid #2c313c;padding-left:8px;margin:6px 0 6px 2px}.stve .grp>span{color:#8b93a5;font-size:12px}
.stve .key{display:grid;grid-template-columns:54px 1fr 24px;gap:4px;margin:3px 0}.stve .key button{padding:2px}
.stve .track{background:#171a20;border-radius:8px;padding:8px;margin:6px 0}.stve .track input.tg{margin-bottom:4px;color:#9fc0ff}
.stve .hint{color:#8b93a5;font-size:12px;margin:6px 0}
`;
const SHADOW_EDIT = '.stve-sel{outline:2px solid #3b6cf5;outline-offset:2px}.stv__layer{cursor:move}[contenteditable=true]{outline:2px dashed #f5a524!important;cursor:text}';

const isColor = (v) => typeof v === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v);
const h = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); Object.entries(attrs).forEach(([k, v]) => (k.startsWith('on') ? (e[k] = v) : k === 'html' ? (e.innerHTML = v) : e.setAttribute(k, v))); kids.flat().forEach((k) => k != null && e.append(k)); return e; };
const KEYPROPS = ['x', 'y', 'scale', 'rotate', 'opacity', 'draw', 'sx', 'sy', 'ease'];
const keyToText = (k) => KEYPROPS.filter((p) => p in k).map((p) => `${p}:${k[p]}`).join(' ');
const textToKey = (t, s) => { const k = { t: +t }; s.trim().split(/\s+/).filter(Boolean).forEach((pair) => { const [p, v] = pair.split(':'); if (p) k[p] = p === 'ease' ? v : +v; }); return k; };

export function start(scenes) {
  document.head.append(h('style', { html: css }));
  const es = new CSSStyleSheet(); es.replaceSync(SHADOW_EDIT); scenes.forEach((s) => (s.shadow.adoptedStyleSheets = [...s.shadow.adoptedStyleSheets, es]));
  let sc = scenes[0], sel = null;
  const save = () => { localStorage.setItem('stv:' + sc.url, JSON.stringify(sc.data)); };
  const rerender = () => { sc.render(); save(); };
  const layer = () => sc.data.layers.find((l) => l.id === sel);

  // ---- panel ----
  const panel = h('div', { class: 'stve' });
  document.body.append(panel);
  const timeIn = h('input', { type: 'range', min: 0, max: 1000, value: 0 });
  const timeLbl = h('span', {}, '0.0s');
  const playBtn = h('button', { onclick: () => (sc.playing ? sc.pause() : sc.play(), playBtn.textContent = sc.playing ? 'Pause' : 'Play') }, 'Pause');
  timeIn.oninput = () => { sc.pause(); playBtn.textContent = 'Play'; sc.seek((timeIn.value / 1000) * sc.data.loop * 1000); timeLbl.textContent = ((timeIn.value / 1000) * sc.data.loop).toFixed(2) + 's'; };
  const body = h('div', { class: 'body' });
  const pick = h('select', { onchange: () => { sc = scenes[pick.value]; sel = null; sc.root.scrollIntoView({ behavior: 'smooth', block: 'center' }); hook(); draw(); } }, scenes.map((s, i) => h('option', { value: i }, s.data.name || s.url)));
  panel.append(
    h('header', {}, h('b', {}, 'Visual editor'),
      h('button', { class: 'pri', onclick: () => navigator.clipboard.writeText(JSON.stringify(sc.data, null, 1)).then(() => flash('Scene JSON copied')) }, 'Copy scene'),
      h('button', { onclick: () => { const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(sc.data, null, 1)], { type: 'application/json' })), download: sc.url.split('/').pop() }); a.click(); } }, 'Download'),
      h('button', { onclick: async () => { if (!confirm('Drop your edits to this visual and load the published version?')) return; localStorage.removeItem('stv:' + sc.url); sc.data = await (await fetch(sc.url)).json(); sel = null; rerender(); draw(); } }, 'Reset'),
      h('div', { style: 'width:100%' }, pick)),
    h('div', { class: 'tl' }, playBtn, timeIn, timeLbl), body);
  const flash = (msg) => { const t = h('div', { style: 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#111318;color:#fff;padding:10px 16px;border-radius:10px;z-index:100000;font:14px Figtree,sans-serif' }, msg); document.body.append(t); setTimeout(() => t.remove(), 1600); };

  // ---- form builders ----
  const field = (label, input) => h('div', { class: 'f' }, h('label', { title: label }, label), input);
  const num = (obj, k, after = rerender, step = 1) => { const i = h('input', { type: 'number', step, value: obj[k] ?? '' }); i.onchange = () => { obj[k] = i.value === '' ? undefined : +i.value; after(); }; return i; };
  function valueInput(obj, k) {
    const v = obj[k];
    if (typeof v === 'boolean') { const i = h('input', { type: 'checkbox' }); i.checked = v; i.onchange = () => { obj[k] = i.checked; rerender(); }; return i; }
    if (typeof v === 'number') return num(obj, k, rerender, Math.abs(v) < 2 ? 0.01 : 1);
    if (isColor(v)) { const c = h('input', { type: 'color', value: v.length === 4 ? '#' + [...v.slice(1)].map((x) => x + x).join('') : v }); const t = h('input', { value: v }); c.oninput = () => { t.value = obj[k] = c.value; rerender(); }; t.onchange = () => { obj[k] = t.value; rerender(); }; return h('div', { class: 'row' }, c, t); }
    const i = h(String(v).length > 40 ? 'textarea' : 'input', { value: v ?? '' }); if (i.tagName === 'TEXTAREA') i.value = v; i.onchange = () => { obj[k] = i.value; rerender(); }; return i;
  }
  function objForm(obj, depth = 0) {
    return Object.keys(obj).map((k) => {
      const v = obj[k];
      if (v && typeof v === 'object') {
        const grp = h('div', { class: 'grp' }, h('span', {}, Array.isArray(obj) ? `${+k + 1}` : k), objForm(v, depth + 1));
        if (Array.isArray(v)) grp.append(h('div', { class: 'row', style: 'display:flex;gap:6px;margin-top:4px' },
          h('button', { onclick: () => { v.push(JSON.parse(JSON.stringify(v[v.length - 1] ?? ''))); rerender(); draw(); } }, '+ add'),
          v.length ? h('button', { onclick: () => { v.pop(); rerender(); draw(); } }, '− remove last') : null));
        return grp;
      }
      return field(Array.isArray(obj) ? `${+k + 1}` : k, valueInput(obj, k));
    });
  }
  function motionForm(l) {
    const wrap = h('div');
    (l.motion = l.motion || []).forEach((tr, ti) => {
      const tg = h('input', { class: 'tg', value: tr.target || '', placeholder: 'whole layer (or a CSS selector inside it)' }); tg.onchange = () => { tr.target = tg.value || undefined; rerender(); };
      const box = h('div', { class: 'track' }, tg, field('stagger (s)', num(tr, 'stagger', rerender, 0.05)));
      tr.keys.forEach((k, ki) => {
        const t = h('input', { type: 'number', step: 0.05, value: k.t }); const v = h('input', { value: keyToText(k) });
        const upd = () => { tr.keys[ki] = textToKey(t.value, v.value); rerender(); };
        t.onchange = upd; v.onchange = upd;
        box.append(h('div', { class: 'key' }, t, v, h('button', { title: 'delete key', onclick: () => { tr.keys.splice(ki, 1); rerender(); draw(); } }, '×')));
      });
      box.append(h('div', { style: 'display:flex;gap:6px;margin-top:6px' },
        h('button', { onclick: () => { const now = +sc.now().toFixed(2); const prev = [...tr.keys].reverse().find((k) => k.t <= now) || tr.keys[0] || {}; tr.keys.push({ ...prev, t: now }); tr.keys.sort((a, b) => a.t - b.t); rerender(); draw(); } }, '+ key at playhead'),
        h('button', { onclick: () => { l.motion.splice(ti, 1); rerender(); draw(); } }, 'delete track')));
      wrap.append(box);
    });
    wrap.append(h('button', { onclick: () => { l.motion.push({ keys: [{ t: 0, opacity: 1 }] }); rerender(); draw(); } }, '+ motion track'));
    return wrap;
  }

  function draw() {
    body.innerHTML = '';
    const d = sc.data;
    body.append(h('h5', {}, 'Stage'), field('width', num(d.stage, 'w')), field('height', num(d.stage, 'h')), field('background', valueInput(d.stage, 'bg')), field('glow', valueInput(d.stage, 'glow')), field('corner radius', num(d.stage, 'radius')),
      field('loop (s)', num(d, 'loop', rerender, 0.5)), field('still frame at (s)', num(d, 'posterAt', rerender, 0.5)));
    body.append(h('h5', {}, 'Layers (top first)'), h('div', { class: 'layers' }, [...d.layers].sort((a, b) => (b.z || 1) - (a.z || 1)).map((l) => {
      const eye = h('input', { type: 'checkbox', title: 'show' }); eye.checked = !l.hidden; eye.onclick = (e) => { e.stopPropagation(); l.hidden = !eye.checked; rerender(); };
      return h('div', { class: l.id === sel ? 'on' : '', onclick: () => select(l.id) }, eye, l.label || l.id, h('small', {}, l.type));
    })));
    body.append(h('p', { class: 'hint' }, 'Tip: click a layer on the stage to select it, drag to move, arrow keys nudge (shift = 10px), double-click any text to rewrite it.'));
    const l = layer(); if (!l) return;
    body.append(h('h5', {}, `Layer · ${l.label || l.id}`), field('label', valueInput(l, 'label')),
      field('x', num(l, 'x')), field('y', num(l, 'y')), field('scale', num(l, 'scale', rerender, 0.01)), field('rotate (deg)', num(l, 'rotate', rerender, 0.5)), field('stack order', num(l, 'z')),
      h('div', { style: 'display:flex;gap:6px;margin:6px 0' },
        h('button', { onclick: () => { const c = JSON.parse(JSON.stringify(l)); c.id = l.id + '-' + Date.now().toString(36).slice(-3); c.x = (l.x || 0) + 40; c.y = (l.y || 0) + 40; d.layers.push(c); sel = c.id; rerender(); draw(); } }, 'Duplicate'),
        h('button', { onclick: () => { if (!confirm('Delete this layer?')) return; d.layers = d.layers.filter((x) => x !== l); sel = null; rerender(); draw(); } }, 'Delete')));
    body.append(h('h5', {}, 'Content and style'), objForm(l.props || (l.props = {})));
    body.append(h('h5', {}, 'Motion (keys: seconds, then x y scale rotate opacity draw sx sy)'), motionForm(l));
    const raw = h('textarea', { rows: 8 }); raw.value = JSON.stringify(l, null, 1);
    raw.onchange = () => { try { Object.assign(l, JSON.parse(raw.value)); rerender(); draw(); } catch (e) { alert('That JSON has an error: ' + e.message); } };
    body.append(h('h5', {}, 'Raw layer JSON'), raw);
  }
  function select(id) { sel = id; draw(); outline(); }
  function outline() { sc.stage.querySelectorAll('.stve-sel').forEach((e) => e.classList.remove('stve-sel')); const el = sel && sc.stage.querySelector(`[data-id="${sel}"] > .stv__fx`); el && el.classList.add('stve-sel'); }

  // ---- stage interactions ----
  function hook() {
    scenes.forEach((s) => (s.ontick = null));
    sc.ontick = (t) => { if (!dragging) { timeIn.value = Math.round((t / sc.data.loop) * 1000); timeLbl.textContent = t.toFixed(2) + 's'; } };
    sc.onrender = outline;
  }
  let dragging = null;
  scenes.forEach((s) => {
    s.root.dataset.edit = '';
    s.root.addEventListener('pointerdown', (e) => {
      if (e.composedPath()[0].isContentEditable) return;
      if (s !== sc) { sc = s; pick.value = scenes.indexOf(s); hook(); }
      const el = e.composedPath()[0].closest?.('.stv__layer'); if (!el) return;
      const l = s.data.layers.find((x) => x.id === el.dataset.id); select(l.id);
      dragging = { l, el, sx: e.clientX, sy: e.clientY, x: l.x || 0, y: l.y || 0 }; s.root.setPointerCapture(e.pointerId); e.preventDefault();
    });
    s.root.addEventListener('pointermove', (e) => {
      if (!dragging) return; const k = 1 / s.scale; const l = dragging.l;
      l.x = Math.round(dragging.x + (e.clientX - dragging.sx) * k); l.y = Math.round(dragging.y + (e.clientY - dragging.sy) * k);
      dragging.el.style.transform = `translate(${l.x}px,${l.y}px) rotate(${l.rotate || 0}deg) scale(${l.scale ?? 1})`;
    });
    s.root.addEventListener('pointerup', () => { if (!dragging) return; const moved = dragging.l.x !== dragging.x || dragging.l.y !== dragging.y; dragging = null; if (moved) { save(); draw(); } });
    // double-click text to rewrite it; the matching string in the layer's props is updated
    s.root.addEventListener('dblclick', (e) => {
      const el = s.shadow.elementFromPoint(e.clientX, e.clientY); const lay = el && el.closest('.stv__layer'); if (!lay) return;
      const tn = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()); if (!tn) return;
      const old = tn.textContent; const l = s.data.layers.find((x) => x.id === lay.dataset.id);
      el.contentEditable = 'true'; el.focus();
      const done = () => {
        el.contentEditable = 'false'; 
        const replaced = replaceString(l.props, old.trim(), [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim());
        if (!replaced) flash('That text is built in, not in the scene file'); rerender(); draw();
      };
      el.addEventListener('blur', done, { once: true });
      el.addEventListener('keydown', (k) => { if (k.key === 'Enter') { k.preventDefault(); el.blur(); } });
    });
  });
  function replaceString(obj, from, to) {
    for (const k of Object.keys(obj)) {
      if (typeof obj[k] === 'string' && obj[k].trim() === from) { obj[k] = to; return true; }
      if (obj[k] && typeof obj[k] === 'object' && replaceString(obj[k], from, to)) return true;
    }
    return false;
  }
  addEventListener('keydown', (e) => {
    const l = layer(); if (!l || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || document.activeElement.isContentEditable || document.activeElement.classList.contains('stv')) return;
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
    e.preventDefault(); const m = e.shiftKey ? 10 : 1; l.x = (l.x || 0) + d[0] * m; l.y = (l.y || 0) + d[1] * m; rerender(); draw();
  });
  hook(); draw();
}
