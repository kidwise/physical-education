/* Movement plate: pick a movement pattern and the muscles that perform it light up on the
   same figures the muscle atlas uses, coloured by role. Needs atlas.js (Atlas.figure). */
(function () {
  'use strict';
  const H = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const LANG = window.LANG === 'zh' ? 'zh' : 'en';
  const ROLES = ['prime', 'assist', 'stab'];
  const STR = {
    en: {
      front: 'Anterior', back: 'Posterior', frontView: 'Anterior view', backView: 'Posterior view',
      superficial: 'Superficial', deep: 'Deep', layer: 'Layer', view: 'View', index: 'Movement patterns',
      prime: 'Prime movers', assist: 'Assisting muscles', stab: 'Stabilisers',
      primeOne: 'prime mover', assistOne: 'assisting muscle', stabOne: 'stabiliser', none: 'not a main contributor',
      primeHint: 'do most of the work', assistHint: 'help the prime movers', stabHint: 'hold the trunk and joints steady',
      joints: 'Joint actions', muscles: 'Muscles at work', steps: 'How to do it', faults: 'Common faults and fixes',
      ladder: 'From easier to harder', vary: 'Variations and what they change', dose: 'Programming', note: 'What the evidence says',
      hint: 'Hover over a coloured muscle, or select one, to see its role.', open: 'Open in the muscle atlas →',
      inMove: (m, r, mv) => `<b>${m}</b> · ${r} in the ${mv.toLowerCase()}`, notIn: (m) => `<b>${m}</b> · not a main contributor here`,
      of: (i, n) => `Pattern ${i} of ${n}`, deepNote: (n) => `${n} more in the deep layer`
    },
    zh: {
      front: '前面', back: '后面', frontView: '前面观', backView: '后面观',
      superficial: '浅层', deep: '深层', layer: '层次', view: '视图', index: '动作模式',
      prime: '主动肌', assist: '协同肌', stab: '稳定肌',
      primeOne: '主动肌', assistOne: '协同肌', stabOne: '稳定肌', none: '不是主要参与肌肉',
      primeHint: '承担大部分工作', assistHint: '协助主动肌', stabHint: '保持躯干和关节稳定',
      joints: '关节动作', muscles: '参与的肌肉', steps: '动作要领', faults: '常见错误与纠正',
      ladder: '由易到难', vary: '变式及其影响', dose: '训练安排', note: '研究证据',
      hint: '把鼠标移到着色的肌肉上，或点选一块肌肉，查看它的作用。', open: '在肌肉图谱中打开 →',
      inMove: (m, r, mv) => `<b>${m}</b> · ${mv}中的${r}`, notIn: (m) => `<b>${m}</b> · 不是这个动作的主要参与肌肉`,
      of: (i, n) => `第 ${i} 种，共 ${n} 种`, deepNote: (n) => `另有 ${n} 块在深层`
    }
  }[LANG];
  const GROUPS_ZH = { 'Lower body': '下肢', 'Upper body': '上肢', 'Whole body': '全身' };
  const groupName = (g) => (LANG === 'zh' && GROUPS_ZH[g]) || g;

  function init(cfg) {
    const root = document.getElementById(cfg.mount);
    const zh = (LANG === 'zh' && cfg.zh) || {};
    const data = cfg.data.map((d) => Object.assign({}, d, zh[d.id] || {}));
    const byId = {}; data.forEach((d) => { byId[d.id] = d; });
    const mzh = (LANG === 'zh' && cfg.musclesZh) || {};
    const names = {}; cfg.muscles.forEach((m) => { names[m.id] = (mzh[m.id] && mzh[m.id].name) || m.name; });

    const layerNames = Object.keys(cfg.layers), VIEWS = ['front', 'back'];
    const places = {};
    layerNames.forEach((L) => VIEWS.forEach((v) => cfg.layers[L][v].forEach((s) => {
      if (!s.id) return;
      const a = (places[s.id] = places[s.id] || []);
      if (!a.some((p) => p.layer === L && p.view === v)) a.push({ layer: L, view: v });
    })));

    root.classList.add('atlas', 'atlas-move');
    const index = H('nav', 'index'); index.setAttribute('aria-label', STR.index);
    const stage = H('div', 'stage');
    const detail = H('article', 'detail'); detail.setAttribute('aria-live', 'polite');
    root.append(index, stage, detail);

    // ---- stage
    const controls = H('div', 'controls'), figs = H('div', 'figs'), tip = H('div', 'tip');
    const legend = H('div', 'legend', ROLES.map((r) => `<span class="lg lg-${r}"><i></i>${STR[r]}</span>`).join(''));
    const callout = H('p', 'callout');
    stage.append(controls, legend, figs, callout, tip);
    const mkToggle = (cls, label, items, fn) => {
      const t = H('div', 'toggle ' + cls); t.setAttribute('role', 'group'); t.setAttribute('aria-label', label);
      items.forEach((k) => { const b = H('button', null, STR[k] + '<em></em>'); b.type = 'button'; b.dataset.k = k; b.onclick = () => fn(k); t.appendChild(b); });
      controls.appendChild(t);
      return (k) => t.querySelectorAll('button').forEach((b) => { const on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    };
    const markLayer = mkToggle('toggle-layer', STR.layer, layerNames, (k) => setLayer(k));
    const markView = mkToggle('toggle-view', STR.view, VIEWS, (k) => setView(k));
    layerNames.forEach((L) => VIEWS.forEach((v) => {
      const f = H('figure', 'fig fig-' + v); f.dataset.layer = L;
      const under = cfg.layers[L].under;
      f.appendChild(window.Atlas.figure('muscle', cfg.layers[L][v], names, { under: under ? under[v] : null, back: v === 'back' }));
      f.appendChild(H('figcaption', null, STR[v + 'View'] + ' · ' + STR[L]));
      figs.appendChild(f);
    }));
    function setView(v) { stage.dataset.view = v; markView(v); }
    function setLayer(L) {
      stage.dataset.layer = L; markLayer(L);
      figs.querySelectorAll('.fig').forEach((f) => { f.hidden = f.dataset.layer !== L; });
    }
    setView('front'); setLayer(layerNames[0]);

    // ---- index
    const groups = [];
    data.forEach((d) => { if (!groups.includes(d.group)) groups.push(d.group); });
    groups.forEach((gname) => {
      const sec = H('section'); sec.appendChild(H('h4', null, groupName(gname)));
      const ul = H('ul');
      data.filter((d) => d.group === gname).forEach((d) => {
        const li = H('li'), b = H('button', null, d.name); b.type = 'button'; b.dataset.id = d.id;
        b.onclick = () => select(d.id);
        li.appendChild(b); ul.appendChild(li);
      });
      sec.appendChild(ul); index.appendChild(sec);
    });

    // ---- state
    let current = null, role = {}, focus = null, hovered = null;
    const roleOf = (id) => role[id] || null;
    function paint() {
      root.querySelectorAll('.region').forEach((g) => {
        const id = g.dataset.id;
        ROLES.forEach((r) => g.classList.toggle('r-' + r, role[id] === r));
        g.classList.toggle('active', id === focus);
        g.classList.toggle('hover', id === hovered);
      });
      detail.querySelectorAll('.chip').forEach((c) => {
        c.classList.toggle('active', c.dataset.id === focus);
        c.classList.toggle('hover', c.dataset.id === hovered);
      });
      const id = hovered || focus;
      if (id && names[id]) {
        const r = roleOf(id);
        callout.innerHTML = (r ? STR.inMove(names[id], STR[r + 'One'], current.name) : STR.notIn(names[id])) +
          ` <a href="${cfg.atlasUrl}#${id}">${STR.open}</a>`;
      } else callout.textContent = STR.hint;
    }
    function hover(id) { if (id !== hovered) { hovered = id; paint(); } }
    function show(id) {       // bring a muscle into view and pin it
      const ps = places[id] || [];
      if (ps.length) {
        let here = ps.filter((p) => p.layer === stage.dataset.layer);
        if (!here.length) { setLayer(ps[0].layer); here = ps.filter((p) => p.layer === ps[0].layer); }
        if (!here.some((p) => p.view === stage.dataset.view)) setView(here[0].view);
      }
      focus = id; paint();
    }

    const chips = (m, r) => m[r].map((id) => `<button type="button" class="chip chip-${r}" data-id="${id}">${names[id] || id}</button>`).join('');
    const render = (m, i) =>
      `<p class="eyebrow">${groupName(m.group)} · ${STR.of(i + 1, data.length)}</p><h2>${m.name}</h2><p class="latin">${m.examples}</p>` +
      `<figure class="poses">${window.Poses.svg(m.id, m.poses)}<figcaption><span>${m.poses[0]}</span><span>${m.poses[1]}</span></figcaption></figure>` +
      `<p class="summary">${m.summary}</p>` +
      `<dl class="facts"><div><dt>${STR.joints}</dt><dd>${m.joints}</dd></div></dl>` +
      `<h3>${STR.muscles}</h3>` +
      ROLES.map((r) => `<div class="role"><p class="role-h role-${r}"><i></i><b>${STR[r]}</b> ${STR[r + 'Hint']}</p><div class="chips">${chips(m, r)}</div></div>`).join('') +
      `<h3>${m.stepsTitle || STR.steps}</h3><ol class="ex">${m.steps.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('')}</ol>` +
      `<h3>${STR.faults}</h3><dl class="pairs">${m.faults.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl>` +
      `<h3>${STR.ladder}</h3><ol class="ladder">${m.ladder.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('')}</ol>` +
      `<h3>${STR.vary}</h3><dl class="pairs">${m.vary.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl>` +
      `<p class="dose"><b>${STR.dose}</b>${m.dose}</p>` +
      `<aside class="note"><b>${STR.note}</b>${m.note}</aside>`;

    function select(id, keepHash) {
      const m = byId[id];
      if (!m) return;
      current = m; focus = null; hovered = null; role = {};
      ROLES.forEach((r) => m[r].forEach((mid) => { role[mid] = r; }));
      const all = Object.keys(role);
      layerNames.forEach((L) => {
        const n = all.filter((mid) => (places[mid] || []).some((p) => p.layer === L)).length;
        controls.querySelector(`.toggle-layer button[data-k="${L}"] em`).textContent = n;
      });
      stage.classList.add('has-move');
      detail.innerHTML = render(m, data.indexOf(m));
      detail.scrollTop = 0;
      index.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.id === id));
      paint();
      if (!keepHash && history.replaceState) history.replaceState(null, '', '#' + id);
    }

    // ---- events
    const regionOf = (t) => t.closest && t.closest('.region');
    figs.addEventListener('mousemove', (e) => {
      const g = regionOf(e.target), id = g ? g.dataset.id : null;
      hover(id);
      if (id) {
        const r = stage.getBoundingClientRect(), ro = roleOf(id);
        tip.textContent = names[id] + (ro ? ' · ' + STR[ro + 'One'] : '');
        tip.style.transform = `translate(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 14}px)`;
        tip.classList.add('on');
      } else tip.classList.remove('on');
    });
    figs.addEventListener('mouseleave', () => { hover(null); tip.classList.remove('on'); });
    figs.addEventListener('click', (e) => { const g = regionOf(e.target); focus = g ? g.dataset.id : null; paint(); });
    figs.addEventListener('keydown', (e) => {
      const g = regionOf(e.target);
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); focus = g.dataset.id; paint(); }
    });
    figs.addEventListener('focusin', (e) => { const g = regionOf(e.target); if (g) hover(g.dataset.id); });
    figs.addEventListener('focusout', () => hover(null));
    detail.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) show(c.dataset.id); });
    detail.addEventListener('mouseover', (e) => { const c = e.target.closest('.chip'); hover(c ? c.dataset.id : null); });
    detail.addEventListener('mouseleave', () => hover(null));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { focus = null; paint(); } });

    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (byId[id]) { select(id, true); return true; } return false; };
    window.addEventListener('hashchange', fromHash);
    if (!fromHash()) select(data[0].id, true);
  }

  window.Movements = { init };
})();
