/* Life-stage selector for women.html. Each stage: what changes, what to do, when to see a clinician. */
(function () {
  'use strict';
  const ZH = window.LANG === 'zh';
  const H = ZH ? ['有什么变化', '怎么练', '出现以下情况请就医'] : ['What changes', 'What to do', 'See a clinician if'];
  const STAGES = [
    {
      id: 'cycle', en: 'Regular cycles', zh: '月经规律的阶段',
      a: { en: ['Hormones rise and fall across each cycle. Measured effects on strength and performance are trivial on average, but some women feel clearly worse on certain days.', 'Bone mass peaks by about 30. These are the years to build it and hold it.'],
        zh: ['激素在每个周期中起伏。平均来看，它对力量和运动表现的影响微乎其微，但有些女性在某些日子里确实明显感觉更差。', '骨量在30岁左右达到峰值。这些年是积累并保持骨量的时期。'] },
      b: { en: ['Follow the <a href="programs.html">strength plans</a> as written, with two or more strength days a week.', 'Add impact twice a week for bone: a few sets of ten jumps, hops or skips.', 'On a bad day, reduce the load or the number of sets and keep the session. Note the day; your own pattern is more useful than a general rule.', 'Train the pelvic floor, especially if you run or jump.'],
        zh: ['按原样执行<a href="programs.html">力量训练计划</a>，每周两天或以上。', '为了骨骼，每周加入两次冲击性练习：几组、每组十次的双脚跳、单脚跳或跳绳。', '状态不好的日子，减少重量或组数，但不要取消训练。把这一天记下来；你自己的规律比通用的规则更有用。', '训练盆底肌，尤其是经常跑跳的人。'] },
      c: { en: ['Periods stop for three months or more, or become much less frequent, when you are not pregnant. This can mean you are eating too little for your training, which weakens bone.', 'Bleeding is heavy enough to leave you tired or breathless: low iron is common and treatable.'],
        zh: ['在没有怀孕的情况下，月经停止三个月或更久，或者周期明显变长。这可能说明相对于训练量吃得太少，会使骨骼变弱。', '月经量大到让你疲乏或气短：缺铁很常见，而且可以治疗。'] }
    },
    {
      id: 'pregnancy', en: 'Pregnancy', zh: '孕期',
      a: { en: ['Blood volume and resting heart rate rise, ligaments loosen, and the centre of mass moves forward as the abdomen grows.', 'Exercise in an uncomplicated pregnancy is recommended. The Canadian guideline links it with a lower risk of pre-eclampsia, high blood pressure, gestational diabetes, caesarean birth, urinary incontinence and depression, and finds no link with miscarriage, preterm birth or low birth weight.'],
        zh: ['血容量和静息心率上升，韧带变松，随着腹部增大，身体重心前移。', '在没有并发症的孕期，运动受到推荐。加拿大指南指出，它与子痫前期、高血压、妊娠期糖尿病、剖宫产、尿失禁和抑郁的风险降低相关，而与流产、早产或低出生体重无关。'] },
      b: { en: ['Aim for at least 150 minutes of moderate activity a week, on three or more days, combining aerobic and strength work.', 'Keep lifting at an effort where you can breathe throughout and could still talk. This is a time to maintain, not to set records.', 'Change exercises as they become uncomfortable: lying on the front first, and lying flat on the back if it makes you light-headed.', 'Avoid activities with a high risk of falling, scuba diving, and exercise in excessive heat.', 'Train the pelvic floor every day.'],
        zh: ['目标是每周至少150分钟中等强度运动，分布在三天或更多天，有氧和力量训练相结合。', '继续做力量训练，强度以全程能顺畅呼吸、还能说话为准。这段时间是为了保持，而不是创造纪录。', '当某些动作变得不舒服时就更换：先是俯卧的动作；如果仰卧平躺让你头晕，也要调整。', '避免跌倒风险高的活动和水肺潜水，不要在过热的环境中运动。', '每天训练盆底肌。'] },
      c: { en: ['Before you start, if you have any pregnancy complication or medical condition. Some, such as pre-eclampsia, ruptured membranes or placenta praevia after 28 weeks, are reasons not to exercise.', 'During exercise, stop and call your maternity team for vaginal bleeding, leaking fluid or regular painful contractions, or if you feel unwell in a way that does not settle with rest.'],
        zh: ['开始之前，如果你有任何妊娠并发症或其他疾病。其中一些情况不适合运动，例如子痫前期、胎膜破裂或孕28周后的前置胎盘。', '运动中出现阴道出血、流液或规律的疼痛性宫缩，或者感到不适且休息后不缓解，应停止运动并联系产科医护人员。'] }
    },
    {
      id: 'postpartum', en: 'After birth', zh: '产后',
      a: { en: ['The pelvic floor and abdominal wall have been stretched and need months to recover, after a vaginal birth or a caesarean.', 'Sleep is short and broken, which slows recovery from training.'],
        zh: ['无论是顺产还是剖宫产，盆底和腹壁都被拉伸过，需要数月才能恢复。', '睡眠时间短而且零碎，这会减慢训练后的恢复。'] },
      b: { en: ['Start with walking and daily pelvic floor training as soon as you feel able.', 'Return in stages: body-weight exercises first, then the <a href="programs.html#2-none-full">two-day body-weight plan</a>, then added load.', 'Build up to 120 minutes of moderate to vigorous activity a week, as the Canadian postpartum guideline recommends.', 'Keep to low-impact exercise for the first three months. UK physiotherapy guidance advises against running before then, and suggests returning between three and six months once you can walk for 30 minutes, balance and squat on one leg, and jog on the spot without leaking, heaviness or pain.', 'Progress more slowly than before pregnancy. Count sleep as part of training.'],
        zh: ['一旦觉得可以，就从步行和每天的盆底肌训练开始。', '分阶段恢复：先做自重练习，然后是<a href="programs.html#2-none-full">每周两天的自重计划</a>，再逐步加重量。', '按照加拿大产后指南的建议，逐步增加到每周120分钟中等到高强度运动。', '最初三个月只做低冲击运动。英国的物理治疗指南不建议在此之前跑步，并建议在产后三到六个月之间恢复，前提是步行30分钟、单腿站立和单腿蹲、原地慢跑时都没有漏尿、坠胀感或疼痛。', '进度要比怀孕前慢。把睡眠也当作训练的一部分。'] },
      c: { en: ['You leak urine, or feel heaviness or a bulge in the vagina, during or after exercise.', 'The abdomen domes along the midline when you sit up, or a caesarean or perineal wound is painful.', 'A pelvic health physiotherapist can assess all of these.'],
        zh: ['运动中或运动后漏尿，或感到阴道有坠胀感或有东西膨出。', '起身时腹部中线隆起，或者剖宫产或会阴伤口疼痛。', '盆底康复治疗师可以评估以上所有情况。'] }
    },
    {
      id: 'menopause', en: 'Perimenopause and after', zh: '围绝经期及以后',
      a: { en: ['Oestrogen falls. Bone is lost fastest from about one year before the final period to two years after it, then more slowly.', 'Muscle and power decline with age and need a stronger signal to keep. Sleep and temperature control can be disturbed, so recovery varies from week to week.'],
        zh: ['雌激素下降。骨量在末次月经前约一年到其后两年之间流失最快，之后变慢。', '肌肉和爆发力随年龄下降，需要更强的刺激才能保持。睡眠和体温调节可能受到干扰，因此恢复状况每周都有变化。'] },
      b: { en: ['Make strength training the priority: two or three days a week, with loads that are heavy for you in the 6–10 range.', 'Keep or add impact if your joints and pelvic floor tolerate it. In women with low bone mass, eight months of supervised heavy lifting and impact raised spine bone density by 2.9% while it fell by 1.2% in the comparison group.', 'Lift some loads fast, and keep up balance work: single-leg exercises and carries.', 'Keep aerobic work for the heart, and eat enough protein.'],
        zh: ['把力量训练放在首位：每周两到三天，用对你来说较重、能做6–10次的重量。', '如果关节和盆底能够承受，就保留或加入冲击性练习。在骨量偏低的女性中，八个月有人指导的大重量力量训练加冲击训练，使脊柱骨密度提高了2.9%，而对照组下降了1.2%。', '部分动作要快速发力，并坚持平衡练习：单腿动作和负重行走。', '为了心脏，保留有氧训练；并摄入足够的蛋白质。'] },
      c: { en: ['You have had a fracture from a minor fall, have lost height, or have been told you have osteoporosis: train under supervision, and avoid loaded forward bending of the spine.', 'Any bleeding after menopause.'],
        zh: ['轻微跌倒就发生过骨折、身高变矮，或被告知患有骨质疏松：应在专业指导下训练，并避免负重状态下脊柱向前弯曲。', '绝经后出现任何出血。'] }
    }
  ];
  function init(id) {
    const root = document.getElementById(id);
    const tabs = document.createElement('div'); tabs.className = 'toggle stage-tabs'; tabs.setAttribute('role', 'group');
    const out = document.createElement('div'); out.className = 'stage-out';
    root.append(tabs, out);
    STAGES.forEach((s) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = s.id; b.textContent = ZH ? s.zh : s.en; tabs.appendChild(b); });
    const L = ZH ? 'zh' : 'en', ul = (a) => '<ul>' + a.map((x) => `<li>${x}</li>`).join('') + '</ul>';
    function show(sid, push) {
      const s = STAGES.find((x) => x.id === sid) || STAGES[0];
      tabs.querySelectorAll('button').forEach((b) => { const on = b.dataset.id === s.id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      out.innerHTML = `<div><h3>${H[0]}</h3>${ul(s.a[L])}</div><div class="do"><h3>${H[1]}</h3>${ul(s.b[L])}</div><div class="warn"><h3>${H[2]}</h3>${ul(s.c[L])}</div>`;
      if (push && history.replaceState) history.replaceState(null, '', '#' + s.id);
    }
    tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.id, true); });
    show(location.hash.slice(1));
  }
  window.Women = { init };
})();
