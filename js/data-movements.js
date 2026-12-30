/* Movement patterns. Muscle ids refer to data-muscles.js / data-muscles-deep.js.
   prime: does most of the work; assist: helps; stab: holds the trunk or a joint steady.
   Sources are listed at the bottom of movements.html. */
window.MOVEMENTS = [
  // ───────────── Lower body
  {
    id: 'squat', name: 'Squat', group: 'Lower body',
    examples: 'Goblet squat · back squat · front squat · leg press',
    summary: 'Sitting down and standing up with the load carried on the trunk. Hips, knees and ankles bend together, so it trains the front of the thigh and the glutes through a long range.',
    joints: 'Hip, knee and ankle flex on the way down and extend on the way up. The spine holds its shape.',
    prime: ['vastus-lateralis', 'vastus-medialis', 'glute-max', 'adductors'],
    assist: ['rectus-femoris', 'soleus'],
    stab: ['erector-spinae', 'multifidus', 'rectus-abdominis', 'obliques', 'transversus-abdominis', 'glute-med', 'biceps-femoris', 'hamstrings-medial'],
    poses: ['Back squat: standing', 'Bottom'],
    steps: [
      ['Set the feet', 'About shoulder width apart, toes turned out 10–30°. Keep the whole foot on the floor: heel, big toe and little toe.'],
      ['Brace', 'Breathe in low and tighten the trunk as if you were about to be pushed.'],
      ['Sit down between the hips', 'Bend the hips and knees together. Let the knees travel forward and track in line with the feet.'],
      ['Reach depth', 'Go as deep as you can with the heels down and the back in the same shape, ideally until the thighs are at least parallel to the floor.'],
      ['Stand up', 'Push the floor away. Hips and chest rise at the same speed.']
    ],
    faults: [
      ['Heels lift', 'Usually the ankles do not bend far enough. Raise the heels on a 1–2 cm plate or wear lifting shoes, and work on ankle mobility.'],
      ['Knees cave inward', 'Lower the load and push the knees out over the second toe. Stiff ankles make this worse; single-leg and hip abductor work helps.'],
      ['Hips rise first', 'The thighs are giving out and the back is taking over. Lower the load, pause at the bottom, and use goblet or front squats for a while.'],
      ['Lower back tucks under at the bottom', 'A small tuck is normal. If it is large or uncomfortable under load, stop just above that depth and build the range over time.']
    ],
    ladder: [
      ['Sit to stand from a chair', 'Body weight, to a lower seat as it gets easier.'],
      ['Goblet squat', 'One weight held at the chest. The load in front makes an upright squat easy to learn.'],
      ['Back squat', 'Bar across the upper back. Allows the heaviest loads.'],
      ['Front squat', 'Bar on the front of the shoulders. More upright, harder on the thighs and upper back.'],
      ['Pause squat', 'Hold the bottom for 2–3 seconds to build strength where the lift is hardest.']
    ],
    vary: [
      ['Depth', 'In a 10-week trial, full squats grew the glutes and adductors more than half squats, with the same growth in the front of the thigh.'],
      ['Front squat, raised heels', 'A more upright trunk moves work toward the knee extensors and asks less of the lower back.'],
      ['Holding the knees back', 'Stopping the knees from passing the toes lowers knee torque a little but sharply raises the load on the hips and lower back.'],
      ['Leg press, hack squat', 'The same joint pattern with the trunk supported. Useful for extra thigh work or when the back is the limit.']
    ],
    dose: 'One or two squat variations, twice a week. 3–4 sets of 5–10 reps for strength and size; goblet squats and leg presses also work well at 8–15 reps.',
    note: 'Deep squats are not harmful to healthy knees. Reviews of squat biomechanics find no evidence that squatting below parallel damages ligaments or cartilage, and suggest that half squats with very heavy loads stress the knee and spine more than deep squats with lighter ones. The squat does little for the rectus femoris and hamstrings, so pair it with a hinge and a lunge.'
  },
  {
    id: 'hinge', name: 'Hinge', group: 'Lower body',
    examples: 'Romanian deadlift · deadlift · hip thrust · kettlebell swing',
    summary: 'Bending at the hips with the spine held still, then driving the hips forward. This is how you pick things up, and it trains the whole back of the body: glutes, hamstrings and spinal erectors.',
    joints: 'The hip flexes and extends through a large range. The knees stay slightly bent, and the spine holds its position against a large bending load.',
    prime: ['glute-max', 'biceps-femoris', 'hamstrings-medial', 'erector-spinae'],
    assist: ['adductors', 'latissimus', 'trapezius', 'forearm-flexors'],
    stab: ['multifidus', 'quadratus-lumborum', 'rectus-abdominis', 'obliques', 'transversus-abdominis', 'rhomboids'],
    poses: ['Romanian deadlift: standing', 'Hips back'],
    steps: [
      ['Stand tall', 'Feet hip width apart, the bar or weights against the thighs, knees unlocked.'],
      ['Brace', 'Breathe in low and tighten the trunk.'],
      ['Push the hips back', 'Send the hips straight back as if closing a door behind you. The shins stay nearly vertical and the weight slides down the thighs.'],
      ['Stop at the hamstrings’ limit', 'Lower until you feel a strong stretch in the hamstrings, usually with the weight just below the knees, and before the back changes shape.'],
      ['Drive the hips forward', 'Stand up by squeezing the glutes. Finish tall without leaning back.']
    ],
    faults: [
      ['It turns into a squat', 'The knees are bending too much. Keep the shins vertical and think “hips back”, not “down”.'],
      ['The weight drifts away from the legs', 'Keep it touching the thighs and shins. Pull the shoulders down toward the hips to switch on the lats.'],
      ['The back changes shape under load', 'Shorten the range or reduce the load so the spine stays in the position it started in.'],
      ['Leaning back at the top', 'Finish with hips and shoulders stacked. Extra lean loads the spine without adding glute work.']
    ],
    ladder: [
      ['Hip hinge with a stick along the spine', 'The stick touches the head, upper back and tailbone throughout.'],
      ['Kettlebell or dumbbell Romanian deadlift', 'Light load, full hamstring stretch.'],
      ['Barbell Romanian deadlift', 'The main builder for hamstrings and glutes.'],
      ['Deadlift from the floor', 'Barbell or trap bar. The heaviest lift most people will do.'],
      ['Single-leg Romanian deadlift', 'Adds balance and hip control.']
    ],
    vary: [
      ['Romanian deadlift', 'Straighter knees and a long hamstring stretch. Hamstring activity is higher than that of the spinal erectors.'],
      ['Deadlift from the floor', 'More knee bend brings in the quadriceps. Across deadlift variations the spinal erectors and quadriceps were more active than the glutes and hamstrings.'],
      ['Trap (hex) bar', 'The load sits in line with the body. Peak moments at the lower back and hip are lower, and at the knee higher, than with a straight bar.'],
      ['Hip thrust, glute bridge', 'Hip extension with bent knees: more glute, less hamstring and back. Glute growth matched that from squats in one trial.']
    ],
    dose: 'One or two hinge variations, 1–2 times a week. Heavy deadlifts: 2–4 sets of 3–6 reps. Romanian deadlifts and hip thrusts: 3–4 sets of 6–12. This pattern is tiring and needs less volume than the others.',
    note: 'A flat back is a sensible default under heavy load. But some rounding is unavoidable (the lumbar spine flexes even when it looks straight), and a systematic review found no good evidence that lifting with a rounder back predicts low-back pain. Build the load gradually and the back adapts like any other tissue.'
  },
  {
    id: 'lunge', name: 'Lunge', group: 'Lower body',
    examples: 'Split squat · lunge · step-up · single-leg squat',
    summary: 'A squat on one leg at a time, with the feet split front to back. Each leg produces force on its own while the hip muscles keep the pelvis level, which is what walking, running and climbing stairs require.',
    joints: 'The front hip and knee flex and extend; the rear hip extends. The pelvis has to stay level over a narrow base.',
    prime: ['vastus-lateralis', 'vastus-medialis', 'glute-max'],
    assist: ['adductors', 'rectus-femoris', 'biceps-femoris', 'hamstrings-medial', 'soleus'],
    stab: ['glute-med', 'gluteus-minimus', 'tfl', 'deep-rotators', 'obliques', 'quadratus-lumborum', 'peroneals'],
    poses: ['Split squat: top', 'Bottom'],
    steps: [
      ['Take a long split stance', 'Feet hip width apart side to side and about two foot-lengths apart front to back, rear heel off the floor.'],
      ['Drop straight down', 'Lower the rear knee toward the floor under the hip. The trunk stays tall or leans slightly forward.'],
      ['Keep the front foot flat', 'The whole foot stays down and the knee tracks over the middle toes.'],
      ['Push through the front leg', 'Stand up mostly with the front leg. The rear leg is there for balance.']
    ],
    faults: [
      ['Front knee falls inward', 'Reduce the load and slow down. Hold a support with one hand until the knee tracks over the foot.'],
      ['Feet in one line', 'Keep the feet hip width apart so the base is stable.'],
      ['Pushing off the rear leg', 'Shift more weight onto the front foot, or put the rear foot on a bench.'],
      ['Front heel lifts', 'Take a longer stance.']
    ],
    ladder: [
      ['Assisted split squat', 'One hand on a support.'],
      ['Split squat', 'Feet stay in place. Add dumbbells when 12 reps are easy.'],
      ['Reverse lunge', 'Step back and return. Easier on the knee than stepping forward.'],
      ['Walking lunge', 'Continuous steps; more balance and more glute.'],
      ['Rear-foot-elevated split squat', 'Rear foot on a bench. Nearly all the load is on the front leg.'],
      ['Single-leg squat to a box', 'Lower the box over time.']
    ],
    vary: [
      ['Trunk leaning forward, longer step', 'More demand on the hip extensors: glutes and hamstrings.'],
      ['Trunk upright, shorter step', 'More demand on the knee extensors.'],
      ['Rear foot elevated', 'In trained rugby players, five weeks of these improved squat strength, sprint speed and change of direction as much as back squats did.'],
      ['Step-up, lateral lunge', 'Adds a vertical or sideways demand. Sideways versions load the adductors and gluteus medius more.']
    ],
    dose: '2–3 sets of 6–12 reps per leg, 1–2 times a week. Start with the weaker leg and match its reps on the other side.',
    note: 'Women injure the anterior cruciate ligament more often than men in landing and cutting sports, and a knee that collapses inward on landing is one of the predictors. Single-leg strength work, done with the knee tracking over the foot, is a standard part of the training programmes that reduce these injuries.'
  },
  // ───────────── Upper body
  {
    id: 'push-horizontal', name: 'Horizontal push', group: 'Upper body',
    examples: 'Push-up · bench press · dumbbell press · dip',
    summary: 'Pushing a load away from the chest, or the body away from the floor. It trains the chest, the front of the shoulder and the triceps.',
    joints: 'The shoulder brings the upper arm forward and across the body, and the elbow extends. The shoulder blades glide around the ribcage in a push-up and are held back on a bench.',
    prime: ['pectoralis-major', 'deltoid', 'triceps'],
    assist: ['serratus'],
    stab: ['rotator-cuff', 'subscapularis', 'trapezius', 'rectus-abdominis', 'obliques', 'transversus-abdominis'],
    poses: ['Push-up: top', 'Bottom'],
    steps: [
      ['Hands under the shoulders', 'Slightly wider than shoulder width, fingers pointing forward.'],
      ['Make a plank', 'Squeeze the glutes and abs so the body is one straight line from head to heels.'],
      ['Lower as one piece', 'Elbows at about 30–60° from the sides, forearms vertical. The chest reaches the floor before the hips or chin.'],
      ['Push the floor away', 'Press until the elbows are straight and the shoulder blades spread around the ribcage.']
    ],
    faults: [
      ['Hips sag or lift', 'The trunk is failing before the arms. Put the hands on a bench so you can hold the plank.'],
      ['Elbows flare straight out', 'Tuck them to about 45° and turn the hands out slightly.'],
      ['Half reps', 'Use an easier version through the full range, not a harder one through half of it.'],
      ['Head reaches for the floor', 'Keep the neck long. The chest leads.']
    ],
    ladder: [
      ['Incline or kneeling push-up', 'Hands on a bench or bar, or knees on the floor: about 40–55% of body weight on the hands.'],
      ['Push-up', 'About 64% of body weight.'],
      ['Feet-elevated push-up', 'Feet on a bench: about 70–74% of body weight.'],
      ['Dumbbell or barbell bench press', 'Loadable in small steps.'],
      ['Weighted push-up or dip', 'For strength beyond body weight.']
    ],
    vary: [
      ['Bench press', 'Easy to load precisely. With effort matched, push-ups and bench presses produced similar strength and muscle gains in trials.'],
      ['Incline press', 'A bench at 30–45° moves work to the upper chest and the front of the shoulder.'],
      ['Close grip, dip', 'More triceps.'],
      ['Dumbbells', 'Each arm works alone, through a slightly longer range.']
    ],
    dose: '3–4 sets, twice a week. 5–10 reps for loaded presses. Take push-ups to within 1–3 reps of failure, and move to a harder version once you pass about 20.',
    note: 'The push-up scales further than most people expect: from about 41% of body weight with the hands raised 60 cm to about 74% with the feet raised 60 cm. In a push-up the shoulder blades are free to move, which trains the serratus anterior in a way the bench press does not.'
  },
  {
    id: 'push-vertical', name: 'Vertical push', group: 'Upper body',
    examples: 'Overhead press · dumbbell press · landmine press · pike push-up',
    summary: 'Pressing a load overhead. It trains the shoulders and triceps, and it needs the shoulder blades to rotate upward and the trunk to stay stacked under the load.',
    joints: 'The arm rises to about 180°. Roughly two thirds of that comes from the shoulder joint and one third from the shoulder blade rotating upward on the ribcage. The elbow extends.',
    prime: ['deltoid', 'triceps'],
    assist: ['trapezius', 'serratus', 'pectoralis-major', 'supraspinatus'],
    stab: ['rotator-cuff', 'subscapularis', 'rectus-abdominis', 'obliques', 'transversus-abdominis', 'erector-spinae', 'glute-max'],
    poses: ['Overhead press: start', 'Lockout'],
    steps: [
      ['Start at the collarbones', 'Bar or dumbbells at shoulder height, forearms vertical, elbows slightly in front of the bar.'],
      ['Set the base', 'Feet hip width apart, glutes and abs tight, ribs down.'],
      ['Press in a straight line', 'Move the head back to let the bar pass, then bring it through so the bar finishes over the shoulders, hips and mid-foot.'],
      ['Finish tall', 'Elbows straight, shoulders lifted slightly toward the ears.']
    ],
    faults: [
      ['Leaning back', 'The load is too heavy or the ribs are flaring. Squeeze the glutes, lower the load, or press one arm at a time.'],
      ['Bar loops forward around the face', 'Tuck the chin and press straight up.'],
      ['Shoulders pinned down', 'Let the shoulder blades rotate and rise as the arms go up. That movement is part of full range.'],
      ['Arms will not go overhead without arching', 'Use a landmine or high-incline press while you work on upper-back and lat mobility.']
    ],
    ladder: [
      ['Pike push-up', 'Hips high, head toward the floor. No equipment.'],
      ['Landmine or high-incline dumbbell press', 'A pressing angle between horizontal and vertical.'],
      ['Seated dumbbell press', 'Back supported.'],
      ['Standing dumbbell press', 'The trunk has to hold the load.'],
      ['Standing barbell press', 'The heaviest strict overhead press.']
    ],
    vary: [
      ['Standing or seated', 'Standing needs more work from the trunk and shoulder stabilisers. In one study the standing dumbbell press gave the highest deltoid activity and the lowest load lifted.'],
      ['Dumbbells or barbell', 'Dumbbells allow a freer path and a neutral grip, which many shoulders prefer. A barbell allows more load and more triceps.'],
      ['Landmine press', 'The bar moves in an arc. A good option when full overhead range is not available.']
    ],
    dose: '3–4 sets of 5–10 reps, 1–2 times a week. Loads are smaller than in horizontal presses and progress is slower, so use the smallest plates you have.',
    note: 'People with shoulder pain often show less upward rotation of the shoulder blade when they raise the arm. The muscles that produce it, the serratus anterior and the upper and lower trapezius, are trained by overhead pressing itself, as long as the shoulder blades are allowed to move.'
  },
  {
    id: 'pull-horizontal', name: 'Horizontal pull', group: 'Upper body',
    examples: 'Inverted row · dumbbell row · barbell row · cable row',
    summary: 'Pulling a load toward the trunk, or the trunk toward a bar. It trains the lats and the muscles between and around the shoulder blades.',
    joints: 'The shoulder extends as the elbow bends, and the shoulder blade moves back toward the spine.',
    prime: ['latissimus', 'rhomboids', 'trapezius', 'deltoid'],
    assist: ['teres-major', 'biceps', 'brachialis', 'brachioradialis', 'rotator-cuff'],
    stab: ['erector-spinae', 'multifidus', 'forearm-flexors', 'obliques', 'glute-max', 'biceps-femoris', 'hamstrings-medial'],
    poses: ['Bent-over row: arms long', 'Bar to the ribs'],
    steps: [
      ['Hinge and hold', 'Push the hips back until the trunk is between 45° and nearly parallel to the floor. Brace and keep that angle.'],
      ['Start with long arms', 'Let the shoulder blades spread apart at the bottom.'],
      ['Pull the elbows back', 'Lead with the elbows toward the hips. The bar touches the lower ribs.'],
      ['Squeeze, then lower', 'Bring the shoulder blades together for a moment, then lower under control to a full stretch.']
    ],
    faults: [
      ['Standing up with each rep', 'The load is too heavy. Reduce it, or support the chest on an incline bench.'],
      ['Shrugging toward the ears', 'Keep the neck long and pull the elbows toward the hips.'],
      ['Short range', 'Reach fully at the bottom and touch the trunk at the top.'],
      ['The lower back tires first', 'Switch to a chest-supported, one-arm or inverted row.']
    ],
    ladder: [
      ['Inverted row, body upright', 'Rings, a low bar or a sturdy table. The more upright you stand, the lighter it is.'],
      ['Inverted row, body horizontal', 'Heels on the floor, body in a straight line.'],
      ['One-arm dumbbell row', 'Other hand on a bench.'],
      ['Chest-supported row', 'Takes the lower back out, so the upper back can work to its limit.'],
      ['Barbell bent-over row', 'The heaviest version; the whole back works.']
    ],
    vary: [
      ['Inverted row', 'Of three rows compared in one study, it gave the highest lat and upper-back activity with the lowest load on the lumbar spine.'],
      ['Bent-over row', 'Works the whole back hard and evenly, including the spinal erectors, but produces the largest spinal load.'],
      ['One-arm row', 'Adds a twisting load that the trunk has to resist.'],
      ['Elbows wide or close', 'Wide elbows favour the rear deltoid, rhomboids and middle trapezius. Elbows close to the ribs favour the lats.']
    ],
    dose: '3–4 sets of 8–15 reps, twice a week. A common rule is at least one set of pulling for every set of pushing.',
    note: 'The evidence for an exact push-to-pull ratio is thin, but rows are the pattern most often missing from home and gym routines, and the muscles they train hold the shoulder blades in place for every other upper-body lift. The row is also the easiest pull to start: an inverted row can be made as light as you need.'
  },
  {
    id: 'pull-vertical', name: 'Vertical pull', group: 'Upper body',
    examples: 'Pull-up · chin-up · lat pulldown · assisted pull-up',
    summary: 'Pulling the body up to a bar, or a bar down to the chest. It is the main builder of the lats and of the muscles that bend the elbow.',
    joints: 'The upper arm comes down from overhead to the side, the elbow bends, and the shoulder blade rotates downward and moves down the ribcage.',
    prime: ['latissimus', 'teres-major'],
    assist: ['biceps', 'brachialis', 'brachioradialis', 'trapezius', 'rhomboids', 'pectoralis-major', 'deltoid'],
    stab: ['forearm-flexors', 'rotator-cuff', 'subscapularis', 'rectus-abdominis', 'obliques'],
    poses: ['Pull-up: dead hang', 'Chin over the bar'],
    steps: [
      ['Hang with straight arms', 'Grip slightly wider than the shoulders. Ribs down, legs slightly in front of the body.'],
      ['Shoulders first', 'Pull the shoulder blades down, away from the ears, before the elbows bend.'],
      ['Drive the elbows down', 'Pull the elbows toward the ribs until the chin clears the bar. The chest rises toward it.'],
      ['Lower all the way', 'Take 2–3 seconds to return to straight arms.']
    ],
    faults: [
      ['Half reps', 'Start from straight arms and finish with the chin over the bar. Use a band, an assisted machine or pulldowns to get the full range.'],
      ['Kicking or swinging', 'Cross the feet, squeeze the glutes and pause at the bottom of each rep.'],
      ['Chin reaching for the bar', 'Keep the neck neutral and bring the chest up.'],
      ['Shoulders stay shrugged', 'Practise scapular pull-ups: hang, and move only the shoulder blades.']
    ],
    ladder: [
      ['Lat pulldown', 'The same pattern at any load.'],
      ['Dead hang and scapular pull-up', 'Builds grip and the first few centimetres of the pull.'],
      ['Band-assisted pull-up', 'A band under the feet or knees takes part of the weight.'],
      ['Slow lowering', 'Jump or step to the top and take 3–5 seconds to come down.'],
      ['Chin-up, then pull-up', 'Palms toward you is usually easier.'],
      ['Weighted pull-up', 'Once you can do about 8–10 clean reps.']
    ],
    vary: [
      ['Chin-up (palms toward you)', 'More biceps and chest activity.'],
      ['Pull-up (palms away)', 'More lower trapezius activity. Lat activity is similar in both.'],
      ['Grip width', 'Lat activity is much the same with narrow, medium and wide pulldown grips. A medium grip allows the most load.'],
      ['Lat pulldown', 'Pull the bar to the upper chest, in front of the head.']
    ],
    dose: '3–4 sets, twice a week. Pulldowns at 8–12 reps. For pull-ups, do several sets of a few good reps and add reps before adding load.',
    note: 'A first pull-up is a realistic goal for most women and usually takes a few months of consistent work. Body weight counts as much as strength here, so pulldowns, band-assisted reps and slow lowering do the building until the full movement arrives. Women gain upper-body strength at the same relative rate as men, or slightly faster.'
  },
  // ───────────── Whole body
  {
    id: 'carry', name: 'Loaded carry', group: 'Whole body',
    examples: 'Farmer’s carry · suitcase carry · front carry · overhead carry',
    summary: 'Picking up a load and walking with it. Only the legs move much, but the grip, shoulders, trunk and hips have to hold their position with every step.',
    joints: 'Normal walking at the hip, knee and ankle. The hands, shoulders and spine hold still against the load, and the hip abductors keep the pelvis level each time one foot is off the ground.',
    prime: ['forearm-flexors', 'trapezius', 'obliques', 'quadratus-lumborum', 'glute-med'],
    assist: ['erector-spinae', 'glute-max', 'vastus-lateralis', 'vastus-medialis', 'soleus', 'gastrocnemius'],
    stab: ['rectus-abdominis', 'transversus-abdominis', 'multifidus', 'rotator-cuff', 'rhomboids', 'gluteus-minimus', 'forearm-extensors'],
    poses: ['Farmer’s carry: stance', 'Stride'],
    steps: [
      ['Pick it up with a hinge', 'Stand between the weights, hinge down, grip hard and stand up.'],
      ['Stand tall', 'Shoulders level, ribs over the pelvis, eyes forward.'],
      ['Walk with normal steps', 'Short, quick strides. The weights should not swing or pull you sideways.'],
      ['Set it down the same way', 'Stop, hinge and lower. Do not drop and twist.']
    ],
    faults: [
      ['Leaning away from a one-sided load', 'Staying vertical is the exercise. Use a lighter weight.'],
      ['Shoulders rounding or shrugging', 'Chest up, long neck, arms hanging straight.'],
      ['Long, slow, wobbly steps', 'Shorten the stride.'],
      ['Grip fails after a few metres', 'That is your limit for now. Use the heaviest load you can carry for 20–30 m with good posture.']
    ],
    ladder: [
      ['Farmer’s carry, two light weights', 'Learn the posture.'],
      ['Suitcase carry', 'One weight, one side. Swap hands each length.'],
      ['Heavy farmer’s carry', 'Work toward half of body weight in total, then more.'],
      ['Front carry', 'A sandbag or a weight held at the chest.'],
      ['Overhead carry', 'One arm locked out overhead. Light loads.']
    ],
    vary: [
      ['Suitcase carry', 'With the load on one side, the quadratus lumborum and abdominal wall on the other side work to keep the trunk upright and the pelvis level.'],
      ['Farmer’s carry', 'The heaviest version, with the largest demand on grip and upper back.'],
      ['Front carry', 'More work for the spinal erectors and upper back, and harder breathing under load.'],
      ['Overhead carry', 'Mainly a shoulder-stability and trunk exercise.']
    ],
    dose: '3–5 carries of 20–40 m, or 30–60 seconds, 1–2 times a week at the end of a session. Add load before distance.',
    note: 'Grip strength is one of the strongest simple predictors of health in later life. In a study of about 140,000 adults in 17 countries, each 5 kg lower grip strength went with a 16% higher risk of death over four years. Grip is a marker of whole-body strength, not a cause in itself, but carries train it together with everything that holds you upright.'
  },
  {
    id: 'trunk', name: 'Brace and rotate', group: 'Whole body',
    examples: 'Plank · side plank · bird dog · Pallof press · cable chop',
    summary: 'The trunk has two jobs: to stay stiff so that force from the legs reaches the arms, and to turn. Most trunk training is about the first job, resisting movement. A smaller part is about producing rotation.',
    joints: 'In bracing exercises the spine and pelvis hold still while the limbs move or a load tries to bend or twist them. In rotation the turn comes mostly from the hips and upper back; each lumbar joint rotates only a few degrees.',
    prime: ['obliques', 'rectus-abdominis', 'transversus-abdominis'],
    assist: ['quadratus-lumborum', 'erector-spinae', 'multifidus', 'serratus', 'latissimus'],
    stab: ['glute-max', 'glute-med', 'iliopsoas', 'diaphragm', 'pelvic-floor'],
    poses: ['Plank: resist sagging', 'Bird dog: resist twisting'],
    stepsTitle: 'Four jobs to train',
    steps: [
      ['Resist arching: plank, dead bug, ab-wheel rollout', 'Hold a straight line from head to heels with the ribs pulled toward the pelvis. End the set when the lower back starts to sag.'],
      ['Resist side bending: side plank, suitcase carry', 'Elbow under the shoulder, hips lifted and stacked. Train both sides equally.'],
      ['Resist twisting: bird dog, Pallof press', 'Move an arm, a leg or a cable while the hips and shoulders stay square.'],
      ['Rotate: cable chop and lift, medicine-ball throw', 'Turn through the hips and upper back together and pivot on the back foot. Pelvis and ribcage move as one block.']
    ],
    faults: [
      ['Holding the breath', 'Brace and keep breathing. A hold you cannot breathe through is too hard.'],
      ['Long, sagging planks', 'Several 10-second holds at full tension do more than one loose two-minute hold.'],
      ['Hips swinging in bird dogs and Pallof presses', 'Slow down and reduce the load until only the limbs move.'],
      ['Only crunches', 'Curl-ups train the rectus abdominis well but cover one job of four. Add the others.']
    ],
    ladder: [
      ['Dead bug and bird dog', 'On the floor, slow, opposite arm and leg.'],
      ['Plank and side plank', 'Repeated 10-second holds; add repetitions before time.'],
      ['Pallof press, suitcase carry', 'Standing, with a load trying to turn or tip you.'],
      ['Ab-wheel rollout, hanging knee raise', 'High demand on the abdominal wall.'],
      ['Cable chop and lift, rotational throw', 'Fast, powerful rotation through the hips.']
    ],
    vary: [
      ['Squats, deadlifts and carries', 'Heavy free-weight lifts already load the trunk muscles hard. Direct trunk work adds to them; it does not replace them.'],
      ['Curl-up, crunch, leg raise', 'Train the rectus abdominis through movement and build it most directly.'],
      ['Short repeated holds', 'Building endurance with holds of about 10 seconds, and adding repetitions instead of time, keeps the quality of each hold high.']
    ],
    dose: 'Two to four exercises covering different jobs, 2–3 sets each, 2–3 times a week. Holds of 10–30 seconds, or 8–12 controlled reps per side.',
    note: 'For back health, trunk muscle endurance appears to matter more than maximal trunk strength, and no single exercise trains every part of the abdominal wall. Bracing also involves the diaphragm above and the pelvic floor below. Leaking during heavy lifts or jumps is common and treatable; a pelvic-floor physiotherapist can help.'
  }
];
