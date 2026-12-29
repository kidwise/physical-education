/* Deep-layer muscles: English entries are appended to MUSCLES, Chinese text to MUSCLES_ZH.
   Load after data-muscles.js and data-muscles.zh.js. */
(function () {
  const EN = [
    {
      id: 'supraspinatus', name: 'Supraspinatus', latin: 'Musculus supraspinatus', group: 'Back', deep: true,
      summary: 'The rotator-cuff muscle that sits in the hollow on top of the shoulder blade, under the trapezius. It starts the movement of lifting the arm sideways.',
      origin: 'Supraspinous fossa of the scapula.',
      insertion: 'Top facet of the greater tubercle of the humerus.',
      action: 'Initiates abduction of the arm and presses the head of the humerus into the socket while the deltoid lifts.',
      nerve: 'Suprascapular nerve (C5–C6).',
      traits: 'Its tendon passes through the narrow space under the acromion, which makes it the most commonly affected tendon of the rotator cuff. Tendon changes here are common with age and are often painless.',
      exercises: [
        ['Scaption raise ("full can")', 'Raise the arms 30° in front of the body with thumbs up, to shoulder height.'],
        ['Side-lying abduction to 45°', 'Small range, light load.'],
        ['Cable lateral raise, light', 'Slow and strict from the bottom of the movement.'],
        ['Overhead carry', 'Holds the humeral head centred under load.']
      ],
      dose: '2–3 sets of 12–20 reps with 1–3 kg, 2–3 times a week. Stay well short of failure.',
      cues: ['Keep the thumbs up; raising with the thumbs down ("empty can") narrows the space under the acromion.', 'Stop at shoulder height.', 'Do not shrug as the arm rises.'],
      note: 'Pain on the top or outer side of the shoulder when lifting the arm between about 60° and 120° often involves this tendon. Progressive loading is the first-line treatment.'
    },
    {
      id: 'subscapularis', name: 'Subscapularis', latin: 'Musculus subscapularis', group: 'Back', deep: true,
      summary: 'The largest and strongest rotator-cuff muscle. It covers the front surface of the shoulder blade, between the blade and the ribcage, and turns the arm inward.',
      origin: 'Subscapular fossa (front surface of the scapula).',
      insertion: 'Lesser tubercle of the humerus.',
      action: 'Internally rotates the arm and holds the head of the humerus back against forward sliding.',
      nerve: 'Upper and lower subscapular nerves (C5–C6).',
      traits: 'It is the only cuff muscle on the front of the joint and balances the pull of the infraspinatus and teres minor behind. In the figure it is drawn in front of the ribs so it can be seen; in the body it lies behind them.',
      exercises: [
        ['Cable or band internal rotation', 'Elbow at the side, bent to 90°.'],
        ['Internal rotation at 90° of abduction', 'For throwers and swimmers; light load.'],
        ['Push-up and bench press', 'Work it as a stabiliser.']
      ],
      dose: '2–3 sets of 12–15 reps, 1–2 times a week. Most people get enough from pressing and pulling.',
      cues: ['Keep the elbow against the side so the chest and lats do not take over.', 'Balance it with external-rotation work, which is more often the weak side.'],
      note: ''
    },
    {
      id: 'pectoralis-minor', name: 'Pectoralis minor', latin: 'Musculus pectoralis minor', group: 'Chest', deep: true,
      summary: 'A small triangular muscle under the pectoralis major. It pulls the shoulder blade forward and down against the ribcage.',
      origin: 'Outer surfaces of ribs 3–5.',
      insertion: 'Coracoid process of the scapula.',
      action: 'Depresses, protracts and tilts the scapula forward; lifts the ribs in forced inhalation when the scapula is fixed.',
      nerve: 'Medial pectoral nerve (C8–T1).',
      traits: 'The nerves and vessels to the arm pass directly beneath it. When it is short, the shoulder sits rounded forward and the shoulder blade tips, which reduces the room for overhead movement.',
      exercises: [
        ['Dip, or straight-arm dip (scapular depression)', 'Push the shoulders down away from the ears.'],
        ['Doorway or corner pec stretch', 'Elbow at shoulder height, 30–60 s.'],
        ['Lower-trapezius and serratus work', 'Y-raises and wall slides balance its pull.']
      ],
      dose: 'Rarely needs strengthening on its own. Stretch for 2–3 holds of 30–60 s after upper-body sessions if the shoulders round forward.',
      cues: ['In the stretch, keep the ribs down and do not push the shoulder forward into the joint.', 'Pair pressing volume with at least as much rowing.'],
      note: ''
    },
    {
      id: 'transversus-abdominis', name: 'Transversus abdominis', latin: 'Musculus transversus abdominis', group: 'Core', deep: true,
      summary: 'The deepest abdominal muscle. Its horizontal fibres wrap the waist like a corset and tighten the abdominal wall.',
      origin: 'Inner surfaces of the lower six costal cartilages, the thoracolumbar fascia, the iliac crest and the inguinal ligament.',
      insertion: 'Linea alba and pubic crest through a broad aponeurosis.',
      action: 'Compresses the abdomen and raises intra-abdominal pressure, which stiffens the lumbar spine; assists forced exhalation.',
      nerve: 'Thoracoabdominal nerves (T7–T11), subcostal nerve (T12), and branches of L1.',
      traits: 'It works together with the diaphragm above, the pelvic floor below and the multifidus behind to form a pressurised cylinder around the spine. It switches on automatically when you brace.',
      exercises: [
        ['Bracing practice', 'Breathe in, tighten the whole waist as if expecting a push, and keep breathing shallowly.'],
        ['Dead bug', 'Keep the lower back still as the opposite arm and leg lower.'],
        ['Plank and side plank', 'Hold with a firm, braced waist.'],
        ['Heavy carries, squats and deadlifts', 'Train bracing under real load.']
      ],
      dose: '2–3 sets of 6–10 slow reps or 20–40 s holds, 2–3 times a week, plus bracing in every heavy lift.',
      cues: ['Brace by tightening all round the waist, not by sucking the navel in.', 'You should still be able to breathe and speak while braced.', 'Exhale through effort rather than holding the breath for long sets.'],
      note: 'This muscle and the linea alba stretch considerably in pregnancy. Gentle bracing and breathing exercises are the usual first stage of postnatal core training.'
    },
    {
      id: 'diaphragm', name: 'Diaphragm', latin: 'Diaphragma', group: 'Core', deep: true,
      summary: 'The dome-shaped sheet of muscle that separates the chest from the abdomen. It is the main muscle of breathing.',
      origin: 'Back of the xiphoid process, inner surfaces of the lower six ribs and their cartilages, and the upper lumbar vertebrae (through two crura).',
      insertion: 'Central tendon of the diaphragm.',
      action: 'Contracts and flattens to draw air into the lungs; raises intra-abdominal pressure when you brace.',
      nerve: 'Phrenic nerve (C3–C5).',
      traits: 'It contracts about 20,000 times a day and has a high proportion of fatigue-resistant fibres. Like other muscles, it becomes stronger with training against resistance. In the figure it is drawn in front of the ribs; in the body it lies inside the ribcage.',
      exercises: [
        ['Diaphragmatic breathing', 'Lying down, breathe in through the nose so the lower ribs widen sideways and the abdomen rises.'],
        ['Inspiratory muscle training', 'Breathe in against a resistance device, about 30 breaths.'],
        ['Aerobic exercise', 'Running, rowing, swimming and cycling train it through sustained hard breathing.']
      ],
      dose: 'Breathing practice for 3–5 minutes a day. Inspiratory training: 30 breaths at about 50% of maximal inspiratory pressure, once or twice a day.',
      cues: ['The lower ribs should widen in all directions; the shoulders should stay down.', 'In heavy lifts, breathe in low and wide before bracing.'],
      note: 'Inspiratory muscle training improves breathing-muscle strength and has shown small benefits for endurance performance in controlled trials.'
    },
    {
      id: 'pelvic-floor', name: 'Pelvic floor (levator ani)', latin: 'Musculus levator ani', group: 'Core', deep: true,
      summary: 'A hammock of muscle across the bottom of the pelvis. It supports the bladder, uterus and bowel and controls continence.',
      origin: 'Back of the pubis, the fascia over obturator internus, and the ischial spine.',
      insertion: 'Coccyx, the anococcygeal ligament, and the walls of the urethra, vagina and anal canal.',
      action: 'Lifts and supports the pelvic organs, closes the urethra and anus, and relaxes to allow urination, bowel movements and childbirth.',
      nerve: 'Nerve to levator ani (S3–S4) and branches of the pudendal nerve.',
      traits: 'It forms the floor of the abdominal pressure cylinder and tightens automatically with coughing, jumping and lifting. It needs both strength and the ability to relax fully.',
      exercises: [
        ['Pelvic floor contraction (Kegel)', 'Squeeze and lift as if stopping urine and wind at once, without tightening the buttocks or holding the breath.'],
        ['Long holds', 'Hold a contraction for up to 10 s, then relax fully for 10 s.'],
        ['Quick contractions', '10 fast squeeze-and-release reps.'],
        ['Contract before effort ("the knack")', 'Tighten just before a cough, sneeze, jump or lift.']
      ],
      dose: '8–12 near-maximal contractions held 6–10 s, 3 sets a day, for at least 3 months.',
      cues: ['The full relaxation between reps is part of the exercise.', 'If you cannot feel the contraction, or symptoms get worse, see a pelvic-health physiotherapist; about a third of women do not contract correctly from written instructions alone.', 'Do not practise by stopping the flow of urine regularly.'],
      note: 'Pelvic floor muscle training is the recommended first-line treatment for stress urinary incontinence in women and is effective during and after pregnancy. Leaking during jumping or heavy lifting is common in female athletes but is treatable, not something to accept.'
    },
    {
      id: 'quadratus-lumborum', name: 'Quadratus lumborum', latin: 'Musculus quadratus lumborum', group: 'Core', deep: true,
      summary: 'A flat, four-sided muscle in the back wall of the abdomen, between the lowest rib and the pelvis. It steadies the lower back from the side.',
      origin: 'Back of the iliac crest and the iliolumbar ligament.',
      insertion: 'Lower border of the 12th rib and the transverse processes of L1–L4.',
      action: 'One side: side-bends the trunk or hitches the hip. Both sides: stabilise the lumbar spine and hold the 12th rib down during breathing.',
      nerve: 'Subcostal nerve (T12) and anterior rami of L1–L4.',
      traits: 'It works hardest when you carry a load in one hand, keeping the trunk from tipping toward the weight.',
      exercises: [
        ['Suitcase carry', 'Heavy weight in one hand, walk tall for 20–40 m.'],
        ['Side plank', 'Progress to raising the top leg.'],
        ['Side bend on a 45° bench', 'Controlled range with added load.']
      ],
      dose: '2–3 sets per side, 2 times a week: carries of 20–40 m, holds of 20–45 s, or 8–12 side bends.',
      cues: ['Stay upright in carries; do not lean away from the weight.', 'Move slowly in side bends and avoid twisting.'],
      note: ''
    },
    {
      id: 'multifidus', name: 'Multifidus', latin: 'Musculi multifidi', group: 'Back', deep: true,
      summary: 'A chain of short, thick muscles lying in the groove beside the spine, deep to the erector spinae. It controls movement between individual vertebrae.',
      origin: 'Back of the sacrum, the posterior superior iliac spine, and the transverse processes of the vertebrae.',
      insertion: 'Spinous processes two to four vertebrae above.',
      action: 'Extends and stabilises the spine segment by segment; controls rotation.',
      nerve: 'Posterior rami of the spinal nerves.',
      traits: 'It is thickest in the lumbar region, where it provides a large share of segmental stiffness. Imaging studies often show it reduced in size on the painful side in people with long-standing low back pain.',
      exercises: [
        ['Bird dog', 'Reach the opposite arm and leg without letting the pelvis turn.'],
        ['Back extension', 'Slow, through a comfortable range.'],
        ['Romanian deadlift', 'Holds the spine still under load.'],
        ['Single-leg hip hinge', 'Adds a rotation challenge.']
      ],
      dose: '2–3 sets of 8–12 controlled reps, 2–3 times a week, alongside general back training.',
      cues: ['Keep the pelvis level; move slowly enough to notice any wobble.', 'Progress to loaded hinges once the basic control is easy.'],
      note: 'General progressive back strengthening is as effective as specific "stabilisation" exercises for most people with low back pain. Choose the form of exercise you will keep doing.'
    },
    {
      id: 'gluteus-minimus', name: 'Gluteus minimus', latin: 'Musculus gluteus minimus', group: 'Hips & glutes', deep: true,
      summary: 'The smallest and deepest of the three gluteal muscles, lying under the gluteus medius on the outer hip.',
      origin: 'Outer surface of the ilium between the anterior and inferior gluteal lines.',
      insertion: 'Front of the greater trochanter of the femur.',
      action: 'Abducts and internally rotates the hip; holds the head of the femur firmly in the socket.',
      nerve: 'Superior gluteal nerve (L4–S1).',
      traits: 'It works with the gluteus medius to keep the pelvis level on one leg. Its tendon, with that of gluteus medius, is the usual source of pain over the outer hip.',
      exercises: [
        ['Side-lying hip abduction', 'Slow, with a pause at the top.'],
        ['Standing cable or band abduction', 'Stand tall on the supporting leg.'],
        ['Single-leg stance and step-down', 'Keep both hip bones level.'],
        ['Lateral band walk', 'Short steps with constant tension.']
      ],
      dose: 'Trained with the gluteus medius: 4–10 sets a week, 10–20 reps.',
      cues: ['Do not hitch the pelvis to lift the leg higher.', 'With outer-hip pain, avoid standing with the hip pushed out to the side and sitting with the legs crossed.'],
      note: 'Pain over the outer hip (greater trochanteric pain syndrome) is most common in women over 40. A trial found education plus hip-strengthening exercise more effective than a corticosteroid injection at one year.'
    },
    {
      id: 'deep-rotators', name: 'Deep hip rotators (piriformis group)', latin: 'Musculus piriformis et musculi rotatores profundi', group: 'Hips & glutes', deep: true,
      summary: 'Six small muscles under the gluteus maximus: piriformis, the two gemelli, obturator internus and externus, and quadratus femoris. They turn the thigh outward and steady the hip joint.',
      origin: 'Front of the sacrum (piriformis); the ischium and the membrane over the obturator foramen (the others).',
      insertion: 'Greater trochanter and the back of the upper femur.',
      action: 'Externally rotate the extended hip, abduct the flexed hip, and hold the head of the femur in the socket.',
      nerve: 'Branches of the sacral plexus (L5–S2); obturator externus by the obturator nerve.',
      traits: 'They act on the hip much as the rotator cuff acts on the shoulder. The sciatic nerve leaves the pelvis just below the piriformis.',
      exercises: [
        ['Clamshell', 'Side-lying, feet together, open the top knee against a band.'],
        ['Seated or standing banded hip external rotation', 'Rotate the thigh without moving the pelvis.'],
        ['Squat and lunge with the knees tracking over the toes', 'Trains them as stabilisers.'],
        ['Figure-four or pigeon stretch', '30–60 s if the back of the hip feels tight.']
      ],
      dose: '2–3 sets of 12–20 reps, 2 times a week, as a warm-up or accessory.',
      cues: ['Keep the pelvis still; the movement is small.', 'Do not force stretches into pinching at the front of the hip.'],
      note: 'Deep buttock pain with pain down the leg is sometimes attributed to the piriformis pressing on the sciatic nerve, but the lumbar spine is a more common source. Persistent symptoms need assessment.'
    }
  ];

  const ZH = {
    'supraspinatus': {
      name: '冈上肌', summary: '位于肩胛骨上方凹陷内、斜方肌深面的肩袖肌肉，负责启动手臂向侧方抬起的动作。',
      origin: '肩胛骨冈上窝。', insertion: '肱骨大结节上部小面。',
      action: '启动上臂外展；在三角肌抬臂时把肱骨头压向关节盂。', nerve: '肩胛上神经（C5–C6）。',
      traits: '其肌腱穿过肩峰下方的狭窄间隙，因此是肩袖中最常受累的肌腱。这里的肌腱改变随年龄增长很常见，而且往往没有疼痛。',
      exercises: [
        ['肩胛平面上举（“满罐”）', '手臂位于身体前方30°，拇指朝上，抬至肩高。'],
        ['侧卧外展至45°', '小幅度，轻负荷。'],
        ['轻重量绳索侧平举', '从动作底部开始，缓慢而严格。'],
        ['过顶行走', '在负重下保持肱骨头居中。']
      ],
      dose: '用1–3公斤做2–3组、每组12–20次，每周2–3次。远离力竭。',
      cues: ['保持拇指朝上；拇指朝下（“空罐”）上举会缩小肩峰下间隙。', '抬到肩高即止。', '抬臂时不要耸肩。'],
      note: '手臂在约60°到120°之间上举时，肩顶部或外侧疼痛，常与这条肌腱有关。渐进性负荷训练是一线治疗。'
    },
    'subscapularis': {
      name: '肩胛下肌', summary: '肩袖中最大、最有力的肌肉。它覆盖肩胛骨前面，位于肩胛骨与胸廓之间，使上臂内旋。',
      origin: '肩胛下窝（肩胛骨前面）。', insertion: '肱骨小结节。',
      action: '使上臂内旋，并阻止肱骨头向前滑动。', nerve: '肩胛下神经上支和下支（C5–C6）。',
      traits: '它是唯一位于关节前方的肩袖肌肉，与后方的冈下肌和小圆肌的拉力相平衡。图中为了便于观察把它画在肋骨前面；在体内它位于肋骨后方。',
      exercises: [
        ['绳索或弹力带内旋', '肘贴体侧，屈肘90°。'],
        ['外展90°位内旋', '适合投掷和游泳运动员；轻负荷。'],
        ['俯卧撑和卧推', '作为稳定肌参与。']
      ],
      dose: '2–3组、每组12–15次，每周1–2次。大多数人通过推和拉的训练已经足够。',
      cues: ['肘部贴住体侧，避免胸肌和背阔肌代偿。', '用外旋训练与之平衡，外旋通常是较弱的一侧。'],
      note: ''
    },
    'pectoralis-minor': {
      name: '胸小肌', summary: '胸大肌深面的一块三角形小肌肉，把肩胛骨向前下方拉向胸廓。',
      origin: '第3–5肋外面。', insertion: '肩胛骨喙突。',
      action: '使肩胛骨下降、前伸并前倾；肩胛骨固定时，在用力吸气时上提肋骨。', nerve: '胸内侧神经（C8–T1）。',
      traits: '通往上肢的神经和血管就从它的深面经过。它缩短时，肩部呈前圆姿势，肩胛骨前倾，过顶动作的空间随之减小。',
      exercises: [
        ['双杠臂屈伸，或直臂沉肩（肩胛下降）', '把肩膀向下压，远离耳朵。'],
        ['门框或墙角胸肌拉伸', '肘与肩同高，保持30–60秒。'],
        ['下斜方肌和前锯肌训练', 'Y字上举和靠墙滑动可平衡它的拉力。']
      ],
      dose: '很少需要单独强化。如果肩部前圆，在上肢训练后做2–3次、每次30–60秒的拉伸。',
      cues: ['拉伸时肋骨下沉，不要把肩膀向前顶入关节。', '推类训练量应配以至少等量的划船。'],
      note: ''
    },
    'transversus-abdominis': {
      name: '腹横肌', summary: '最深层的腹肌。其水平走行的肌纤维像束腰一样环绕腰部，收紧腹壁。',
      origin: '下6个肋软骨内面、胸腰筋膜、髂嵴和腹股沟韧带。', insertion: '经宽阔的腱膜止于腹白线和耻骨嵴。',
      action: '压缩腹腔、升高腹内压，从而使腰椎更稳固；协助用力呼气。', nerve: '胸腹神经（T7–T11）、肋下神经（T12）及L1的分支。',
      traits: '它与上方的膈肌、下方的盆底肌和后方的多裂肌共同构成围绕脊柱的加压圆筒。做腹部绷紧（bracing）时它会自动启动。',
      exercises: [
        ['腹部绷紧练习', '吸气，像准备承受一推那样收紧整个腰围，同时保持浅呼吸。'],
        ['死虫式', '对侧手臂和腿下放时，保持下背不动。'],
        ['平板支撑和侧平板支撑', '保持腰部绷紧稳固。'],
        ['大重量负重行走、深蹲和硬拉', '在真实负荷下训练绷紧能力。']
      ],
      dose: '2–3组、每组6–10次慢速动作或20–40秒静态保持，每周2–3次；并在每一次大重量举重中绷紧腹部。',
      cues: ['绷紧是收紧整个腰围，而不是把肚脐向内吸。', '绷紧时仍应能呼吸和说话。', '用力时呼气，长时间的组不要一直憋气。'],
      note: '怀孕期间这块肌肉和腹白线会被明显拉长。轻柔的绷紧和呼吸练习通常是产后核心训练的第一阶段。'
    },
    'diaphragm': {
      name: '膈肌', summary: '分隔胸腔与腹腔的穹窿状肌性薄片，是最主要的呼吸肌。',
      origin: '剑突后面、下6对肋及其肋软骨的内面，以及上部腰椎（借左右膈脚）。', insertion: '膈肌中心腱。',
      action: '收缩变平，把空气吸入肺内；绷紧腹部时升高腹内压。', nerve: '膈神经（C3–C5）。',
      traits: '它每天收缩约20,000次，抗疲劳纤维比例高。和其他肌肉一样，对抗阻力训练会使它变强。图中把它画在肋骨前面；在体内它位于胸廓内部。',
      exercises: [
        ['腹式（膈肌）呼吸', '仰卧，用鼻吸气，让下部肋骨向两侧扩张、腹部隆起。'],
        ['吸气肌训练', '对着阻力器吸气，约30次呼吸。'],
        ['有氧运动', '跑步、划船、游泳和骑行通过持续的用力呼吸来训练它。']
      ],
      dose: '每天练习呼吸3–5分钟。吸气肌训练：以最大吸气压的约50%做30次呼吸，每天1–2次。',
      cues: ['下部肋骨应向各个方向扩张；肩膀保持下沉。', '大重量举重时，先把气吸到低而宽的位置，再绷紧。'],
      note: '吸气肌训练能提高呼吸肌力量，在对照试验中对耐力表现显示出小幅益处。'
    },
    'pelvic-floor': {
      name: '盆底肌（肛提肌）', summary: '横跨骨盆底部的吊床状肌肉，支撑膀胱、子宫和肠道，并控制大小便。',
      origin: '耻骨后面、闭孔内肌表面的筋膜和坐骨棘。', insertion: '尾骨、肛尾韧带，以及尿道、阴道和肛管的壁。',
      action: '上提并支撑盆腔脏器，关闭尿道和肛门；放松时允许排尿、排便和分娩。', nerve: '肛提肌神经（S3–S4）和阴部神经的分支。',
      traits: '它构成腹压圆筒的底部，在咳嗽、跳跃和举重时会自动收紧。它既需要力量，也需要能够完全放松。',
      exercises: [
        ['盆底肌收缩（凯格尔运动）', '像同时憋住小便和排气那样收紧并上提，不要夹紧臀部，也不要憋气。'],
        ['长时间保持', '收缩保持最多10秒，然后完全放松10秒。'],
        ['快速收缩', '快速收紧、放松10次。'],
        ['用力前先收缩（“the knack”）', '在咳嗽、打喷嚏、跳跃或举重之前先收紧。']
      ],
      dose: '每组8–12次接近最大力量的收缩，每次保持6–10秒，每天3组，至少坚持3个月。',
      cues: ['每次收缩之间的完全放松也是练习的一部分。', '如果感觉不到收缩，或症状加重，请找盆底康复物理治疗师；约三分之一的女性仅凭文字说明无法正确收缩。', '不要经常用中断排尿的方式来练习。'],
      note: '盆底肌训练是女性压力性尿失禁推荐的一线治疗，在孕期和产后都有效。跳跃或大重量举重时漏尿在女运动员中很常见，但它是可以治疗的，不必默默接受。'
    },
    'quadratus-lumborum': {
      name: '腰方肌', summary: '位于腹后壁、最下一根肋骨与骨盆之间的四边形扁肌，从侧面稳定下背部。',
      origin: '髂嵴后部和髂腰韧带。', insertion: '第12肋下缘和L1–L4横突。',
      action: '单侧：使躯干侧屈或上提同侧髋部。双侧：稳定腰椎，并在呼吸时固定第12肋。', nerve: '肋下神经（T12）和L1–L4前支。',
      traits: '单手提重物时它用力最大，防止躯干向重物一侧倾倒。',
      exercises: [
        ['单侧负重行走（行李箱行走）', '单手提大重量，挺直身体走20–40米。'],
        ['侧平板支撑', '进阶时抬起上方的腿。'],
        ['45°罗马椅侧屈', '控制幅度，可加负重。']
      ],
      dose: '每侧2–3组，每周2次：行走20–40米、静态保持20–45秒，或侧屈8–12次。',
      cues: ['负重行走时保持直立，不要向重物的反方向倾斜。', '侧屈要慢，避免扭转。'],
      note: ''
    },
    'multifidus': {
      name: '多裂肌', summary: '一串短而厚的肌肉，位于脊柱两侧的沟内、竖脊肌深面，控制相邻椎骨之间的运动。',
      origin: '骶骨后面、髂后上棘和各椎骨的横突。', insertion: '上方2–4个椎骨的棘突。',
      action: '逐节伸展并稳定脊柱；控制旋转。', nerve: '脊神经后支。',
      traits: '它在腰部最厚，提供了很大一部分节段性刚度。影像学研究常发现，长期下背痛患者疼痛一侧的多裂肌体积减小。',
      exercises: [
        ['鸟狗式', '伸出对侧手臂和腿，不让骨盆转动。'],
        ['背伸展（山羊挺身）', '慢速，在舒适范围内进行。'],
        ['罗马尼亚硬拉', '在负荷下保持脊柱不动。'],
        ['单腿髋铰链', '增加抗旋转的挑战。']
      ],
      dose: '2–3组、每组8–12次有控制的动作，每周2–3次，与常规背部训练一起进行。',
      cues: ['保持骨盆水平；动作要慢到能察觉任何晃动。', '基本控制变得轻松后，进阶到负重的髋铰链动作。'],
      note: '对大多数下背痛患者而言，一般性的渐进式背部力量训练与专门的“稳定性”练习同样有效。选择你能坚持的运动形式。'
    },
    'gluteus-minimus': {
      name: '臀小肌', summary: '三块臀肌中最小、最深的一块，位于髋外侧的臀中肌深面。',
      origin: '髂骨外面，臀前线与臀下线之间。', insertion: '股骨大转子前部。',
      action: '使髋关节外展和内旋；把股骨头牢固地保持在髋臼内。', nerve: '臀上神经（L4–S1）。',
      traits: '它与臀中肌一起在单腿站立时保持骨盆水平。它和臀中肌的肌腱是髋外侧疼痛的常见来源。',
      exercises: [
        ['侧卧髋外展', '慢速，顶端停顿。'],
        ['站姿绳索或弹力带髋外展', '支撑腿站直。'],
        ['单腿站立和下台阶', '保持两侧髋骨水平。'],
        ['弹力带侧向行走', '小步幅，保持张力。']
      ],
      dose: '与臀中肌一起训练：每周4–10组，每组10–20次。',
      cues: ['不要靠上提骨盆把腿抬得更高。', '髋外侧疼痛时，避免把髋部顶向一侧站立，也避免跷二郎腿坐。'],
      note: '髋外侧疼痛（大转子疼痛综合征）最常见于40岁以上的女性。一项试验发现，在一年时，健康教育加髋部力量训练比皮质类固醇注射更有效。'
    },
    'deep-rotators': {
      name: '髋深层外旋肌（梨状肌群）', summary: '臀大肌深面的六块小肌肉：梨状肌、上孖肌和下孖肌、闭孔内肌和闭孔外肌、股方肌。它们使大腿外旋并稳定髋关节。',
      origin: '骶骨前面（梨状肌）；坐骨和闭孔膜（其余各肌）。', insertion: '大转子和股骨上段后面。',
      action: '伸髋位使髋外旋，屈髋位使髋外展，并把股骨头保持在髋臼内。', nerve: '骶丛的分支（L5–S2）；闭孔外肌由闭孔神经支配。',
      traits: '它们对髋关节的作用，很像肩袖对肩关节的作用。坐骨神经正好从梨状肌下方离开骨盆。',
      exercises: [
        ['蚌式开合', '侧卧，双脚并拢，上方膝盖对抗弹力带打开。'],
        ['坐姿或站姿弹力带髋外旋', '转动大腿而骨盆不动。'],
        ['深蹲和弓步，膝盖对准脚尖方向', '把它们作为稳定肌来训练。'],
        ['“4”字拉伸或鸽子式拉伸', '髋后方发紧时保持30–60秒。']
      ],
      dose: '2–3组、每组12–20次，每周2次，作为热身或辅助训练。',
      cues: ['保持骨盆不动；这是一个小幅度的动作。', '拉伸时不要硬压到髋前方出现夹挤感。'],
      note: '臀深部疼痛并向腿部放射，有时被归因于梨状肌压迫坐骨神经，但腰椎是更常见的来源。症状持续时需要就诊评估。'
    }
  };

  window.MUSCLES.push(...EN);
  window.MUSCLES_ZH = Object.assign(window.MUSCLES_ZH || {}, ZH);
})();
