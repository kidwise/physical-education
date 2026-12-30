/* Daily amounts for nutrition.html: body weight, training load and goal → protein, carbohydrate, energy and fluid. */
(function () {
  'use strict';
  const ZH = window.LANG === 'zh';
  const CARB = [[3, 5], [5, 7], [6, 10], [8, 12]];          // g per kg a day by training load (Thomas et al. 2016, Table 1)
  const PROT = { keep: [1.2, 2.0], gain: [1.6, 2.2], lose: [1.6, 2.3] };   // g per kg a day by goal
  const S = ZH ? {
    w: '体重（公斤）', load: '训练量', goal: '目标', loads: ['轻', '中', '高', '很高'], goals: { keep: '保持', gain: '增肌', lose: '减脂' },
    t: ['蛋白质', '碳水化合物', '能量', '训练前饮水'], g: '克/天', ml: '毫升',
    p: (a, b, m) => `每公斤${a}–${b}克。分成每餐约${m}克，一天四餐左右`,
    c: (a, b) => `每公斤${a}–${b}克，用于训练质量重要的日子`,
    e: { keep: ['持平', '吃到体重稳定为止'], gain: ['略有盈余', '体重缓慢上升；合适的盈余量尚无定论'], lose: (k) => ['−250 至 −500 千卡/天', `每周减重不超过约${k}公斤（体重的0.7%）`] },
    f: '训练前2–4小时内，每公斤5–10毫升'
  } : {
    w: 'Body weight, kg', load: 'Training', goal: 'Goal', loads: ['Light', 'Moderate', 'High', 'Very high'], goals: { keep: 'Maintain', gain: 'Gain muscle', lose: 'Lose fat' },
    t: ['Protein', 'Carbohydrate', 'Energy', 'Fluid before a session'], g: 'g a day', ml: 'mL',
    p: (a, b, m) => `${a}–${b} g per kg. About ${m} g at each of four or so meals`,
    c: (a, b) => `${a}–${b} g per kg, for days when training quality matters`,
    e: { keep: ['Balance', 'Eat so that weight holds steady'], gain: ['Small surplus', 'Weight rising slowly; the best surplus is not established'], lose: (k) => ['−250 to −500 kcal a day', `Lose no more than about ${k} kg a week (0.7% of body weight)`] },
    f: '5–10 mL per kg in the 2–4 hours before'
  };
  const r5 = (x) => Math.round(x / 5) * 5;
  function init(id) {
    const root = document.getElementById(id);
    const tog = (name, opts, on) => `<span class="toggle" data-k="${name}">` + opts.map(([v, l]) => `<button type="button" data-v="${v}"${v === on ? ' class="on"' : ''}>${l}</button>`).join('') + '</span>';
    root.innerHTML = '<div class="zin">' +
      `<label><span>${S.w}</span><input type="number" id="n-w" min="30" max="200" value="60" inputmode="decimal"></label>` +
      `<label><span>${S.load}</span>${tog('load', S.loads.map((l, i) => [String(i), l]), '1')}</label>` +
      `<label><span>${S.goal}</span>${tog('goal', Object.entries(S.goals), 'keep')}</label></div><div class="zout"></div>`;
    const st = { load: '1', goal: 'keep' }, out = root.querySelector('.zout'), w = root.querySelector('#n-w');
    function draw() {
      const kg = Math.min(200, Math.max(30, +w.value || 60));
      const p = PROT[st.goal], c = CARB[+st.load];
      const e = st.goal === 'lose' ? S.e.lose((kg * 0.007).toFixed(1)) : S.e[st.goal];
      const tiles = [
        [S.t[0], `${r5(kg * p[0])}–${r5(kg * p[1])}<small> ${S.g}</small>`, S.p(p[0], p[1], `${Math.round(kg * 0.3)}–${Math.round(kg * 0.4)}`)],
        [S.t[1], `${r5(kg * c[0])}–${r5(kg * c[1])}<small> ${S.g}</small>`, S.c(c[0], c[1])],
        [S.t[2], `<span class="word">${e[0]}</span>`, e[1]],
        [S.t[3], `${r5(kg * 5)}–${r5(kg * 10)}<small> ${S.ml}</small>`, S.f]
      ];
      out.innerHTML = tiles.map((t) => `<div class="zone z0" style="flex:1 1 0"><b>${t[0]}</b><strong>${t[1]}</strong><span>${t[2]}</span></div>`).join('');
    }
    root.querySelectorAll('.toggle').forEach((t) => t.addEventListener('click', (ev) => {
      const b = ev.target.closest('button'); if (!b) return;
      st[t.dataset.k] = b.dataset.v; t.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); draw();
    }));
    w.addEventListener('input', draw);
    const h = location.hash.slice(1).split('-');   // nutrition.html#70-2-lose for a filled example
    if (h.length === 3 && CARB[+h[1]] && PROT[h[2]]) {
      w.value = h[0]; st.load = h[1]; st.goal = h[2];
      root.querySelectorAll('.toggle').forEach((t) => t.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x.dataset.v === st[t.dataset.k])));
    }
    draw();
  }
  window.Nutrition = { init };
})();
