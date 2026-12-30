/* Self-check panel for older.html: 30-second chair stand, tandem stand and timed up and go against CDC STEADI reference values. */
(function () {
  'use strict';
  const ZH = window.LANG === 'zh';
  const AGES = ['60–64', '65–69', '70–74', '75–79', '80–84', '85–89', '90–94'];
  // Below-average cut-offs for the 30-second chair stand (CDC STEADI, from Rikli & Jones): a score lower than this is below average.
  const CUT = { m: [14, 12, 12, 11, 10, 8, 7], f: [12, 11, 10, 10, 9, 8, 4] };
  const S = ZH ? {
    sex: '性别', f: '女', m: '男', age: '年龄', chair: '坐站次数（30秒）', tandem: '前后脚站立（秒）', tug: '起立行走（秒）',
    t: ['坐站测试', '前后脚站立', '起立行走计时'], unit: ['次', '秒', '秒'],
    ref: [(c, a, s) => `${a}岁${s}：少于${c}次为低于平均水平`, () => '保持不到10秒：跌倒风险增加', () => '12秒或以上：有跌倒风险'],
    ok: ['达到或高于平均水平', '保持了10秒', '少于12秒'], low: ['低于平均水平：先练腿部力量', '不到10秒：先练平衡', '12秒或以上：力量和平衡都要练'],
    empty: '填入你的结果'
  } : {
    sex: 'Sex', f: 'Woman', m: 'Man', age: 'Age', chair: 'Chair stands in 30 s', tandem: 'Tandem stand, seconds', tug: 'Up and go, seconds',
    t: ['Chair stand', 'Tandem stand', 'Timed up and go'], unit: ['stands', 's', 's'],
    ref: [(c, a, s) => `${s} aged ${a}: fewer than ${c} is below average`, () => 'Less than 10 seconds: higher risk of falling', () => '12 seconds or more: at risk of falling'],
    ok: ['Average or above', 'Held for 10 seconds', 'Under 12 seconds'], low: ['Below average: leg strength comes first', 'Under 10 seconds: balance comes first', '12 seconds or more: train strength and balance'],
    empty: 'Enter your result'
  };
  function init(id) {
    const root = document.getElementById(id);
    root.innerHTML = '<div class="zin">' +
      `<label><span>${S.sex}</span><span class="toggle" id="k-sex"><button type="button" data-v="f" class="on">${S.f}</button><button type="button" data-v="m">${S.m}</button></span></label>` +
      `<label><span>${S.age}</span><select id="k-age">${AGES.map((a, i) => `<option value="${i}"${i === 2 ? ' selected' : ''}>${a}</option>`).join('')}</select></label>` +
      `<label><span>${S.chair}</span><input type="number" id="k-chair" min="0" max="40" placeholder="—" inputmode="numeric"></label>` +
      `<label><span>${S.tandem}</span><input type="number" id="k-tandem" min="0" max="10" placeholder="—" inputmode="numeric"></label>` +
      `<label><span>${S.tug}</span><input type="number" id="k-tug" min="1" max="120" placeholder="—" inputmode="decimal" step="0.1"></label></div>` +
      '<div class="zout"></div>';
    const q = (s) => root.querySelector(s), out = q('.zout');
    let sex = 'f';
    function draw() {
      const ai = +q('#k-age').value, cut = CUT[sex][ai];
      const vals = [q('#k-chair').value, q('#k-tandem').value, q('#k-tug').value].map((v) => (v === '' || isNaN(+v) || +v < 0 ? null : +v));
      const pass = [vals[0] === null ? null : vals[0] >= cut, vals[1] === null ? null : vals[1] >= 10, vals[2] === null ? null : vals[2] < 12];
      const refs = [S.ref[0](cut, AGES[ai], ZH ? (sex === 'f' ? '女性' : '男性') : (sex === 'f' ? 'Women' : 'Men')), S.ref[1](), S.ref[2]()];
      out.innerHTML = S.t.map((t, i) => {
        const p = pass[i], cls = p === null ? 'z0' : p ? 'z1' : 'z3';
        const big = vals[i] === null ? '—' : `${vals[i]}<small> ${S.unit[i]}</small>`;
        return `<div class="zone ${cls}" style="flex:1 1 0"><b>${t}</b><strong>${big}</strong><span>${p === null ? S.empty : p ? S.ok[i] : S.low[i]}</span><em>${refs[i]}</em></div>`;
      }).join('');
    }
    q('#k-sex').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      sex = b.dataset.v; q('#k-sex').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); draw();
    });
    root.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', draw));
    const h = location.hash.slice(1).split('-');   // older.html#m-3-9-6-14 for a filled example
    if (h.length === 5 && (h[0] === 'm' || h[0] === 'f')) {
      sex = h[0]; q('#k-sex').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x.dataset.v === sex));
      q('#k-age').value = h[1]; q('#k-chair').value = h[2]; q('#k-tandem').value = h[3]; q('#k-tug').value = h[4];
    }
    draw();
  }
  window.Older = { init };
})();
