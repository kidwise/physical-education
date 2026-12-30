/* Growth-stage selector for young.html. Each stage: what is happening, what to do, when to get advice. */
(function () {
  'use strict';
  const ZH = window.LANG === 'zh';
  const H = ZH ? ['身体在发生什么', '怎么做', '出现以下情况请咨询'] : ['What is happening', 'What to do', 'Get advice if'];
  const STAGES = [
    {
      id: 'child', en: 'Before the growth spurt', zh: '生长突增之前',
      a: { en: ['Growth is steady. The nervous system is developing fast, so this is the best time to learn skills: running, jumping, throwing, catching, climbing, balancing and swimming.', 'Strength improves through better coordination, not bigger muscle. Girls and boys differ little in strength and should train the same way.'],
        zh: ['生长平稳。神经系统发育很快，所以这是学习技能的最佳时期：跑、跳、投、接、攀爬、平衡和游泳。', '力量的提高来自更好的协调，而不是肌肉变大。女孩和男孩的力量差别很小，训练方式应当相同。'] },
      b: { en: ['Play many sports and games. Variety builds more skills than one sport does.', 'Include jumping, hopping and skipping most days. These load the bones.', 'Teach the <a href="movements.html">basic movements</a> with body weight: squat, lunge, push-up, pulling on a bar or rope, carrying and crawling.', 'Keep sessions short and playful. Stop while it is still fun.'],
        zh: ['参加多种运动和游戏。多样化比单一项目能培养更多技能。', '大多数日子里都安排双脚跳、单脚跳和跳绳。这些活动给骨骼施加负荷。', '用自重教<a href="movements.html">基本动作</a>：深蹲、弓步、俯卧撑、在单杠或绳子上拉、搬运和爬行。', '训练要短、要有游戏性。在还有趣的时候就结束。'] },
      c: { en: ['The child avoids activity because movements that peers find easy are hard for them.', 'There is a limp, or pain that returns with every session.'],
        zh: ['同龄人觉得容易的动作，孩子觉得很难，因而回避活动。', '出现跛行，或每次活动都会出现疼痛。'] }
    },
    {
      id: 'spurt', en: 'During the growth spurt', zh: '生长突增期间',
      a: { en: ['Height increases quickly for about two years, at about 12 in girls and 14 in boys on average. Bones lengthen before muscles and tendons catch up.', 'Coordination can drop for a time as the limbs lengthen. Studies agree this happens around the fastest growth, but how common it is is not well measured.', 'The points where tendons attach to growing bone are sensitive to repeated load, especially below the knee and at the heel.', 'Bone is being laid down faster than at any other time of life.'],
        zh: ['身高在大约两年内快速增长，平均而言女孩在12岁左右、男孩在14岁左右。骨骼先变长，肌肉和肌腱随后才跟上。', '随着四肢变长，协调性可能暂时下降。研究一致认为这出现在生长最快的时候，但它有多普遍还没有很好的数据。', '肌腱附着在生长中骨骼上的部位对重复负荷很敏感，尤其是膝盖下方和脚跟。', '骨量积累的速度比一生中任何其他时期都快。'] },
      b: { en: ['Keep training, and go back to technique. Relearn the squat, the landing and the sprint with the new limb lengths.', 'Keep strength training two or three days a week. This is when it does most for bone.', 'Watch the total amount of running and jumping, and reduce it when growing points hurt. Do not train through that pain.', 'Do not compare a late developer with an early one. Early developers are bigger and stronger for a few years, and the difference closes later.', 'Protect sleep: 8–10 hours for teenagers.'],
        zh: ['继续训练，并回到技术上来。用新的肢体长度重新学习深蹲、落地和冲刺。', '保持每周两到三天的力量训练。这时它对骨骼的作用最大。', '留意跑跳的总量，生长部位疼痛时就减少。不要忍着这种疼痛训练。', '不要把发育晚的孩子和发育早的孩子相比。发育早的孩子在几年内更高更壮，之后差距会缩小。', '保证睡眠：青少年需要8–10小时。'] },
      c: { en: ['Pain below the kneecap or at the heel lasts more than two weeks or causes a limp.', 'There is back pain that is worse when bending backward.', 'A girl is training hard and losing weight, or her periods have not started by 15.'],
        zh: ['髌骨下方或脚跟的疼痛持续两周以上，或导致跛行。', '腰背疼痛，并且向后弯腰时加重。', '女孩训练量很大而体重下降，或到15岁月经仍未来潮。'] }
    },
    {
      id: 'teen', en: 'After the growth spurt', zh: '生长突增之后',
      a: { en: ['Growth slows and stops. Hormones now allow muscle to grow in response to training, more so in boys.', 'Bone keeps gaining density into the twenties.', 'Girls’ risk of knee ligament injury rises after puberty. See <a href="women.html">training as a woman</a>.'],
        zh: ['生长减慢并停止。激素现在使肌肉能够随训练而增长，男孩更明显。', '骨密度会继续增加，直到二十多岁。', '青春期之后，女孩膝关节韧带受伤的风险上升。见<a href="women.html">女性训练</a>。'] },
      b: { en: ['Train like an adult beginner. The <a href="programs.html">strength plans</a> and the <a href="principles.html">principles</a> on this site apply.', 'Add weight step by step once technique is consistent.', 'Keep jumping and landing practice in the warm-up, especially for girls in sports with cutting and jumping.', 'A young athlete can begin to focus on one sport now. Keep one or two days a week away from it, and two or three months a year.', 'Eat enough for both growth and training.'],
        zh: ['像成年初学者一样训练。本站的<a href="programs.html">力量训练计划</a>和<a href="principles.html">训练原理</a>都适用。', '动作稳定之后，再一步一步加重量。', '在热身中保留跳跃和落地练习，尤其是参加有变向和跳跃的运动的女孩。', '年轻运动员现在可以开始专注于一个项目。每周留出一两天、每年留出两三个月不练这个项目。', '吃够，既要满足生长，也要满足训练。'] },
      c: { en: ['Periods stop for three months or become irregular with hard training.', 'The same injury keeps coming back.', 'There is pressure to use supplements or drugs to gain muscle or lose weight.'],
        zh: ['在大量训练的情况下停经三个月，或月经变得不规律。', '同一处损伤反复出现。', '感到要靠补剂或药物来增肌或减重的压力。'] }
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
  window.Young = { init };
})();
