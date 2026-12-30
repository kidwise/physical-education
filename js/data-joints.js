/* Joint reference. Ranges are the American Academy of Orthopaedic Surgeons reference values for the limbs
   and neck, and Neumann (2017) for the thoracic and lumbar regions. moves: [name, degrees, [muscle ids]].
   needs: [movement id, text]. Sources are listed at the bottom of joints.html. */
window.JOINTS = [
  {
    id: 'neck', name: 'Neck', latin: 'Columna cervicalis', group: 'Spine',
    type: 'Seven vertebrae joined by discs and paired facet joints, with a pivot joint between the first two',
    bones: ['cervical', 'skull'],
    summary: 'The most mobile part of the spine. It carries the head, which weighs about 5 kg, and points the eyes and ears.',
    moves: [['Flexion (chin to chest)', 45, ['sternocleidomastoid']], ['Extension (looking up)', 45, ['trapezius', 'erector-spinae']], ['Side bending, each way', 45, ['sternocleidomastoid', 'trapezius']], ['Rotation, each way', 60, ['sternocleidomastoid']]],
    stable: 'Small deep muscles at the front and back of the neck hold each vertebra in place, helped by the discs and ligaments. The large surface muscles move the head; the deep ones steady it.',
    needs: [['carry', 'The head stays level and the neck long while the shoulders carry the load.'], ['hinge', 'The neck follows the line of the back. Do not crane the head up to look in a mirror.']],
    check: 'Turn the head to each side: the chin should come most of the way toward the shoulder, equally on both sides. Then bring the chin to the chest without pain.',
    improve: 'Move it often rather than stretching it hard: slow turns, nods and side bends through a comfortable range several times a day. Strengthen it with chin tucks and gentle holds against the hand.',
    note: 'About half of all neck rotation happens at one joint, between the first and second vertebrae.'
  },
  {
    id: 'thoracic-spine', name: 'Upper back', latin: 'Columna thoracica', group: 'Spine',
    type: 'Twelve vertebrae joined by discs and facet joints, each also jointed to a pair of ribs',
    bones: ['thoracic', 'ribs'],
    summary: 'The part of the spine that carries the ribcage. The ribs make it stiffer than the neck, but it supplies most of the trunk’s rotation.',
    moves: [['Flexion', 35, ['rectus-abdominis']], ['Extension', 25, ['erector-spinae']], ['Side bending, each way', 30, ['obliques', 'quadratus-lumborum']], ['Rotation, each way', 35, ['obliques', 'multifidus']]],
    stable: 'The ribcage itself. The ribs and sternum form a cage around the thoracic spine that limits bending and protects the heart and lungs.',
    needs: [['push-vertical', 'The upper back has to straighten for the arms to reach fully overhead. If it cannot, the lower back arches instead.'], ['squat', 'An upright chest under a bar depends on thoracic extension.'], ['trunk', 'Rotation should come from here and from the hips, not from the lower back.']],
    check: 'Sit on a chair with arms crossed over the chest and knees together. Turn the shoulders each way: they should turn about 45° without the hips moving.',
    improve: 'Lie over a foam roller placed across the upper back and extend over it. Add rotations on hands and knees with one hand behind the head. Front squats and overhead pressing with a light load train the range you gain.',
    note: 'Long hours of sitting rounded make this region stiff in many adults, and the shoulders and lower back then make up the difference.'
  },
  {
    id: 'lumbar-spine', name: 'Lower back', latin: 'Columna lumbalis', group: 'Spine',
    type: 'Five large vertebrae joined by thick discs and facet joints',
    bones: ['lumbar', 'sacrum'],
    summary: 'The base of the spine. It bends forward and back freely but hardly rotates, and it transfers load between the trunk and the pelvis.',
    moves: [['Flexion', 50, ['rectus-abdominis', 'obliques']], ['Extension', 15, ['erector-spinae', 'multifidus']], ['Side bending, each way', 20, ['quadratus-lumborum', 'obliques']], ['Rotation, each way', 5, ['obliques', 'multifidus']]],
    stable: 'The muscles of the trunk wall working together: the abdominals at the front and sides, the erector spinae and multifidus at the back, and the pressure of a held breath inside.',
    needs: [['hinge', 'It holds one position while the hips move. This is the main skill of the deadlift.'], ['squat', 'It keeps its shape at the bottom; a small tuck is normal.'], ['carry', 'It resists being bent sideways by the load.'], ['trunk', 'Planks and carries train it to resist movement, which is its job under load.']],
    check: 'Hold a stick along the spine so that it touches the back of the head, the upper back and the tailbone. Bend forward at the hips. If you can reach a 45° lean with all three points still touching, you can control this region.',
    improve: 'This region rarely needs more range. It needs strength and control: train the hinge, carries and planks, and gain range at the hips and upper back instead.',
    note: 'The facet joints here face each other almost side to side, which is why the lower back allows so little rotation.'
  },
  {
    id: 'shoulder', name: 'Shoulder', latin: 'Articulatio humeri', group: 'Upper limb',
    type: 'Ball-and-socket joint',
    bones: ['humerus', 'scapula', 'clavicle'],
    summary: 'The most mobile joint in the body. A large ball sits on a small, shallow socket, so it depends on muscle for stability.',
    moves: [['Flexion (arm forward and up)', 180, ['deltoid', 'pectoralis-major']], ['Abduction (arm out and up)', 180, ['deltoid', 'supraspinatus']], ['Extension (arm back)', 60, ['latissimus', 'teres-major']], ['External rotation', 90, ['rotator-cuff']], ['Internal rotation', 70, ['subscapularis', 'latissimus']]],
    stable: 'The four rotator cuff muscles hold the ball centred on the socket. A rim of cartilage (the labrum) deepens the socket, and the capsule and its ligaments check the end of range.',
    needs: [['push-vertical', 'Full overhead reach, with the upper arm beside the ear.'], ['pull-vertical', 'The same overhead range, under the stretch of a hang.'], ['push-horizontal', 'Extension behind the body at the bottom of a press or push-up.'], ['squat', 'External rotation to hold a bar on the upper back.']],
    check: 'Stand with the back and head against a wall and the ribs down. Raise both straight arms overhead. The thumbs should reach the wall without the lower back arching away from it.',
    improve: 'Hang from a bar, and stretch the lats and chest. Then use the range with light overhead pressing and pulldowns through the full movement. Work on the upper back too: it accounts for part of overhead reach.',
    note: 'Raising the arm overhead is shared: about two thirds of the movement comes from the shoulder joint and one third from the shoulder blade rotating on the ribcage.'
  },
  {
    id: 'elbow', name: 'Elbow and forearm', latin: 'Articulatio cubiti', group: 'Upper limb',
    type: 'Hinge joint, with a pivot joint between the two forearm bones',
    bones: ['humerus', 'ulna', 'radius'],
    summary: 'A hinge that bends and straightens the arm, combined with a pivot that turns the palm up and down.',
    moves: [['Flexion', 150, ['biceps', 'brachialis', 'brachioradialis']], ['Extension (straight arm)', 0, ['triceps']], ['Supination (palm up)', 80, ['biceps']], ['Pronation (palm down)', 80, ['forearm-flexors']]],
    stable: 'The shape of the bones. The ulna grips the end of the humerus like a spanner, and strong ligaments on each side stop sideways movement.',
    needs: [['push-horizontal', 'A full lockout at the top of each rep.'], ['pull-vertical', 'A fully straight arm in the hang.'], ['squat', 'Deep flexion to hold the bar in a front squat.']],
    check: 'Straighten the arm fully, then bend it: the fingers should touch the shoulder. With the elbow at the side, turn the palm fully up and fully down.',
    improve: 'Range is rarely limited here without an old injury. Train through the whole movement, from a straight arm to a full bend, in curls, presses and pull-ups.',
    note: 'Many women can straighten the elbow 5–10° past a straight line. This is normal; stop at straight when locking out a heavy press.'
  },
  {
    id: 'wrist', name: 'Wrist', latin: 'Articulatio radiocarpalis', group: 'Upper limb',
    type: 'Condyloid (ellipsoid) joint',
    bones: ['radius', 'carpals'],
    summary: 'An oval joint between the radius and the first row of wrist bones. It bends in two planes and positions the hand for grip.',
    moves: [['Flexion', 80, ['forearm-flexors']], ['Extension', 70, ['forearm-extensors']], ['Ulnar deviation (toward the little finger)', 30, ['forearm-flexors', 'forearm-extensors']], ['Radial deviation (toward the thumb)', 20, ['forearm-flexors', 'forearm-extensors']]],
    stable: 'A dense web of ligaments between the eight wrist bones, and the forearm muscles whose tendons cross the joint on every side.',
    needs: [['push-horizontal', 'A push-up loads the wrist bent back close to the end of its range. Use fists or handles if the flat hand is uncomfortable.'], ['squat', 'Extension to hold the bar in a front squat.'], ['carry', 'A straight wrist held firm by grip.']],
    check: 'Press the palms together in front of the chest and lift the elbows until the forearms are level. The heels of the hands should stay together.',
    improve: 'On hands and knees, rock the body gently forward over the hands, then repeat with the fingers pointing back. Build tolerance gradually: wrists adapt slowly to bearing weight.',
    note: 'Grip is strongest with the wrist bent back slightly, about 20–30°, which is why a bent-forward wrist feels weak.'
  },
  {
    id: 'hip', name: 'Hip', latin: 'Articulatio coxae', group: 'Lower limb',
    type: 'Ball-and-socket joint',
    bones: ['pelvis', 'femur'],
    summary: 'A deep ball-and-socket joint that carries body weight and produces most of the force in running, jumping and lifting.',
    moves: [['Flexion (knee to chest)', 120, ['iliopsoas', 'rectus-femoris']], ['Extension (leg behind)', 30, ['glute-max', 'biceps-femoris', 'hamstrings-medial']], ['Abduction (leg out)', 45, ['glute-med', 'gluteus-minimus', 'tfl']], ['Adduction (leg across)', 30, ['adductors']], ['External rotation', 45, ['deep-rotators', 'glute-max']], ['Internal rotation', 45, ['gluteus-minimus', 'tfl']]],
    stable: 'The socket covers most of the ball, a labrum seals the rim, and the capsule has the strongest ligaments in the body. The gluteal muscles keep the pelvis level on one leg.',
    needs: [['squat', 'Deep flexion, with the knees free to travel out.'], ['hinge', 'Flexion with nearly straight knees, which depends on hamstring length.'], ['lunge', 'Extension of the back leg.']],
    check: 'Lie on the back and pull one knee to the chest: the thigh should reach the ribs while the other leg stays flat on the floor. Then sit with one leg bent in front and one to the side, both knees at 90°, and see whether you can sit upright.',
    improve: 'Hold the bottom of a goblet squat, and use deep split squats and Romanian deadlifts through the full range you have. For rotation, practise moving between the two sides of the 90/90 sitting position.',
    note: 'The depth and direction of the hip socket differ from person to person. This is bone shape, not tightness, and it is why squat stance and depth are individual.'
  },
  {
    id: 'knee', name: 'Knee', latin: 'Articulatio genus', group: 'Lower limb',
    type: 'Modified hinge joint, with the kneecap gliding in a groove on the femur',
    bones: ['femur', 'tibia', 'patella'],
    summary: 'The largest joint in the body. It bends and straightens under loads of several times body weight.',
    moves: [['Flexion', 135, ['biceps-femoris', 'hamstrings-medial', 'gastrocnemius']], ['Extension (straight leg)', 0, ['vastus-lateralis', 'vastus-medialis', 'rectus-femoris']]],
    stable: 'The joint surfaces are nearly flat, so the knee relies on soft tissue: two cruciate ligaments inside, a collateral ligament on each side, two menisci that deepen the surface, and the thigh muscles.',
    needs: [['squat', 'Deep flexion under load, with the knee tracking over the foot.'], ['lunge', 'Flexion on one leg, with the knee kept in line with hip and foot.']],
    check: 'Sit back on the heels: the heels should touch the buttocks. Then sit with the leg out straight: the back of the knee should reach the floor.',
    improve: 'Knee range is usually limited by the thigh muscles or by old swelling, not by the joint. Squat as deep as is comfortable and add depth over time. Strong quadriceps and hamstrings protect the joint.',
    note: 'Deep squats do not damage healthy knees. Tears of the anterior cruciate ligament are more common in women than in men who play the same sports; strength and landing training reduce the risk.'
  },
  {
    id: 'ankle', name: 'Ankle', latin: 'Articulatio talocruralis', group: 'Lower limb',
    type: 'Hinge joint, with a second joint below it that tilts the heel',
    bones: ['tibia', 'fibula', 'tarsals'],
    summary: 'A hinge between the shin bones and the foot. How far it bends decides how deep you can squat with the heels down.',
    moves: [['Plantarflexion (toes down)', 50, ['gastrocnemius', 'soleus']], ['Dorsiflexion (shin forward over the foot)', 20, ['tibialis-anterior', 'extensor-digitorum-longus']], ['Inversion (sole inward)', 35, ['tibialis-anterior']], ['Eversion (sole outward)', 15, ['peroneals']]],
    stable: 'The ends of the tibia and fibula grip the ankle bone from both sides. Ligaments on the outer side are the ones most often sprained; the peroneal muscles protect them.',
    needs: [['squat', 'Dorsiflexion lets the knees travel forward. Without it the heels lift or the chest drops.'], ['lunge', 'Dorsiflexion of the front ankle.'], ['carry', 'A stable ankle at every step.']],
    check: 'Knee-to-wall test: stand facing a wall with one foot flat, and bend the knee to touch the wall. Move the foot back until the knee only just reaches with the heel down. About 10 cm from big toe to wall is a common benchmark; compare both sides.',
    improve: 'Stretch the calf with the knee bent as well as straight, hold the bottom of a goblet squat with the heels down, and lower slowly from calf raises off a step. Raising the heels on a small plate lets you squat deep while the range improves.',
    note: 'After an ankle sprain, dorsiflexion is often reduced for months. Check it against the other side before blaming the squat.'
  }
];
