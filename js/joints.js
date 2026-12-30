/* Detail renderer for the joint atlas. Uses bone, muscle and movement names from their data files. */
(function () {
  'use strict';
  const ZH = window.LANG === 'zh';
  const S = ZH ? { type: '类型', bones: '骨', range: '运动与正常活动度', movers: '主要肌肉', stable: '靠什么保持稳定', needs: '训练中哪里用到它', check: '自测活动度', improve: '如何改善', note: '值得了解', straight: '伸直' }
    : { type: 'Type', bones: 'Bones', range: 'Movements and normal range', movers: 'Main muscles', stable: 'What holds it stable', needs: 'Where training needs it', check: 'Check your range', improve: 'How to improve it', note: 'Worth knowing', straight: 'straight' };
  const nameOf = (list, zh) => { const m = {}; (list || []).forEach((x) => { m[x.id] = (ZH && zh && zh[x.id] && zh[x.id].name) || x.name; }); return m; };
  let B, M, V;
  function wedge(deg) {
    const cx = 26, cy = 30, r = 22, a = Math.min(180, deg) * Math.PI / 180;
    const x = (cx + r * Math.cos(a)).toFixed(1), y = (cy - r * Math.sin(a)).toFixed(1);
    const sector = deg > 0 ? `<path class="w" d="M${cx},${cy} L${cx + r},${cy} A${r},${r} 0 0 0 ${x},${y} Z"/>` : '';
    return `<svg class="wedge" viewBox="0 0 52 36" aria-hidden="true"><path class="arc" d="M${cx + r},${cy} A${r},${r} 0 0 0 ${cx - r},${cy}"/>${sector}<path class="ax" d="M${cx - r},${cy} H${cx + r}"/></svg>`;
  }
  window.renderJoint = function (j) {
    if (!B) { B = nameOf(window.BONES, window.BONES_ZH); M = nameOf(window.MUSCLES, window.MUSCLES_ZH); V = nameOf(window.MOVEMENTS, window.MOVEMENTS_ZH); }
    const bones = j.bones.map((id) => `<a href="bones.html#${id}">${B[id] || id}</a>`).join(ZH ? '、' : ', ');
    const rows = j.moves.map((m, i) => {
      const chips = m[2].map((id) => `<a class="chip" href="muscles.html#${id}">${M[id] || id}</a>`).join('');
      return `<li>${wedge(m[1])}<div><b>${(j.moveNames && j.moveNames[i]) || m[0]}</b><div class="chips">${chips}</div></div><strong>${m[1]}°${m[1] === 0 ? `<small>${S.straight}</small>` : ''}</strong></li>`;
    }).join('');
    const needs = j.needs.map((n, i) => `<li><a class="chip" href="movements.html#${n[0]}">${V[n[0]] || n[0]}</a><span>${(j.needsText && j.needsText[i]) || n[1]}</span></li>`).join('');
    return `<h2>${j.name}</h2><p class="latin">${j.latin}</p><p class="summary">${j.summary}</p>` +
      `<dl class="facts"><div><dt>${S.type}</dt><dd>${j.type}</dd></div><div><dt>${S.bones}</dt><dd>${bones}</dd></div></dl>` +
      `<h3>${S.range}</h3><ul class="rom">${rows}</ul>` +
      `<h3>${S.stable}</h3><p>${j.stable}</p>` +
      `<h3>${S.needs}</h3><ul class="needs">${needs}</ul>` +
      `<h3>${S.check}</h3><p>${j.check}</p>` +
      `<h3>${S.improve}</h3><p>${j.improve}</p>` +
      `<h3>${S.note}</h3><p>${j.note}</p>`;
  };
})();
