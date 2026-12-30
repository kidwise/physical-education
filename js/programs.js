/* Plan picker: days per week × equipment × session length → a week of sessions. */
(function () {
  'use strict';
  const LANG = window.LANG === 'zh' ? 'zh' : 'en';
  const t = (v) => (v && typeof v === 'object' ? v[LANG] || v.en : v);
  const STR = {
    en: {
      days: 'Days a week', equip: 'Equipment', time: 'Session length', none: 'Body weight', db: 'Dumbbells', gym: 'Gym', full: 'Full', short: '20 minutes',
      week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], rest: 'Rest or walk', min: (n) => `about ${n} min`, sets: 'sets × reps',
      need: 'You need', perWeek: 'Hard sets per pattern each week', acc: 'Accessory', pair: 'Pair exercises 1 and 2 back to back to save time.',
      setsWk: (n) => `${n} sets`
    },
    zh: {
      days: '每周天数', equip: '器械', time: '每次时长', none: '自重', db: '哑铃', gym: '健身房', full: '完整', short: '20分钟',
      week: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'], rest: '休息或步行', min: (n) => `约${n}分钟`, sets: '组数 × 次数',
      need: '所需条件', perWeek: '每种动作模式每周的有效组数', acc: '辅助动作', pair: '把第1和第2个动作交替进行，可以节省时间。',
      setsWk: (n) => `${n}组`
    }
  }[LANG];

  function init(cfg) {
    const P = cfg.data, root = document.getElementById(cfg.mount);
    const zh = (LANG === 'zh' && cfg.movesZh) || {};
    const moveName = {}; cfg.moves.forEach((m) => { moveName[m.id] = (zh[m.id] && zh[m.id].name) || m.name; });
    const state = { days: '3', equip: 'db', time: 'full' };
    const h = location.hash.slice(1).split('-');
    if (P.plans[h[0]] && P.equipment[h[1]] && (h[2] === 'full' || h[2] === 'short')) { state.days = h[0]; state.equip = h[1]; state.time = h[2]; }

    const controls = document.createElement('div'); controls.className = 'pickers';
    const out = document.createElement('div'); out.className = 'plan';
    root.append(controls, out);
    const groups = [['days', Object.keys(P.plans)], ['equip', ['none', 'db', 'gym']], ['time', ['full', 'short']]];
    groups.forEach(([key, opts]) => {
      const g = document.createElement('div'); g.className = 'picker';
      g.innerHTML = `<span>${STR[key]}</span><div class="toggle" role="group" aria-label="${STR[key]}">` +
        opts.map((o) => `<button type="button" data-key="${key}" data-v="${o}">${STR[o] || o}</button>`).join('') + '</div>';
      controls.appendChild(g);
    });
    controls.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      state[b.dataset.key] = b.dataset.v; draw();
      if (history.replaceState) history.replaceState(null, '', `#${state.days}-${state.equip}-${state.time}`);
    });

    function draw() {
      controls.querySelectorAll('button').forEach((b) => { const on = state[b.dataset.key] === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      const plan = P.plans[state.days], short = state.time === 'short';
      const perMove = {};
      const sessions = plan.sessions.map((s) => {
        const ids = short ? s.slots.slice(0, plan.core) : s.slots;
        let sets = 0;
        const rows = ids.map((id, i) => {
          const sl = P.slots[id], d = P.dose[sl.kind][state.time];
          sets += d[0];
          if (sl.move) perMove[sl.move] = (perMove[sl.move] || 0) + d[0];
          const tag = sl.move ? `<a class="tag" href="${cfg.movesUrl}#${sl.move}">${moveName[sl.move]}</a>` : `<span class="tag">${STR.acc}</span>`;
          return `<li><span class="num">${i + 1}</span><div><b>${t(sl[state.equip])}</b>${tag}</div><span class="dose-n">${d[0]} × ${t(d[1])}</span></li>`;
        }).join('');
        const mins = Math.round((sets * (short ? 2.2 : 2.6) + (short ? 5 : 7)) / 5) * 5;
        return `<section class="session"><header><h3>${t(s.name)}</h3><span>${STR.min(mins)}</span></header><ol>${rows}</ol>` +
          (short ? `<p class="pair">${STR.pair}</p>` : '') + '</section>';
      });
      const week = STR.week.map((d, i) => {
        const k = plan.days.indexOf(i);
        return `<div class="day${k >= 0 ? ' on' : ''}"><span>${d}</span><b>${k >= 0 ? t(plan.sessions[k].name) : STR.rest}</b></div>`;
      }).join('');
      const max = Math.max(...Object.values(perMove));
      const bars = cfg.moves.filter((m) => perMove[m.id]).map((m) =>
        `<a href="${cfg.movesUrl}#${m.id}"><span>${moveName[m.id]}</span><i><em style="width:${perMove[m.id] / max * 100}%"></em></i><b>${STR.setsWk(perMove[m.id])}</b></a>`).join('');
      out.innerHTML = `<div class="week">${week}</div><div class="sessions n${sessions.length}">${sessions.join('')}</div>` +
        `<div class="plan-foot"><div><h4>${STR.need}</h4><p>${t(P.equipment[state.equip])}</p></div><div><h4>${STR.perWeek}</h4><div class="bars">${bars}</div></div></div>`;
    }
    draw();
  }
  window.Programs = { init };
})();
