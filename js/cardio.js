/* Heart-rate zone calculator: age or a measured maximum → three zones in beats per minute. */
(function () {
  'use strict';
  const ZH = window.LANG === 'zh';
  const S = ZH ? {
    age: '年龄', max: '实测最大心率（可选）', bpm: '次/分', est: (n) => `估算最大心率：${n} 次/分（208 − 0.7 × 年龄）。个体差异约为 ±10 次/分。`,
    meas: (n) => `使用你实测的最大心率：${n} 次/分。`,
    zones: [['轻松', '能说完整的句子', '60–75%'], ['中等', '只能说短句', '76–87%'], ['高强度', '只能说几个字', '88–100%']]
  } : {
    age: 'Age', max: 'Measured maximum (optional)', bpm: 'bpm', est: (n) => `Estimated maximum: ${n} bpm (208 − 0.7 × age). Individual values vary by about ±10 bpm.`,
    meas: (n) => `Using your measured maximum: ${n} bpm.`,
    zones: [['Easy', 'You can speak in full sentences', '60–75%'], ['Moderate', 'Short phrases only', '76–87%'], ['Hard', 'A few words at most', '88–100%']]
  };
  const BANDS = [[0.60, 0.75], [0.76, 0.87], [0.88, 1]];
  function init(id) {
    const root = document.getElementById(id);
    root.innerHTML = `<div class="zin"><label><span>${S.age}</span><input type="number" id="z-age" min="15" max="90" value="35" inputmode="numeric"></label>` +
      `<label><span>${S.max}</span><input type="number" id="z-max" min="120" max="220" placeholder="—" inputmode="numeric"></label></div>` +
      '<div class="zout"></div><p class="znote"></p>';
    const age = root.querySelector('#z-age'), mx = root.querySelector('#z-max'), out = root.querySelector('.zout'), note = root.querySelector('.znote');
    function draw() {
      const a = Math.min(90, Math.max(15, +age.value || 35)), m = +mx.value;
      const measured = m >= 120 && m <= 220;
      const max = measured ? Math.round(m) : Math.round(208 - 0.7 * a);
      out.innerHTML = S.zones.map((z, i) => {
        const lo = Math.round(max * BANDS[i][0]), hi = Math.round(max * BANDS[i][1]);
        return `<div class="zone z${i + 1}" style="flex:${Math.round((BANDS[i][1] - BANDS[i][0] + 0.06) * 100)} 1 0"><b>${z[0]}</b><strong>${lo}–${hi}<small> ${S.bpm}</small></strong><span>${z[1]}</span><em>${z[2]}</em></div>`;
      }).join('');
      note.textContent = measured ? S.meas(max) : S.est(max);
    }
    age.addEventListener('input', draw); mx.addEventListener('input', draw); draw();
  }
  window.Cardio = { init };
})();
