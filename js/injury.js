/* Injury-type selector for injury.html. Each type: the first days, rebuilding, and when to be examined. */
(function () {
  'use strict';
  const ZH = window.LANG === 'zh';
  const H = ZH ? ['最初几天', '重建', '出现以下情况请检查'] : ['The first days', 'Rebuilding', 'Be examined if'];
  const TYPES = [
 {
  "id": "muscle",
  "en": "Muscle strain",
  "zh": "肌肉拉伤",
  "a": {
   "en": [
    "A strain is a tear of muscle fibres, usually where muscle meets tendon. It happens most in sprinting and in fast stretching: hamstring, calf, thigh and groin.",
    "For the first few days, avoid what hurts, and walk normally as soon as you can. Compression and raising the limb help with swelling.",
    "Do not stretch hard into the pain in the first days.",
    "Anti-inflammatory drugs may slow the repair. Ask a pharmacist or doctor about pain relief."
   ],
   "zh": [
    "拉伤是肌纤维的撕裂，通常发生在肌肉与肌腱相接处。最常见于冲刺和快速拉伸：腘绳肌、小腿、大腿前侧和腹股沟。",
    "最初几天避免引起疼痛的动作，并尽早恢复正常走路。加压和抬高患肢有助于消肿。",
    "最初几天不要顶着疼痛用力拉伸。",
    "消炎药可能会减慢修复。止痛方面请咨询药师或医生。"
   ]
  },
  "b": {
   "en": [
    "Start gentle contractions within a few days: holds without movement first, then movement through a comfortable range.",
    "Add load step by step, and include exercises that load the muscle while it lengthens. For the hamstring these are the <a href=\"movements.html#hinge\">hinge</a> on one leg and later the Nordic exercise.",
    "Return to running in steps: jog, then stride, then sprint. Sprinting is the last thing to come back and must be trained before you compete.",
    "Keep one or two sets of the lengthening exercise each week after you return."
   ],
   "zh": [
    "几天之内开始轻柔的收缩：先做不产生动作的静力保持，再在舒适的范围内活动。",
    "一步一步增加负荷，并加入在肌肉被拉长时施加负荷的练习。对腘绳肌来说，就是单腿<a href=\"movements.html#hinge\">髋铰链</a>，之后是北欧挺。",
    "分步恢复跑步：先慢跑，再加速跑，最后冲刺。冲刺是最后恢复的能力，比赛之前必须专门练过。",
    "回归之后，每周保留一到两组这类拉长负荷的练习。"
   ]
  },
  "c": {
   "en": [
    "You felt a pop, there is a large bruise, or you can feel a gap in the muscle.",
    "You cannot walk without a limp after a few days.",
    "It is the second strain in the same place."
   ],
   "zh": [
    "当时感到“啪”的一下，出现大片淤青，或能摸到肌肉上有凹陷。",
    "几天之后走路仍然跛行。",
    "同一部位第二次拉伤。"
   ]
  }
 },
 {
  "id": "tendon",
  "en": "Tendon pain",
  "zh": "肌腱疼痛",
  "a": {
   "en": [
    "Tendon pain comes on gradually after more load than the tendon is used to: more running, more jumping, a new sport. Common sites are the Achilles, below the kneecap, the outer elbow and the shoulder.",
    "It is typically stiff and sore at the start of activity, eases when warm, and aches afterwards or the next morning.",
    "Reduce the load that provokes it, especially jumping, sprinting and hills. Do not rest completely: a rested tendon loses capacity and hurts again when you return."
   ],
   "zh": [
    "肌腱疼痛是在负荷超过肌腱所习惯的水平之后逐渐出现的：跑得更多、跳得更多，或开始一项新运动。常见部位是跟腱、髌骨下方、肘外侧和肩部。",
    "典型表现是活动开始时僵硬酸痛，热身后减轻，活动之后或第二天早晨又酸痛。",
    "减少诱发疼痛的负荷，尤其是跳跃、冲刺和上坡。不要完全休息：休息后的肌腱承受能力下降，回去运动时又会疼。"
   ]
  },
  "b": {
   "en": [
    "Load the tendon with slow, heavy strength exercise two or three times a week: calf raises for the Achilles, squats and leg press for the knee. About three seconds up and three seconds down.",
    "Build up over about twelve weeks, from sets of 15 to heavier sets of 6 to 8.",
    "Use the pain scale above. Pain up to 5 during exercise is acceptable if it has settled by the next morning.",
    "Bring back running and jumping gradually, on alternate days at first. Tendons adapt slowly; expect months."
   ],
   "zh": [
    "每周两到三次，用慢速、大重量的力量练习给肌腱施加负荷：跟腱用提踵，膝部用深蹲和腿举。上升约三秒，下降约三秒。",
    "用大约十二周逐步加重，从每组15次过渡到更重的每组6到8次。",
    "使用上面的疼痛评分。练习中疼痛不超过5分，并且到第二天早晨已经平复，就可以接受。",
    "逐步恢复跑步和跳跃，开始时隔天进行。肌腱适应得很慢，要按几个月来计划。"
   ]
  },
  "c": {
   "en": [
    "Sudden sharp pain as if struck from behind, with weakness: a tendon may have ruptured.",
    "There is no improvement after six to eight weeks of consistent loading.",
    "Pain is present at night or at rest."
   ],
   "zh": [
    "突然剧痛，像被人从后面打了一下，并伴有无力：可能是肌腱断裂。",
    "坚持负荷训练六到八周后没有改善。",
    "夜间或休息时疼痛。"
   ]
  }
 },
 {
  "id": "ligament",
  "en": "Ligament sprain",
  "zh": "韧带扭伤",
  "a": {
   "en": [
    "A sprain is a stretch or tear of a ligament, the tissue that holds a joint together. The ankle is the most common, when the foot rolls inward.",
    "Check whether an X-ray is needed. After an ankle injury, see a doctor if you could not take four steps, or if pressing on the bony points at the back edge of either ankle bone, the outer edge of the midfoot or the inner midfoot is painful.",
    "If not, protect the joint for a few days, with compression and the leg raised, and walk as pain allows. A brace or tape helps more than a long period of immobilisation."
   ],
   "zh": [
    "扭伤是韧带的拉伸或撕裂，韧带是把关节连在一起的组织。最常见的是脚向内翻时的踝关节扭伤。",
    "先判断是否需要拍X光片。踝部受伤后，如果当时走不了四步，或者按压内外踝后缘的骨性突起、足中部外侧缘或足中部内侧时疼痛，就要去看医生。",
    "如果没有这些情况，保护关节几天，加压并抬高患肢，在疼痛允许的范围内行走。护具或贴扎比长时间固定更有帮助。"
   ]
  },
  "b": {
   "en": [
    "Move the joint early: ankle circles, and pulling the foot up and pointing it down.",
    "Train balance daily: stand on the injured leg, then with eyes closed, then on a cushion. Balance is what a sprain damages most and what protects against the next one.",
    "Strengthen the muscles around the joint: calf raises, and turning the foot out against a band.",
    "Progress to hopping, landing and changing direction before returning to sport. Wear a brace or tape for sport in the first months."
   ],
   "zh": [
    "尽早活动关节：踝关节绕环，以及勾脚和绷脚。",
    "每天练习平衡：伤腿单腿站立，然后闭眼，然后站在垫子上。平衡能力是扭伤损害最大的，也是预防下一次扭伤的关键。",
    "加强关节周围的肌肉：提踵，以及用弹力带做足外翻。",
    "在回到运动之前，逐步过渡到单脚跳、落地和变向。最初几个月运动时佩戴护具或贴扎。"
   ]
  },
  "c": {
   "en": [
    "You cannot bear weight, or the bony points are tender.",
    "A knee swelled within hours of a twist, or it gives way or locks.",
    "The ankle keeps giving way weeks after the sprain."
   ],
   "zh": [
    "无法负重，或骨性突起处有压痛。",
    "膝关节扭伤后几小时内肿起，或出现打软、卡住。",
    "扭伤几周之后踝关节仍反复打软。"
   ]
  }
 },
 {
  "id": "bone",
  "en": "Bone stress injury",
  "zh": "骨应力性损伤",
  "a": {
   "en": [
    "A bone stress injury develops when repeated load outpaces the bone’s repair: a stress reaction and, further on, a stress fracture. It is most common in runners, in the shin, the foot and the hip.",
    "The pain is at one spot on a bone, comes on earlier in each run, and later is present when walking or at night.",
    "This is the injury where the pain rule is different: stop running and have it examined. Loading must be pain-free.",
    "Ask why it happened. A fast rise in training is one cause; eating too little is another. See <a href=\"nutrition.html\">energy availability</a>."
   ],
   "zh": [
    "当反复的负荷超过骨骼修复的速度时，就会出现骨应力性损伤：先是应力反应，进一步发展为应力性骨折。在跑步者中最常见，多发于胫骨、足部和髋部。",
    "疼痛位于骨头上的某一点，每次跑步时出现得越来越早，之后走路或夜间也会疼。",
    "这种损伤的疼痛规则不同：停止跑步并去检查。负荷必须是无痛的。",
    "要问一问原因。训练量增加过快是一个原因，吃得太少是另一个。见<a href=\"nutrition.html\">能量可用性</a>。"
   ]
  },
  "b": {
   "en": [
    "Keep fit without impact: cycling, swimming or running in deep water.",
    "Keep strength training for the rest of the body, and for the injured limb as soon as it is pain-free.",
    "Return to running only when walking and daily life have been pain-free. Begin with walk–run intervals on alternate days.",
    "Increase distance before speed. Any pain at the site means stepping back a stage."
   ],
   "zh": [
    "用没有冲击的方式保持体能：骑车、游泳或深水跑。",
    "保持身体其他部位的力量训练；伤肢一旦无痛，也恢复力量训练。",
    "只有在走路和日常生活都已无痛之后，才恢复跑步。从隔天进行的走跑交替开始。",
    "先增加距离，再增加速度。伤处一旦疼痛，就退回上一阶段。"
   ]
  },
  "c": {
   "en": [
    "Pain in the groin or the front of the hip when running: the neck of the thigh bone is a high-risk site.",
    "Pain at one spot on a bone that is worse each run.",
    "A second bone stress injury, or periods that have stopped. Ask for bone density and diet to be assessed."
   ],
   "zh": [
    "跑步时腹股沟或髋部前方疼痛：股骨颈是高风险部位。",
    "骨头上某一点的疼痛，每次跑步都加重。",
    "第二次骨应力性损伤，或已经停经。请医生评估骨密度和饮食。"
   ]
  }
 },
 {
  "id": "back",
  "en": "Low back pain",
  "zh": "腰痛",
  "a": {
   "en": [
    "Most low back pain has no single damaged structure that a scan can show, and most episodes improve within a few weeks.",
    "Keep moving. Walk, and continue daily activity as pain allows. Bed rest slows recovery.",
    "Scans are not needed for most episodes. They often show changes that are also common in people without pain."
   ],
   "zh": [
    "大多数腰痛找不到扫描能显示的某一个受损结构，大多数发作会在几周内好转。",
    "保持活动。走路，并在疼痛允许的范围内继续日常活动。卧床休息会减慢恢复。",
    "大多数发作不需要做影像检查。检查常会显示一些变化，而这些变化在没有疼痛的人身上也很常见。"
   ]
  },
  "b": {
   "en": [
    "Return to training with lighter loads and the movements that feel acceptable. No exercise has been shown to be better than the others; choose one you will keep doing.",
    "Build up the <a href=\"movements.html#trunk\">trunk</a>, the <a href=\"movements.html#hinge\">hinge</a> and the <a href=\"movements.html#carry\">carry</a> gradually. The back adapts to load like any other part.",
    "Bending the back is not dangerous. Avoiding all bending and bracing all day tends to keep pain going.",
    "Sleep, general fitness and stress affect back pain. Walking most days helps."
   ],
   "zh": [
    "用较轻的重量和感觉可以接受的动作恢复训练。没有哪一种练习被证明比其他的更好；选一种你能坚持做的。",
    "逐步加强<a href=\"movements.html#trunk\">躯干支撑</a>、<a href=\"movements.html#hinge\">髋铰链</a>和<a href=\"movements.html#carry\">负重行走</a>。腰背和身体其他部位一样，会适应负荷。",
    "弯腰并不危险。完全回避弯腰、整天绷紧腰腹，反而容易使疼痛持续。",
    "睡眠、整体体能和压力都会影响腰痛。大多数日子里走走路是有帮助的。"
   ]
  },
  "c": {
   "en": [
    "Numbness around the groin, new bladder or bowel problems, or weakness in the legs: go to an emergency department.",
    "Pain after a fall or a hard blow, or with fever, unexplained weight loss or a history of cancer.",
    "Pain travelling below the knee with numbness or weakness, or no improvement after six weeks."
   ],
   "zh": [
    "会阴部麻木、新出现的排尿或排便问题，或腿部无力：请去急诊。",
    "摔倒或重击之后的疼痛，或伴有发热、不明原因的体重下降，或有癌症病史。",
    "疼痛放射到膝盖以下并伴有麻木或无力，或六周后没有改善。"
   ]
  }
 }
];
  function init(id) {
    const root = document.getElementById(id);
    const tabs = document.createElement('div'); tabs.className = 'toggle stage-tabs'; tabs.setAttribute('role', 'group');
    const out = document.createElement('div'); out.className = 'stage-out';
    root.append(tabs, out);
    TYPES.forEach((s) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = s.id; b.textContent = ZH ? s.zh : s.en; tabs.appendChild(b); });
    const L = ZH ? 'zh' : 'en', ul = (a) => '<ul>' + a.map((x) => `<li>${x}</li>`).join('') + '</ul>';
    function show(sid, push) {
      const s = TYPES.find((x) => x.id === sid) || TYPES[0];
      tabs.querySelectorAll('button').forEach((b) => { const on = b.dataset.id === s.id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      out.innerHTML = `<div><h3>${H[0]}</h3>${ul(s.a[L])}</div><div class="do"><h3>${H[1]}</h3>${ul(s.b[L])}</div><div class="warn"><h3>${H[2]}</h3>${ul(s.c[L])}</div>`;
      if (push && history.replaceState) history.replaceState(null, '', '#' + s.id);
    }
    tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.id, true); });
    show(location.hash.slice(1));
  }
  window.Injury = { init };
})();
