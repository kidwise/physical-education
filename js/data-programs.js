/* Training plans. Each session is a list of slots; a slot names a movement pattern (ids from
   data-movements.js) and one exercise per equipment level. Text is { en, zh }. */
window.PROGRAMS = {
  // kind → sets × reps, full and short versions
  dose: {
    main: { full: [3, '6–10'], short: [2, '6–10'] },
    acc: { full: [3, '10–15'], short: [2, '10–15'] },
    hold: { full: [3, { en: '20–30 s', zh: '20–30 秒' }], short: [2, { en: '20–30 s', zh: '20–30 秒' }] },
    carry: { full: [3, { en: '30 m', zh: '30 米' }], short: [2, { en: '30 m', zh: '30 米' }] }
  },
  slots: {
    squat: { move: 'squat', kind: 'main',
      none: { en: 'Body-weight squat, 3 seconds down', zh: '自重深蹲，3秒下蹲' }, db: { en: 'Goblet squat', zh: '高脚杯深蹲' }, gym: { en: 'Back squat', zh: '颈后深蹲' } },
    squat2: { move: 'squat', kind: 'main',
      none: { en: 'Step-up onto a chair', zh: '登椅' }, db: { en: 'Goblet squat, heels raised', zh: '垫高脚跟的高脚杯深蹲' }, gym: { en: 'Leg press or front squat', zh: '腿举或颈前深蹲' } },
    hinge: { move: 'hinge', kind: 'main',
      none: { en: 'Single-leg Romanian deadlift', zh: '单腿罗马尼亚硬拉' }, db: { en: 'Dumbbell Romanian deadlift', zh: '哑铃罗马尼亚硬拉' }, gym: { en: 'Deadlift or Romanian deadlift', zh: '硬拉或罗马尼亚硬拉' } },
    bridge: { move: 'hinge', kind: 'acc',
      none: { en: 'Single-leg glute bridge', zh: '单腿臀桥' }, db: { en: 'Hip thrust with a dumbbell', zh: '哑铃臀推' }, gym: { en: 'Barbell hip thrust', zh: '杠铃臀推' } },
    ham: { move: 'hinge', kind: 'acc',
      none: { en: 'Sliding leg curl (heels on a towel)', zh: '滑动腿弯举（脚跟踩毛巾）' }, db: { en: 'Sliding leg curl (heels on a towel)', zh: '滑动腿弯举（脚跟踩毛巾）' }, gym: { en: 'Leg curl', zh: '腿弯举' } },
    lunge: { move: 'lunge', kind: 'acc',
      none: { en: 'Split squat', zh: '分腿蹲' }, db: { en: 'Dumbbell split squat', zh: '哑铃分腿蹲' }, gym: { en: 'Rear-foot-elevated split squat', zh: '后脚抬高分腿蹲' } },
    lunge2: { move: 'lunge', kind: 'acc',
      none: { en: 'Reverse lunge', zh: '后撤弓步' }, db: { en: 'Dumbbell reverse lunge', zh: '哑铃后撤弓步' }, gym: { en: 'Walking lunge or step-up', zh: '行进弓步或登阶' } },
    pushH: { move: 'push-horizontal', kind: 'main',
      none: { en: 'Push-up (hands raised if needed)', zh: '俯卧撑（必要时垫高双手）' }, db: { en: 'Dumbbell bench press', zh: '哑铃卧推' }, gym: { en: 'Bench press', zh: '卧推' } },
    pushH2: { move: 'push-horizontal', kind: 'acc',
      none: { en: 'Close-grip or feet-raised push-up', zh: '窄距或垫高双脚的俯卧撑' }, db: { en: 'Incline dumbbell press', zh: '上斜哑铃推举' }, gym: { en: 'Incline dumbbell press or dip', zh: '上斜哑铃推举或双杠臂屈伸' } },
    pushV: { move: 'push-vertical', kind: 'main',
      none: { en: 'Pike push-up', zh: '屈体俯卧撑' }, db: { en: 'Standing dumbbell press', zh: '站姿哑铃推举' }, gym: { en: 'Overhead press', zh: '过顶推举' } },
    pullH: { move: 'pull-horizontal', kind: 'main',
      none: { en: 'Inverted row under a sturdy table', zh: '在结实的桌子下做反向划船' }, db: { en: 'One-arm dumbbell row', zh: '单臂哑铃划船' }, gym: { en: 'Barbell or cable row', zh: '杠铃或绳索划船' } },
    pullH2: { move: 'pull-horizontal', kind: 'acc',
      none: { en: 'Inverted row, 3 seconds down', zh: '反向划船，3秒下放' }, db: { en: 'Chest-supported dumbbell row', zh: '俯卧哑铃划船' }, gym: { en: 'Chest-supported row', zh: '胸部支撑划船' } },
    pullV: { move: 'pull-vertical', kind: 'main',
      none: { en: 'Pull-up, band-assisted or slow lowering', zh: '引体向上（弹力带辅助或慢速下放）' }, db: { en: 'Pull-up, band-assisted or slow lowering', zh: '引体向上（弹力带辅助或慢速下放）' }, gym: { en: 'Lat pulldown or pull-up', zh: '高位下拉或引体向上' } },
    carry: { move: 'carry', kind: 'carry',
      none: { en: 'Carry a loaded backpack or two heavy bags', zh: '背负重背包或提两个重袋子行走' }, db: { en: 'Farmer’s carry', zh: '农夫行走' }, gym: { en: 'Farmer’s carry', zh: '农夫行走' } },
    plank: { move: 'trunk', kind: 'hold',
      none: { en: 'Plank', zh: '平板支撑' }, db: { en: 'Plank', zh: '平板支撑' }, gym: { en: 'Plank or ab-wheel rollout', zh: '平板支撑或健腹轮' } },
    side: { move: 'trunk', kind: 'hold',
      none: { en: 'Side plank, each side', zh: '侧平板，每侧' }, db: { en: 'Side plank, each side', zh: '侧平板，每侧' }, gym: { en: 'Side plank, each side', zh: '侧平板，每侧' } },
    rot: { move: 'trunk', kind: 'acc',
      none: { en: 'Bird dog, each side', zh: '鸟狗式，每侧' }, db: { en: 'Bird dog, each side', zh: '鸟狗式，每侧' }, gym: { en: 'Pallof press, each side', zh: '帕洛夫推，每侧' } },
    calf: { move: null, kind: 'acc',
      none: { en: 'Single-leg calf raise on a step', zh: '台阶单腿提踵' }, db: { en: 'Single-leg calf raise, holding a dumbbell', zh: '持哑铃单腿提踵' }, gym: { en: 'Standing calf raise', zh: '站姿提踵' } },
    delt: { move: null, kind: 'acc',
      none: { en: 'Prone Y-raise', zh: '俯卧Y字上举' }, db: { en: 'Lateral raise', zh: '侧平举' }, gym: { en: 'Lateral raise or face pull', zh: '侧平举或面拉' } }
  },
  // days per week → which weekdays (0 = Monday) and the sessions; the first `core` slots make the short version
  plans: {
    2: { days: [0, 3], core: 3, sessions: [
      { name: { en: 'Session A', zh: '训练 A' }, slots: ['squat', 'pushH', 'pullH', 'bridge', 'plank', 'carry'] },
      { name: { en: 'Session B', zh: '训练 B' }, slots: ['hinge', 'pushV', 'pullV', 'lunge', 'side'] }
    ] },
    3: { days: [0, 2, 4], core: 3, sessions: [
      { name: { en: 'Session A', zh: '训练 A' }, slots: ['squat', 'pushH', 'pullH', 'bridge', 'plank'] },
      { name: { en: 'Session B', zh: '训练 B' }, slots: ['hinge', 'pushV', 'pullV', 'lunge', 'side'] },
      { name: { en: 'Session C', zh: '训练 C' }, slots: ['squat2', 'pushH2', 'pullH2', 'ham', 'rot', 'carry'] }
    ] },
    4: { days: [0, 1, 3, 4], core: 3, sessions: [
      { name: { en: 'Upper 1', zh: '上肢 1' }, slots: ['pushH', 'pullH', 'pushV', 'pullV', 'plank'] },
      { name: { en: 'Lower 1', zh: '下肢 1' }, slots: ['squat', 'hinge', 'lunge', 'calf', 'carry'] },
      { name: { en: 'Upper 2', zh: '上肢 2' }, slots: ['pushV', 'pullV', 'pushH2', 'pullH2', 'delt'] },
      { name: { en: 'Lower 2', zh: '下肢 2' }, slots: ['hinge', 'squat2', 'lunge2', 'ham', 'side'] }
    ] }
  },
  equipment: {
    none: { en: 'A sturdy table or low bar for rows, and ideally a doorway pull-up bar. Without a bar, replace pull-ups with a second row.', zh: '需要一张结实的桌子或低杠来做划船，最好有一根门框引体向上杆。没有杆时，把引体向上换成再做一组划船。' },
    db: { en: 'Adjustable dumbbells and a bench or sturdy chair. A doorway bar for pull-ups; without one, do a second row.', zh: '可调节哑铃，加一张凳子或结实的椅子。引体向上需要门框杆；没有时，再做一组划船。' },
    gym: { en: 'A barbell and rack, a cable or pulldown station, and a bench.', zh: '杠铃和深蹲架、绳索或高位下拉器械，以及一张训练凳。' }
  }
};
