/* Interactive atlas engine: draws the figures, wires hover / click / keyboard,
   keeps an index and a detail panel in sync. No dependencies. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const S = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a || {}) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const H = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const LANG = window.LANG === 'zh' ? 'zh' : 'en';
  let uid = 0;

  const STR = {
    en: {
      front: 'Anterior', back: 'Posterior', frontView: 'Anterior view', backView: 'Posterior view',
      superficial: 'Superficial', deep: 'Deep', deepTag: 'deep', search: (n) => `Search ${n}s…`, layer: 'Layer', view: 'View',
      origin: 'Origin', insertion: 'Insertion', action: 'Action', nerve: 'Innervation',
      traits: 'Characteristics', train: 'How to train it', dose: 'Programming', cues: 'Technique &amp; common mistakes', note: 'Worth knowing',
      type: 'Type', count: 'Number', joints: 'Joints', landmarks: 'Landmarks', func: 'What it does', load: 'How to keep it strong',
      moves: 'Movements that use it', prime: 'prime mover', assist: 'assisting', stab: 'stabiliser'
    },
    zh: {
      front: '前面', back: '后面', frontView: '前面观', backView: '后面观',
      superficial: '浅层', deep: '深层', deepTag: '深层', search: (n) => `搜索${n}…`, layer: '层次', view: '视图',
      origin: '起点', insertion: '止点', action: '作用', nerve: '神经支配',
      traits: '特点', train: '如何训练', dose: '训练安排', cues: '技术要点与常见错误', note: '值得了解',
      type: '类型', count: '数量', joints: '关节', landmarks: '骨性标志', func: '功能', load: '如何保持强健',
      moves: '用到它的动作', prime: '主动肌', assist: '协同肌', stab: '稳定肌'
    }
  }[LANG];
  const GROUPS_ZH = {
    'Neck & shoulders': '颈部与肩部', 'Chest': '胸部', 'Back': '背部', 'Arms': '手臂', 'Core': '核心', 'Hips & glutes': '髋部与臀部', 'Thighs': '大腿', 'Lower legs': '小腿',
    'Skull': '颅骨', 'Spine': '脊柱', 'Thorax': '胸廓', 'Shoulder girdle': '肩带', 'Arm & hand': '上肢与手', 'Pelvis': '骨盆', 'Leg & foot': '下肢与足', 'Upper limb': '上肢', 'Lower limb': '下肢'
  };
  const groupName = (g) => (LANG === 'zh' && GROUPS_ZH[g]) || g;
  const pick = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[LANG] || v.en : v);

  /* kind: 'muscle' | 'bone'.  opts.under: bone shapes drawn (inert) beneath deep muscles. */
  function buildFigure(kind, shapes, names, opts) {
    opts = opts || {};
    const B = window.BODY, id = 'fig' + (++uid), HALF = opts.back ? B.halfBack : B.half;
    const svg = S('svg', { viewBox: B.viewBox, class: 'figure figure-' + kind + (opts.under ? ' figure-deep' : '') });
    const defs = S('defs', null, svg);

    const clip = S('clipPath', { id: id + '-clip' }, defs);
    S('path', { d: HALF + 'Z' }, clip);
    S('path', { d: HALF + 'Z', transform: B.mirror }, clip);

    // soft inner shadow: a hint of volume on limbs and muscle bellies, nothing more
    const mkShade = (name, dev, alpha, keep) => {
      const f = S('filter', { id: id + name, x: '-10%', y: '-10%', width: '120%', height: '120%', 'color-interpolation-filters': 'sRGB' }, defs);
      const t = S('feComponentTransfer', { in: 'SourceAlpha', result: 'inv' }, f);
      S('feFuncA', { type: 'table', tableValues: '1 0' }, t);
      S('feGaussianBlur', { in: 'inv', stdDeviation: dev, result: 'blur' }, f);
      S('feComposite', { in: 'blur', in2: 'SourceAlpha', operator: 'in', result: 'sh' }, f);
      S('feColorMatrix', { in: 'sh', type: 'matrix', values: `0 0 0 0 0.22  0 0 0 0 0.07  0 0 0 0 0.05  0 0 0 ${alpha} 0`, result: 'shade' }, f);
      if (keep) { const m = S('feMerge', null, f); S('feMergeNode', { in: 'SourceGraphic' }, m); S('feMergeNode', { in: 'shade' }, m); }
    };
    mkShade('-body', 9, 0.5, false);
    mkShade('-belly', 1.8, 0.5, true);

    const both = (parent, draw, nomirror) => {
      draw(parent);
      if (!nomirror) draw(S('g', { transform: B.mirror }, parent));
    };

    const body = S('g', { class: 'silhouette' }, svg);
    both(body, (g) => { S('path', { d: B.ear }, g); S('path', { d: HALF }, g); });

    const patterns = {};
    const fibre = (a) => {
      if (!patterns[a]) {
        const p = S('pattern', { id: `${id}-fib${a}`, width: 2.4, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: `rotate(${a})` }, defs);
        S('rect', { x: 0, y: 0, width: 0.7, height: 8, fill: 'rgba(255,255,255,.20)' }, p);
        S('rect', { x: 1.2, y: 0, width: 0.6, height: 8, fill: 'rgba(70,10,5,.16)' }, p);
        patterns[a] = `url(#${id}-fib${a})`;
      }
      return patterns[a];
    };

    const group = (layer, s, inert) => {
      const g = S('g', null, layer);
      if (s.id && !inert) {
        g.setAttribute('class', 'region');
        g.dataset.id = s.id;
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', names[s.id] || s.id);
      } else g.setAttribute('class', 'decor');
      return g;
    };
    const drawBone = (layer, s, inert) => {
      const g = group(layer, s, inert), c = s.c || 'f';
      both(g, (p) => {
        if (s.w) {
          S('path', { d: s.d, class: 'band-ol ' + c, style: 'stroke-width:' + (s.w + 1.3) }, p);
          S('path', { d: s.d, class: 'band ' + c, style: 'stroke-width:' + s.w }, p);
        } else S('path', { d: s.d, class: c }, p);
      }, s.nomirror);
    };
    // fibres that converge: lines from points along the origin to matching points along the insertion
    const along = (pl, t) => {
      const P = []; for (let i = 0; i < pl.length; i += 2) P.push([pl[i], pl[i + 1]]);
      if (P.length === 1) return P[0];
      const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      const d = t * L[L.length - 1]; let i = 1; while (i < P.length - 1 && L[i] < d) i++;
      const u = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1);
      return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u];
    };
    const plen = (pl) => { let L = 0; for (let i = 2; i < pl.length; i += 2) L += Math.hypot(pl[i] - pl[i - 2], pl[i + 1] - pl[i - 1]); return L; };
    const fibreLines = (f) => {
      const n = Math.max(3, Math.ceil(Math.max(plen(f[0]), plen(f[1])) / 2.3)), out = [];
      for (let i = 0; i <= n; i++) {
        const a = along(f[0], i / n), b = along(f[1], i / n), ex = (b[0] - a[0]) * 0.12, ey = (b[1] - a[1]) * 0.12;
        out.push(`M${(a[0] - ex).toFixed(1)},${(a[1] - ey).toFixed(1)}L${(b[0] + ex).toFixed(1)},${(b[1] + ey).toFixed(1)}`);
      }
      return out.join('');
    };
    let shapeN = 0;
    const drawMuscle = (layer, s) => {
      const g = group(layer, s);
      if (s.line) { both(g, (p) => S('path', { d: s.d, class: 'seam' }, p)); return; }
      if (s.t) {
        both(g, (p) => {
          S('path', { d: s.d, class: 'tendon' }, p);
          if (s.a !== undefined) S('path', { d: s.d, class: 'fib apo', fill: fibre(s.a) }, p);
        }, s.nomirror);
        return;
      }
      if (s.c) { both(g, (p) => S('path', { d: s.d, class: s.c }, p), s.nomirror); return; }
      g.setAttribute('filter', `url(#${id}-belly)`);
      g.style.setProperty('--l', 46 + (s.s || 0) * 2.6 + '%');
      let cid = null, lines = null;
      if (s.f) {
        cid = `${id}-c${++shapeN}`;
        S('path', { d: s.d }, S('clipPath', { id: cid }, defs));
        lines = fibreLines(s.f);
      }
      both(g, (p) => {
        const m = S('path', { d: s.d, class: 'm' }, p);
        if (s.eo) m.setAttribute('fill-rule', 'evenodd');
        if (lines) {
          const c = S('g', { 'clip-path': `url(#${cid})`, class: 'fib' }, p);
          S('path', { d: lines, class: 'fl' }, c);
          S('path', { d: lines, class: 'fl2', transform: 'translate(.9 .35)' }, c);
        } else if (!s.nofib) S('path', { d: s.d, class: 'fib', fill: fibre(s.a || 0) }, p);
      }, s.nomirror);
    };

    if (opts.under) {
      const u = S('g', { class: 'figure-bone underlay' }, svg);
      opts.under.forEach((s) => drawBone(u, s, true));
    }
    const layer = S('g', kind === 'muscle' ? { 'clip-path': `url(#${id}-clip)` } : null, svg);
    shapes.forEach((s) => (kind === 'muscle' ? drawMuscle(layer, s) : drawBone(layer, s)));

    if (kind === 'muscle' && !opts.under) {
      const sh = S('g', { class: 'volume', filter: `url(#${id}-body)` }, svg);
      both(sh, (g) => S('path', { d: HALF + 'Z' }, g));
    }
    return svg;
  }

  /* cfg.layers: { name: { front: [...], back: [...], under?: { front, back } } } */
  function init(cfg) {
    const root = document.getElementById(cfg.mount);
    const zh = (LANG === 'zh' && cfg.zh) || {};
    const data = cfg.data.map((d) => Object.assign({}, d, zh[d.id] || {}));
    const byId = {}, names = {};
    data.forEach((d) => { byId[d.id] = d; names[d.id] = d.name; });
    const layerNames = Object.keys(cfg.layers), VIEWS = ['front', 'back'];
    const places = {}; // id -> [{layer, view}]
    layerNames.forEach((L) => VIEWS.forEach((v) => cfg.layers[L][v].forEach((s) => {
      if (!s.id) return;
      const a = (places[s.id] = places[s.id] || []);
      if (!a.some((p) => p.layer === L && p.view === v)) a.push({ layer: L, view: v });
    })));
    const noun = pick(cfg.noun);

    root.classList.add('atlas', 'atlas-' + cfg.kind);
    const index = H('nav', 'index'); index.setAttribute('aria-label', noun);
    const stage = H('div', 'stage');
    const detail = H('article', 'detail'); detail.setAttribute('aria-live', 'polite');
    root.append(index, stage, detail);

    // ---- stage
    const controls = H('div', 'controls');
    const figs = H('div', 'figs');
    const tip = H('div', 'tip');
    stage.append(controls, figs, tip);
    const mkToggle = (cls, label, items, fn) => {
      const t = H('div', 'toggle ' + cls); t.setAttribute('role', 'group'); t.setAttribute('aria-label', label);
      items.forEach((k) => { const b = H('button', null, STR[k]); b.type = 'button'; b.dataset.k = k; b.onclick = () => fn(k); t.appendChild(b); });
      controls.appendChild(t);
      return (k) => t.querySelectorAll('button').forEach((b) => { const on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    };
    const markLayer = layerNames.length > 1 ? mkToggle('toggle-layer', STR.layer, layerNames, (k) => setLayer(k)) : () => {};
    const markView = mkToggle('toggle-view', STR.view, VIEWS, (k) => setView(k));

    layerNames.forEach((L) => VIEWS.forEach((v) => {
      const f = H('figure', 'fig fig-' + v); f.dataset.layer = L;
      const under = cfg.layers[L].under;
      f.appendChild(buildFigure(cfg.kind, cfg.layers[L][v], names, { under: under ? under[v] : null, back: v === 'back' }));
      f.appendChild(H('figcaption', null, STR[v + 'View'] + (layerNames.length > 1 ? ' · ' + STR[L] : '')));
      figs.appendChild(f);
    }));
    function setView(v) { stage.dataset.view = v; markView(v); }
    function setLayer(L) {
      stage.dataset.layer = L; markLayer(L);
      figs.querySelectorAll('.fig').forEach((f) => { f.hidden = f.dataset.layer !== L; });
    }
    setView('front'); setLayer(layerNames[0]);

    // ---- index
    const search = H('input'); search.type = 'search'; search.placeholder = STR.search(noun); search.setAttribute('aria-label', STR.search(noun));
    index.appendChild(search);
    const groups = [];
    data.forEach((d) => { if (!groups.includes(d.group)) groups.push(d.group); });
    groups.forEach((gname) => {
      const sec = H('section');
      sec.appendChild(H('h4', null, groupName(gname)));
      const ul = H('ul');
      data.filter((d) => d.group === gname).forEach((d) => {
        const li = H('li'); const b = H('button', null, d.name + (d.deep ? ` <i>${STR.deepTag}</i>` : '')); b.type = 'button'; b.dataset.id = d.id;
        b.onclick = () => select(d.id, true);
        b.onmouseenter = () => hover(d.id); b.onmouseleave = () => hover(null);
        b.onfocus = () => hover(d.id); b.onblur = () => hover(null);
        li.appendChild(b); ul.appendChild(li);
      });
      sec.appendChild(ul); index.appendChild(sec);
    });
    search.oninput = () => {
      const q = search.value.trim().toLowerCase();
      index.querySelectorAll('li').forEach((li) => {
        const d = byId[li.firstChild.dataset.id], en = cfg.data.find((x) => x.id === d.id);
        li.hidden = !!q && !(d.name + ' ' + en.name + ' ' + (d.latin || '') + ' ' + d.group + ' ' + groupName(d.group)).toLowerCase().includes(q);
      });
      index.querySelectorAll('section').forEach((s) => { s.hidden = !s.querySelector('li:not([hidden])'); });
    };

    // ---- state
    let selected = null, hovered = null;
    function paint() {
      root.querySelectorAll('.region').forEach((g) => {
        g.classList.toggle('active', g.dataset.id === selected);
        g.classList.toggle('hover', g.dataset.id === hovered);
      });
      index.querySelectorAll('button').forEach((b) => {
        b.classList.toggle('active', b.dataset.id === selected);
        b.classList.toggle('hover', b.dataset.id === hovered);
      });
      stage.classList.toggle('has-focus', !!(selected || hovered));
    }
    function hover(id) { hovered = id; paint(); }
    function select(id, fromIndex) {
      if (!byId[id]) return;
      selected = id;
      const ps = places[id] || [];
      if (ps.length) {
        let here = ps.filter((p) => p.layer === stage.dataset.layer);
        if (!here.length) { setLayer(ps[0].layer); here = ps.filter((p) => p.layer === ps[0].layer); }
        if (!here.some((p) => p.view === stage.dataset.view)) setView(here[0].view);
      }
      detail.innerHTML = cfg.render(byId[id]);
      detail.scrollTop = 0;
      paint();
      if (history.replaceState) history.replaceState(null, '', '#' + id);
      const ib = index.querySelector(`button[data-id="${id}"]`);
      if (ib && !fromIndex && ib.scrollIntoView) ib.scrollIntoView({ block: 'nearest' });
      if (window.matchMedia('(max-width: 859px)').matches) detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const empty = pick(cfg.empty);
    function clear() {
      selected = null; detail.innerHTML = empty; paint();
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    }

    // ---- figure events
    const regionOf = (t) => t.closest && t.closest('.region');
    figs.addEventListener('mousemove', (e) => {
      const g = regionOf(e.target);
      const id = g ? g.dataset.id : null;
      if (id !== hovered) hover(id);
      if (id) {
        const r = stage.getBoundingClientRect();
        tip.textContent = names[id];
        tip.style.transform = `translate(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 14}px)`;
        tip.classList.add('on');
      } else tip.classList.remove('on');
    });
    figs.addEventListener('mouseleave', () => { hover(null); tip.classList.remove('on'); });
    figs.addEventListener('click', (e) => { const g = regionOf(e.target); if (g) select(g.dataset.id); else clear(); });
    figs.addEventListener('keydown', (e) => {
      const g = regionOf(e.target);
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(g.dataset.id); }
    });
    figs.addEventListener('focusin', (e) => { const g = regionOf(e.target); if (g) hover(g.dataset.id); });
    figs.addEventListener('focusout', () => hover(null));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') clear(); });

    detail.innerHTML = empty;
    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (byId[id]) select(id, true); };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  // non-interactive figure, for the landing page
  function preview(mount, kind, shapes) {
    const svg = buildFigure(kind, shapes, {});
    svg.querySelectorAll('.region').forEach((g) => { g.removeAttribute('tabindex'); g.removeAttribute('role'); g.removeAttribute('aria-label'); });
    svg.setAttribute('aria-hidden', 'true');
    document.getElementById(mount).appendChild(svg);
  }

  // ---- detail templates
  const fact = (k, v) => (v ? `<div><dt>${STR[k]}</dt><dd>${v}</dd></div>` : '');
  const head = (d) => `<p class="eyebrow">${groupName(d.group)}${d.deep ? ' · ' + STR.deep : ''}</p><h2>${d.name}</h2><p class="latin">${d.latin}</p><p class="summary">${d.summary}</p>`;

  // movement patterns that use a muscle (only when data-movements.js is loaded), strongest role first
  let usedIn = null;
  const movesFor = (id) => {
    if (!usedIn) {
      usedIn = {};
      const zh = (LANG === 'zh' && window.MOVEMENTS_ZH) || {};
      ['prime', 'assist', 'stab'].forEach((role) => (window.MOVEMENTS || []).forEach((mv) => mv[role].forEach((mid) => {
        (usedIn[mid] = usedIn[mid] || []).push({ id: mv.id, name: (zh[mv.id] && zh[mv.id].name) || mv.name, role });
      })));
    }
    const list = usedIn[id];
    return list ? `<h3>${STR.moves}</h3><div class="chips">` +
      list.map((u) => `<a class="chip chip-${u.role}" href="movements.html#${u.id}">${u.name} <small>${STR[u.role]}</small></a>`).join('') + '</div>' : '';
  };

  const renderMuscle = (m) => head(m) +
    `<dl class="facts">${fact('origin', m.origin)}${fact('insertion', m.insertion)}${fact('action', m.action)}${fact('nerve', m.nerve)}</dl>` +
    `<h3>${STR.traits}</h3><p>${m.traits}</p>` +
    `<h3>${STR.train}</h3><ol class="ex">${m.exercises.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('')}</ol>` +
    `<p class="dose"><b>${STR.dose}</b>${m.dose}</p>` +
    movesFor(m.id) +
    `<h3>${STR.cues}</h3><ul class="cues">${m.cues.map((c) => `<li>${c}</li>`).join('')}</ul>` +
    (m.note ? `<aside class="note"><b>${STR.note}</b>${m.note}</aside>` : '');

  const renderBone = (b) => head(b) +
    `<dl class="facts">${fact('type', b.type)}${fact('count', b.count)}${fact('joints', b.joints)}${fact('landmarks', b.landmarks)}</dl>` +
    `<h3>${STR.func}</h3><p>${b.func}</p>` +
    `<h3>${STR.load}</h3><p>${b.load}</p>` +
    (b.note ? `<aside class="note"><b>${STR.note}</b>${b.note}</aside>` : '');

  window.Atlas = { init, preview, renderMuscle, renderBone, figure: buildFigure };
})();
