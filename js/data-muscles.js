/* Muscle reference. Anatomy follows Gray's Anatomy (42nd ed.); training notes follow the
   resistance-training literature listed at the bottom of muscles.html. */
window.MUSCLES = [
  // ───────────── Neck & shoulders
  {
    id: 'sternocleidomastoid', name: 'Sternocleidomastoid', latin: 'Musculus sternocleidomastoideus', group: 'Neck & shoulders',
    summary: 'The rope-like muscle that stands out on the side of the neck when you turn your head. It turns and tilts the head and helps lift the ribcage in hard breathing.',
    origin: 'Manubrium of the sternum and medial third of the clavicle (two heads).',
    insertion: 'Mastoid process of the temporal bone and the lateral superior nuchal line.',
    action: 'One side: tilts the head toward the same shoulder and rotates the face to the opposite side. Both sides: flex the neck; raise the sternum in forced inhalation.',
    nerve: 'Accessory nerve (CN XI); sensory fibres from C2–C3.',
    traits: 'A two-headed strap muscle with long parallel fibres built for range and speed rather than force. It works all day against the weight of the head (about 4.5–5 kg), so it is often overworked rather than weak.',
    exercises: [
      ['Chin tuck (supine or against a wall)', 'Trains the deep neck flexors that should share the load with it.'],
      ['Supine neck flexion hold', 'Lift the head 2–3 cm off the floor with the chin tucked and hold.'],
      ['Isometric side and rotation holds', 'Press the head into your hand or a band without moving.']
    ],
    dose: '2–3 sets of 10–15 slow reps or 10–20 s holds, 2–3 times a week. Light loads are enough; this is endurance and control work.',
    cues: ['Keep the chin slightly tucked; do not jut the jaw forward.', 'Avoid fast, jerky neck circles under load.', 'If your neck takes over during ab work, support the head lightly and curl from the ribs.'],
    note: 'A forward-head posture keeps this muscle short and busy. Changing position often and strengthening the upper back usually helps more than stretching the neck.'
  },
  {
    id: 'trapezius', name: 'Trapezius', latin: 'Musculus trapezius', group: 'Neck & shoulders',
    summary: 'A large kite-shaped sheet covering the upper back and neck. Its three fibre regions move and steady the shoulder blade, which is the platform every arm movement is built on.',
    origin: 'External occipital protuberance, nuchal ligament, and the spinous processes of C7–T12.',
    insertion: 'Lateral third of the clavicle, acromion, and spine of the scapula.',
    action: 'Upper fibres elevate and upwardly rotate the scapula. Middle fibres retract it. Lower fibres depress and upwardly rotate it. Together they rotate the scapula so the arm can go overhead.',
    nerve: 'Accessory nerve (CN XI) for movement; C3–C4 for sensation.',
    traits: 'Three functional parts with different fibre directions, shown on the figure as three bands. The upper part is commonly overactive, while the lower part is commonly undertrained, so balanced training matters more than volume.',
    exercises: [
      ['Shrug (dumbbell, barbell or trap bar)', 'Upper fibres. Lift straight up with a 1-second pause at the top.'],
      ['Chest-supported row, elbows wide', 'Middle fibres. Squeeze the shoulder blades together.'],
      ['Prone or incline Y-raise', 'Lower fibres. Light load, arms in line with the fibres (about 135°).'],
      ['Overhead press and loaded carries', 'Train the whole muscle as a scapular rotator and stabiliser.']
    ],
    dose: 'Rows and presses already give it a lot of work. Add 4–8 direct sets a week: 8–15 reps for shrugs, 12–20 for Y-raises.',
    cues: ['Do not roll the shoulders in shrugs; the fibres pull up, not in circles.', 'In Y-raises keep the ribs down so the lower back does not do the work.', 'Let the shoulder blades move freely in overhead work rather than pinning them down.'],
    note: 'Neck and shoulder tension in desk workers responds well to strength training of this region: several trials found that specific neck and shoulder strengthening reduced pain.'
  },
  {
    id: 'deltoid', name: 'Deltoid', latin: 'Musculus deltoideus', group: 'Neck & shoulders',
    summary: 'The rounded cap of the shoulder. Three heads wrap the joint and lift the arm forward, sideways and backward.',
    origin: 'Lateral third of the clavicle (anterior head), acromion (middle head), spine of the scapula (posterior head).',
    insertion: 'Deltoid tuberosity on the lateral shaft of the humerus.',
    action: 'Middle: abducts the arm. Anterior: flexes and internally rotates it. Posterior: extends and externally rotates it.',
    nerve: 'Axillary nerve (C5–C6).',
    traits: 'The middle head is multipennate: many short fibres packed at an angle, which gives high force for its size. The anterior head gets plenty of work from pressing, so the middle and posterior heads usually need the direct attention.',
    exercises: [
      ['Overhead press (dumbbell or barbell)', 'Main strength builder for the anterior and middle heads.'],
      ['Lateral raise (cable or dumbbell)', 'Middle head. Cables keep tension at the bottom of the lift.'],
      ['Reverse fly or face pull', 'Posterior head. Lead with the elbows.'],
      ['Incline press', 'Anterior head together with the upper chest.']
    ],
    dose: '8–16 direct sets a week, mostly for the middle and posterior heads. Press at 5–10 reps; raises respond well to 10–20 reps taken close to failure.',
    cues: ['Raise in the scapular plane, about 20–30° in front of the body, for a more comfortable shoulder.', 'Do not swing or shrug the weight up; reduce the load instead.', 'Stop presses if you feel a pinch at the front of the shoulder and adjust grip width or angle.'],
    note: 'The deltoid lifts the arm, but the rotator cuff keeps the ball of the humerus centred while it does. Train both.'
  },
  // ───────────── Chest
  {
    id: 'pectoralis-major', name: 'Pectoralis major', latin: 'Musculus pectoralis major', group: 'Chest',
    summary: 'The fan-shaped chest muscle. It brings the arm across and in front of the body and is the prime mover in every pushing movement.',
    origin: 'Clavicular head: medial half of the clavicle. Sternocostal head: sternum, costal cartilages 1–6 and the aponeurosis of the external oblique.',
    insertion: 'Lateral lip of the intertubercular (bicipital) groove of the humerus.',
    action: 'Adducts, horizontally adducts and internally rotates the arm. The clavicular head also flexes the shoulder.',
    nerve: 'Medial and lateral pectoral nerves (C5–T1).',
    traits: 'Fibres converge from a wide origin and twist before inserting, so different angles load different regions. It produces the most force in the stretched position, with the elbows behind the chest.',
    exercises: [
      ['Bench press or push-up', 'Basic horizontal press for the whole muscle.'],
      ['Incline press (15–30°)', 'Shifts emphasis to the clavicular (upper) fibres.'],
      ['Dumbbell or cable fly', 'Loads the muscle at long length; use a deep, controlled stretch.'],
      ['Dip, leaning forward', 'Emphasises the lower sternocostal fibres.']
    ],
    dose: '10–20 sets a week across 2 sessions. Presses at 5–12 reps, flies at 10–20 reps.',
    cues: ['Set the shoulder blades back and down on the bench and keep them there.', 'Lower under control to a full stretch; bouncing the bar removes the most useful part of the rep.', 'Keep the elbows about 45–70° from the torso, not flared to 90°.'],
    note: 'Breast tissue lies on top of the fascia of this muscle. Chest training does not shrink or change breast tissue; it builds the muscle underneath and improves pushing strength.'
  },
  {
    id: 'serratus', name: 'Serratus anterior', latin: 'Musculus serratus anterior', group: 'Chest',
    summary: 'The saw-toothed muscle on the side of the ribcage. It holds the shoulder blade against the ribs and rotates it upward when you reach or press overhead.',
    origin: 'Outer surfaces of ribs 1–8 or 9.',
    insertion: 'Front surface of the medial border of the scapula.',
    action: 'Protracts the scapula, rotates it upward (with the trapezius), and keeps it flat against the thorax.',
    nerve: 'Long thoracic nerve (C5–C7).',
    traits: 'Finger-like slips interlock with the external oblique. Weakness or nerve injury lets the shoulder blade lift off the ribcage ("winging").',
    exercises: [
      ['Push-up plus', 'At the top of a push-up, push the floor away to round the upper back slightly.'],
      ['Cable or band serratus punch', 'Reach forward at the end of each rep.'],
      ['Wall slide with a foam roller', 'Reach up and forward.'],
      ['Landmine or overhead press, full reach', 'Finish each rep by reaching.']
    ],
    dose: '2–3 sets of 10–15 reps, 2–3 times a week, as a warm-up or accessory.',
    cues: ['Reach long at the end of pressing reps instead of stopping when the elbow locks.', 'Keep the neck relaxed; the upper trapezius should not take over.'],
    note: ''
  },
  // ───────────── Back
  {
    id: 'latissimus', name: 'Latissimus dorsi', latin: 'Musculus latissimus dorsi', group: 'Back',
    summary: 'The broadest muscle of the back. It pulls the arm down and back, as in pull-ups, rowing and swimming.',
    origin: 'Spinous processes of T7–L5 and the sacrum through the thoracolumbar fascia, the iliac crest, the lower 3–4 ribs, and often the inferior angle of the scapula.',
    insertion: 'Floor of the intertubercular groove of the humerus.',
    action: 'Extends, adducts and internally rotates the arm. With the arms fixed overhead it lifts the trunk (climbing).',
    nerve: 'Thoracodorsal nerve (C6–C8).',
    traits: 'A thin, wide sheet with very long fibres. It links the arm to the pelvis through the thoracolumbar fascia, so it also contributes to trunk stiffness in heavy lifts.',
    exercises: [
      ['Pull-up or lat pulldown', 'Vertical pull. Drive the elbows down toward the hips.'],
      ['Single-arm dumbbell or cable row', 'Pull the elbow toward the hip, not the shoulder.'],
      ['Straight-arm pulldown', 'Isolates shoulder extension without the biceps.'],
      ['Seated cable row, neutral grip', 'Horizontal pull with a full reach forward.']
    ],
    dose: '10–20 sets a week across 2 sessions, mixing vertical and horizontal pulls. 6–15 reps.',
    cues: ['Start each rep from a full stretch with the arm long.', 'Think "elbows to back pockets" rather than pulling with the hands.', 'Avoid leaning far back and turning a pulldown into a row.'],
    note: 'Most beginners cannot do a bodyweight pull-up yet. Band-assisted reps, slow lowering-only reps and pulldowns build toward it reliably.'
  },
  {
    id: 'rhomboids', name: 'Rhomboids', latin: 'Musculi rhomboidei major et minor', group: 'Back',
    summary: 'Two flat muscles between the spine and the shoulder blade, mostly hidden under the trapezius. They pull the shoulder blades together.',
    origin: 'Spinous processes of C7–T1 (minor) and T2–T5 (major).',
    insertion: 'Medial border of the scapula, from the root of its spine to the inferior angle.',
    action: 'Retract and elevate the scapula and rotate it downward; hold the scapula against the ribcage.',
    nerve: 'Dorsal scapular nerve (C4–C5).',
    traits: 'Short, oblique fibres running down and outward from the spine. They work with the middle trapezius and oppose the serratus anterior, so the pair controls how the shoulder blade glides.',
    exercises: [
      ['Chest-supported row', 'Pause for a second with the shoulder blades squeezed together.'],
      ['Face pull', 'Pull toward the forehead with the elbows high.'],
      ['Band pull-apart', 'Easy to do often; a good warm-up for pressing.'],
      ['Inverted row', 'Bodyweight option; keep the body in one line.']
    ],
    dose: 'Covered by rowing volume: 8–16 sets of rows a week, 8–15 reps, with a deliberate pause at full retraction.',
    cues: ['Let the shoulder blades spread apart at the bottom, then pull them together; do not hold them pinned.', 'Do not shrug toward the ears as you row.', 'Keep the ribs down so the movement comes from the shoulder blades, not the lower back.'],
    note: 'A balance of pulling and pushing volume, roughly 1:1 or slightly more pulling, is a sensible default for shoulder comfort.'
  },
  {
    id: 'rotator-cuff', name: 'Rotator cuff (infraspinatus, teres minor)', latin: 'Musculi infraspinatus et teres minor', group: 'Back',
    summary: 'Four small muscles (supraspinatus, infraspinatus, teres minor, subscapularis) that hold the ball of the humerus in its shallow socket. The figure shows the two visible from behind.',
    origin: 'Infraspinous fossa of the scapula (infraspinatus) and its lateral border (teres minor).',
    insertion: 'Greater tubercle of the humerus. Subscapularis, on the front of the scapula, inserts on the lesser tubercle.',
    action: 'Infraspinatus and teres minor externally rotate the arm. The whole cuff compresses and centres the humeral head during every arm movement.',
    nerve: 'Suprascapular nerve (supraspinatus, infraspinatus), axillary nerve (teres minor), subscapular nerves (subscapularis).',
    traits: 'Small stabilisers with short lever arms. They need endurance and good timing rather than maximal strength. Their tendons merge with the joint capsule.',
    exercises: [
      ['Side-lying or cable external rotation', 'Elbow at the side with a rolled towel under it.'],
      ['Face pull with external rotation', 'Finish with the hands above the elbows.'],
      ['Scaption raise (thumbs up, 30° forward)', 'Light load for the supraspinatus.'],
      ['Bottoms-up kettlebell carry or press', 'Trains reflexive stability.']
    ],
    dose: '2–3 sets of 12–20 reps with light loads, 2–3 times a week. Stop 3–4 reps short of failure; fatigue here reduces shoulder stability for the lifts that follow.',
    cues: ['Use slow, strict reps. If the torso twists, the weight is too heavy.', 'Do cuff work after heavy pressing, or as a light warm-up, not to failure beforehand.', 'Keep the wrist straight so the forearm does not take over.'],
    note: 'Many shoulder scans in people without pain show cuff changes, so an imaging finding alone is not a diagnosis. Progressive exercise is the first-line treatment for most cuff-related shoulder pain.'
  },
  {
    id: 'teres-major', name: 'Teres major', latin: 'Musculus teres major', group: 'Back',
    summary: 'A thick, short muscle from the lower shoulder blade to the humerus. It assists the latissimus dorsi in every pulling action.',
    origin: 'Posterior surface of the inferior angle of the scapula.',
    insertion: 'Medial lip of the intertubercular groove of the humerus.',
    action: 'Extends, adducts and internally rotates the arm.',
    nerve: 'Lower subscapular nerve (C5–C6).',
    traits: 'It shares the actions of the latissimus dorsi but is not part of the rotator cuff. It forms the back wall of the armpit together with the lat.',
    exercises: [
      ['Pull-up or pulldown', 'Any grip trains it with the lat.'],
      ['Row with the elbow close to the body', 'Emphasises shoulder extension.'],
      ['Straight-arm pulldown', 'Direct shoulder extension.']
    ],
    dose: 'No separate work needed; it is trained by your lat and row volume.',
    cues: ['Use the full range: arm long at the top, elbow behind the body at the end.', 'Avoid shortening pulls into half reps as the weight gets heavy.'],
    note: ''
  },
  {
    id: 'erector-spinae', name: 'Erector spinae', latin: 'Musculus erector spinae', group: 'Back', deep: true,
    summary: 'Three columns of muscle (iliocostalis, longissimus, spinalis) running beside the spine from the pelvis to the skull. They hold the trunk upright and resist bending forward under load.',
    origin: 'A broad tendon from the sacrum, iliac crest and the lumbar and lower thoracic spinous processes.',
    insertion: 'Angles of the ribs and the transverse and spinous processes of higher vertebrae, up to the mastoid process.',
    action: 'Both sides: extend the spine and control forward bending. One side: side-bends the trunk.',
    nerve: 'Posterior (dorsal) rami of the spinal nerves.',
    traits: 'Postural muscle with a high share of fatigue-resistant fibres. In lifting, it mostly works isometrically, holding the spine still while the hips move.',
    exercises: [
      ['Romanian deadlift and deadlift', 'Heavy isometric work with a neutral spine.'],
      ['45° back extension', 'Dynamic extension; hold a plate to progress.'],
      ['Good morning', 'Light to moderate load, hinge at the hips.'],
      ['Bird dog', 'Low-load control for beginners or during a back flare-up.']
    ],
    dose: '6–12 sets a week including deadlift variations. 5–10 reps for hinges, 10–20 for back extensions.',
    cues: ['Brace before you lift: breathe in, tighten the trunk as if expecting a push.', 'Hinge from the hips; keep the bar close to the legs.', 'Add load gradually. The back adapts well, but more slowly than enthusiasm allows.'],
    note: 'Guidelines for ordinary low back pain recommend staying active and exercising rather than resting. Stronger back extensors are also linked with fewer vertebral fractures later in life.'
  },
  // ───────────── Arms
  {
    id: 'biceps', name: 'Biceps brachii', latin: 'Musculus biceps brachii', group: 'Arms',
    summary: 'The two-headed muscle on the front of the upper arm. It bends the elbow and turns the palm up.',
    origin: 'Short head: coracoid process of the scapula. Long head: supraglenoid tubercle of the scapula.',
    insertion: 'Radial tuberosity and, through the bicipital aponeurosis, the fascia of the forearm.',
    action: 'Flexes the elbow, supinates the forearm (strongest with the elbow bent), and weakly flexes the shoulder.',
    nerve: 'Musculocutaneous nerve (C5–C6).',
    traits: 'Crosses both the shoulder and the elbow, so arm position changes how hard it works: with the arm behind the body it is stretched, with the arm in front it is shortened.',
    exercises: [
      ['Chin-up (palms toward you)', 'Heavy compound loading for biceps and lats.'],
      ['Incline dumbbell curl', 'Arm behind the body trains the muscle at long length.'],
      ['Barbell or EZ-bar curl', 'Simple to load progressively.'],
      ['Preacher or cable curl', 'Keeps tension through the whole range.']
    ],
    dose: '6–14 direct sets a week on top of pulling work. 8–15 reps, lowering for 2–3 seconds.',
    cues: ['Keep the upper arm still; swinging turns the curl into a back exercise.', 'Straighten the elbow fully at the bottom of each rep.', 'Turn the palm up as you lift to use the supination function.'],
    note: ''
  },
  {
    id: 'brachialis', name: 'Brachialis', latin: 'Musculus brachialis', group: 'Arms',
    summary: 'A broad muscle lying under the biceps. It is the strongest pure elbow flexor and works in every curl regardless of grip.',
    origin: 'Lower half of the front of the humerus.',
    insertion: 'Coronoid process and tuberosity of the ulna.',
    action: 'Flexes the elbow in all forearm positions.',
    nerve: 'Musculocutaneous nerve (C5–C6), with a small branch from the radial nerve.',
    traits: 'It attaches to the ulna, which does not rotate, so palm position does not change its leverage. Turning the palm down or neutral reduces the biceps contribution and shifts work to it.',
    exercises: [
      ['Hammer curl', 'Neutral grip.'],
      ['Reverse curl', 'Palms down; lighter load.'],
      ['Slow lowering on any curl', 'It is very active when controlling elbow extension.']
    ],
    dose: 'Include 2–4 sets of neutral or pronated curls a week within your arm volume.',
    cues: ['Keep the wrist straight in reverse curls.', 'Use a load you can lower slowly.'],
    note: ''
  },
  {
    id: 'triceps', name: 'Triceps brachii', latin: 'Musculus triceps brachii', group: 'Arms',
    summary: 'The three-headed muscle on the back of the upper arm. It straightens the elbow and makes up about two-thirds of upper-arm muscle mass.',
    origin: 'Long head: infraglenoid tubercle of the scapula. Lateral head: back of the humerus above the radial groove. Medial head: back of the humerus below the groove.',
    insertion: 'Olecranon of the ulna.',
    action: 'Extends the elbow. The long head also extends and adducts the shoulder.',
    nerve: 'Radial nerve (C6–C8).',
    traits: 'Only the long head crosses the shoulder, so it is stretched when the arm is overhead. A 12-week study found greater triceps growth from overhead extensions than from pushdowns with matched training.',
    exercises: [
      ['Overhead cable or dumbbell extension', 'Trains the long head at long length.'],
      ['Cable pushdown', 'Easy on the elbows; good for higher reps.'],
      ['Close-grip bench press or push-up', 'Heavy compound loading.'],
      ['Dip', 'Upright torso to emphasise triceps.']
    ],
    dose: '6–14 direct sets a week on top of pressing. 8–15 reps; 10–20 for cable work.',
    cues: ['Keep the elbows pointing the same way throughout; do not let them flare.', 'Reach full lockout, then lower to a full stretch.', 'Warm up the elbows with light sets before heavy extensions.'],
    note: 'Arms do not get "toned" by high reps or "bulky" by heavy ones. Shape comes from muscle size and body fat; any load taken close to failure builds the muscle.'
  },
  {
    id: 'brachioradialis', name: 'Brachioradialis', latin: 'Musculus brachioradialis', group: 'Arms',
    summary: 'The muscle that forms the outer contour of the forearm near the elbow. It bends the elbow, most strongly with the thumb pointing up.',
    origin: 'Lateral supracondylar ridge of the humerus.',
    insertion: 'Styloid process of the radius.',
    action: 'Flexes the elbow, especially in the neutral (hammer) position; returns the forearm toward neutral from full pronation or supination.',
    nerve: 'Radial nerve (C5–C6).',
    traits: 'An elbow flexor supplied by the nerve of the extensors. Its long lever arm makes it effective in fast flexion and in carrying loads with a bent elbow.',
    exercises: [
      ['Hammer curl', 'Neutral grip.'],
      ['Reverse curl', 'Pronated grip.'],
      ['Neutral-grip row or pull-up', 'Loads it heavily as an assistant.']
    ],
    dose: 'Trained with brachialis work: 2–4 sets a week of hammer or reverse curls, 10–15 reps.',
    cues: ['Keep the elbow by the side.', 'Do not let the wrist bend back under load.'],
    note: ''
  },
  {
    id: 'forearm-flexors', name: 'Forearm flexors', latin: 'Musculi flexores antebrachii', group: 'Arms',
    summary: 'The muscle group on the palm side of the forearm. It bends the wrist and fingers and produces grip.',
    origin: 'Mostly the medial epicondyle of the humerus (common flexor origin), plus the radius, ulna and interosseous membrane.',
    insertion: 'Bases of the metacarpals, the carpal bones and the phalanges of the fingers.',
    action: 'Flex the wrist and fingers, pronate the forearm, and grip.',
    nerve: 'Median nerve for most; ulnar nerve for flexor carpi ulnaris and the ulnar half of flexor digitorum profundus.',
    traits: 'Includes flexor carpi radialis, palmaris longus, flexor carpi ulnaris, pronator teres and the finger flexors. Long tendons pass through the carpal tunnel to the fingers.',
    exercises: [
      ['Dead hang from a bar', 'Build toward 30–60 s.'],
      ["Farmer's carry", 'Heavy dumbbells or a trap bar, 20–40 m.'],
      ['Wrist curl', 'Forearm supported, full range.'],
      ['Thick-grip or towel holds', 'Raises the demand on finger flexors.']
    ],
    dose: '2–4 sets, 2–3 times a week. Holds of 20–60 s, carries of 20–40 m, wrist curls for 12–20 reps.',
    cues: ['Use straps only when grip limits your back training, not on every set.', 'Increase hang time or load gradually; tendons adapt more slowly than muscle.'],
    note: 'Grip strength is one of the simplest measures of overall strength, and low grip strength is consistently associated with poorer health outcomes in large population studies.'
  },
  {
    id: 'forearm-extensors', name: 'Forearm extensors', latin: 'Musculi extensores antebrachii', group: 'Arms',
    summary: 'The muscle group on the back of the forearm. It lifts the wrist and fingers and steadies the wrist whenever you grip.',
    origin: 'Lateral epicondyle (common extensor origin) and lateral supracondylar ridge of the humerus.',
    insertion: 'Bases of the metacarpals and the extensor expansions of the fingers.',
    action: 'Extend the wrist and fingers; hold the wrist slightly extended during gripping so the finger flexors can work.',
    nerve: 'Radial nerve and its posterior interosseous branch (C6–C8).',
    traits: 'Includes extensor carpi radialis longus and brevis, extensor digitorum and extensor carpi ulnaris. These muscles work in every grip, so they tire with high volumes of pulling, racquet sports and typing.',
    exercises: [
      ['Reverse wrist curl', 'Forearm supported, palm down.'],
      ['Reverse curl', 'Trains the extensors as wrist stabilisers.'],
      ['Wrist roller', 'Roll up and down under control.']
    ],
    dose: '2–3 sets of 12–20 reps, 2 times a week.',
    cues: ['Use light loads and a slow lowering phase.', 'Keep the forearm supported so the shoulder does not help.'],
    note: 'Pain at the outer elbow ("tennis elbow") involves the extensor tendon at its origin. It usually improves with gradually loaded wrist-extension exercise over several weeks.'
  },
  // ───────────── Core
  {
    id: 'rectus-abdominis', name: 'Rectus abdominis', latin: 'Musculus rectus abdominis', group: 'Core',
    summary: 'The paired strap muscle down the front of the abdomen. It curls the trunk and resists arching of the lower back.',
    origin: 'Pubic crest and pubic symphysis.',
    insertion: 'Xiphoid process and the cartilages of ribs 5–7.',
    action: 'Flexes the lumbar spine, tilts the pelvis backward, and compresses the abdomen.',
    nerve: 'Thoracoabdominal nerves (T7–T11) and the subcostal nerve (T12).',
    traits: 'Usually three tendinous intersections divide each side into segments (the "six-pack"). Their number and symmetry are genetic and do not change with training. The two sides meet at the linea alba.',
    exercises: [
      ['Cable or machine crunch', 'Loadable trunk flexion; curl the ribs toward the pelvis.'],
      ['Hanging knee or leg raise', 'Finish by tilting the pelvis up, not just lifting the legs.'],
      ['Ab-wheel rollout', 'Resists extension at long muscle length.'],
      ['Dead bug or plank', 'Entry-level anti-extension control.']
    ],
    dose: '6–12 sets a week. Treat it like any other muscle: 8–20 reps with added load over time. Planks beyond about 60 s give little extra.',
    cues: ['Move the spine: shorten the distance between ribs and pelvis.', 'Do not pull on the neck.', 'In leg raises, avoid swinging; a slow lowering phase is the hard part.'],
    note: 'Visible abs depend mainly on body-fat level; ab exercises do not remove fat from the abdomen. After pregnancy, the linea alba is often widened (diastasis recti). Graded core training is appropriate, ideally guided by a pelvic-health physiotherapist.'
  },
  {
    id: 'obliques', name: 'External oblique', latin: 'Musculus obliquus externus abdominis', group: 'Core',
    summary: 'The outer muscle of the side of the abdomen, with the internal oblique beneath it. Together they rotate and side-bend the trunk and transfer force between the hips and shoulders.',
    origin: 'Outer surfaces of ribs 5–12, interlocking with the serratus anterior.',
    insertion: 'Linea alba, pubic tubercle and the front half of the iliac crest.',
    action: 'Both sides: flex the trunk and compress the abdomen. One side: side-bends to the same side and rotates the trunk to the opposite side.',
    nerve: 'Thoracoabdominal nerves (T7–T11) and the subcostal nerve (T12).',
    traits: 'Fibres run down and forward, like hands sliding into front pockets. The internal oblique runs at right angles to it, so the two layers form a crossed brace around the waist.',
    exercises: [
      ['Pallof press', 'Resists rotation; hold 2–3 s with the arms straight.'],
      ['Side plank', 'Progress by raising the top leg or adding load.'],
      ['Cable woodchop or lift', 'Rotation driven from the hips and trunk together.'],
      ['Suitcase carry', 'One-sided load; stay upright.']
    ],
    dose: '4–8 sets a week. 8–15 reps per side, or 20–40 s holds.',
    cues: ['Keep the pelvis and ribs facing the same way in anti-rotation work.', 'Rotate through the upper back and hips, not by twisting only the lower back.', 'Breathe; do not hold your breath through long holds.'],
    note: 'These muscles are thin sheets. Normal core training strengthens them without visibly widening the waist.'
  },
  // ───────────── Hips & glutes
  {
    id: 'glute-max', name: 'Gluteus maximus', latin: 'Musculus gluteus maximus', group: 'Hips & glutes',
    summary: 'The largest muscle of the hip and one of the largest in the body. It drives hip extension in standing up, climbing, sprinting and jumping.',
    origin: 'Posterior ilium, sacrum, coccyx and the sacrotuberous ligament.',
    insertion: 'Iliotibial tract (about three-quarters of the fibres) and the gluteal tuberosity of the femur.',
    action: 'Extends and externally rotates the hip; upper fibres assist abduction. Most active when extending from a flexed hip against resistance.',
    nerve: 'Inferior gluteal nerve (L5–S2).',
    traits: 'Thick, coarse fibre bundles running obliquely down and out. Its size is linked to upright walking and running. It is only lightly active in level walking, so it needs loaded training to develop.',
    exercises: [
      ['Barbell hip thrust or glute bridge', 'High tension at full hip extension.'],
      ['Squat to full comfortable depth', 'Loads the glutes in the stretched position.'],
      ['Romanian deadlift', 'Hip hinge with a long stretch.'],
      ['Bulgarian split squat or high step-up', 'Single-leg loading; lean the torso slightly forward.'],
      ['45° back extension, rounded upper back', 'Drive through the hips.']
    ],
    dose: '10–20 sets a week across 2–3 sessions. 6–12 reps for squats and hinges, 8–15 for thrusts and single-leg work.',
    cues: ['Finish with the hips, not by arching the lower back; keep the ribs down at lockout.', 'Squat as deep as you can control; depth increases glute work.', 'Push through the whole foot with the knee tracking over the toes.'],
    note: 'Deep squats and hip thrusts produced similar glute growth in a 9-week trial, so use the lifts you can load and progress consistently.'
  },
  {
    id: 'glute-med', name: 'Gluteus medius', latin: 'Musculus gluteus medius', group: 'Hips & glutes',
    summary: 'A fan-shaped muscle on the outer hip. It keeps the pelvis level every time you stand on one leg, which happens with each step.',
    origin: 'Outer surface of the ilium between the anterior and posterior gluteal lines.',
    insertion: 'Lateral surface of the greater trochanter of the femur.',
    action: 'Abducts the hip; anterior fibres internally rotate it; stabilises the pelvis in single-leg stance.',
    nerve: 'Superior gluteal nerve (L4–S1).',
    traits: 'Weakness shows as the opposite side of the pelvis dropping during walking (Trendelenburg sign) or the knee falling inward during squats and landings.',
    exercises: [
      ['Side-lying hip abduction', 'Leg slightly behind the body, toes pointing forward.'],
      ['Cable or machine hip abduction', 'Easy to load progressively.'],
      ['Lateral band walk', 'Band around the ankles or feet rather than the knees.'],
      ['Single-leg Romanian deadlift or step-down', 'Trains it in its real job: holding the pelvis level.']
    ],
    dose: '4–10 sets a week. 10–20 reps, controlled, with a brief pause at the top.',
    cues: ['Keep the pelvis still; do not lean the trunk to lift the leg higher.', 'Do not let the leg drift forward, which shifts work to the tensor fasciae latae.', 'In single-leg work, keep both hip bones level.'],
    note: 'Women have a wider pelvis relative to femur length, and the knee tends to move inward more on landing. Hip-abductor strengthening is part of evidence-based programmes for patellofemoral pain and ACL injury prevention.'
  },
  {
    id: 'tfl', name: 'Tensor fasciae latae', latin: 'Musculus tensor fasciae latae', group: 'Hips & glutes',
    summary: 'A small muscle at the front of the outer hip. It tightens the iliotibial band and helps flex and abduct the hip.',
    origin: 'Anterior superior iliac spine and the front of the iliac crest.',
    insertion: 'Iliotibial tract, which attaches to the lateral condyle of the tibia.',
    action: 'Flexes, abducts and internally rotates the hip; tenses the iliotibial tract to steady the knee.',
    nerve: 'Superior gluteal nerve (L4–S1).',
    traits: 'A short belly with a very long tendon-like band. It tends to take over when the gluteus medius is weak.',
    exercises: [
      ['Hip abduction variations', 'It works in all of them; no isolation is needed.'],
      ['Standing banded hip flexion', 'Trains it with the other hip flexors.']
    ],
    dose: 'No direct work needed. Choose abduction exercises that favour the glutes (leg slightly behind the body).',
    cues: ['If you feel abduction work at the front of the hip, move the leg slightly back and turn the toes forward.'],
    note: 'The iliotibial band is dense connective tissue. Foam rolling can change how the area feels for a short time, but it does not lengthen the band.'
  },
  {
    id: 'iliopsoas', name: 'Iliopsoas', latin: 'Musculus iliopsoas', group: 'Hips & glutes',
    summary: 'The deep hip flexor, formed by the psoas major and iliacus. It lifts the thigh and links the lumbar spine to the leg. Only a small part is visible at the groin.',
    origin: 'Psoas major: bodies and transverse processes of T12–L5. Iliacus: iliac fossa.',
    insertion: 'Lesser trochanter of the femur.',
    action: 'Strongest flexor of the hip; with the legs fixed it flexes the trunk, as in sitting up.',
    nerve: 'Anterior rami of L1–L3 (psoas) and the femoral nerve (iliacus).',
    traits: 'The only muscle joining the spine directly to the leg. Sprinters have notably large psoas muscles, reflecting its role in swinging the thigh forward quickly.',
    exercises: [
      ['Hanging or captain’s-chair knee raise', 'Lift the knees above hip height.'],
      ['Standing cable or band hip flexion', 'Loadable through full range.'],
      ['Psoas march', 'Supine with a band around the feet, alternate knees.'],
      ['Half-kneeling hip-flexor stretch', 'Squeeze the glute of the back leg.']
    ],
    dose: '2–4 sets of 8–15 reps, 1–2 times a week.',
    cues: ['Work above 90° of hip flexion, where the iliopsoas does most of the lifting.', 'Keep the lower back from arching as the leg lowers.'],
    note: 'A hip flexor that feels tight is often weak. Strengthening through full range tends to help more than stretching alone.'
  },
  // ───────────── Thighs
  {
    id: 'adductors', name: 'Adductor group', latin: 'Musculi adductores', group: 'Thighs',
    summary: 'Five muscles of the inner thigh: pectineus, adductor longus, brevis and magnus, and gracilis. They pull the thigh inward and stabilise the pelvis.',
    origin: 'Body and inferior ramus of the pubis, ischial ramus and ischial tuberosity.',
    insertion: 'Linea aspera and adductor tubercle of the femur; gracilis to the upper medial tibia.',
    action: 'Adduct the hip. The front fibres help flex it; adductor magnus is a strong hip extensor.',
    nerve: 'Obturator nerve (L2–L4); the hamstring part of adductor magnus by the tibial division of the sciatic nerve; pectineus mainly by the femoral nerve.',
    traits: 'Together they form a large muscle mass, comparable to the hamstrings. Adductor magnus works hard at the bottom of a deep squat.',
    exercises: [
      ['Copenhagen plank', 'Side plank with the top leg supported on a bench.'],
      ['Adductor machine', 'Simple progressive loading through full range.'],
      ['Deep or wide-stance squat', 'Strong stimulus for adductor magnus.'],
      ['Cossack squat or lateral lunge', 'Strength at long muscle length.']
    ],
    dose: '4–10 sets a week. 8–15 reps, or Copenhagen holds of 10–30 s per side.',
    cues: ['Build range gradually; groin strains happen with sudden stretch under load.', 'Start Copenhagen planks with the knee on the bench before progressing to the ankle.'],
    note: 'In a trial of male football players, an adductor strengthening programme based on the Copenhagen exercise cut the prevalence of groin problems by about 40%.'
  },
  {
    id: 'sartorius', name: 'Sartorius', latin: 'Musculus sartorius', group: 'Thighs',
    summary: 'A thin strap crossing the thigh diagonally from the outer hip to the inner knee. It is the longest muscle in the body.',
    origin: 'Anterior superior iliac spine.',
    insertion: 'Upper medial surface of the tibia (pes anserinus).',
    action: 'Flexes, abducts and externally rotates the hip and flexes the knee, as when sitting cross-legged.',
    nerve: 'Femoral nerve (L2–L3).',
    traits: 'Very long parallel fibres give it large range but little force. It joins gracilis and semitendinosus at the pes anserinus on the inner knee.',
    exercises: [
      ['Step-up and lunge', 'It assists in all of them.'],
      ['Hanging knee raise', 'Trains it with the hip flexors.']
    ],
    dose: 'No direct work needed.',
    cues: ['Pain at the inner knee just below the joint line can come from the pes anserinus; reduce load and seek assessment if it persists.'],
    note: ''
  },
  {
    id: 'rectus-femoris', name: 'Rectus femoris', latin: 'Musculus rectus femoris', group: 'Thighs',
    summary: 'The central quadriceps muscle and the only one that crosses the hip. It straightens the knee and helps lift the thigh.',
    origin: 'Anterior inferior iliac spine and the rim above the acetabulum.',
    insertion: 'Patella through the quadriceps tendon, then the tibial tuberosity through the patellar ligament.',
    action: 'Extends the knee and flexes the hip.',
    nerve: 'Femoral nerve (L2–L4).',
    traits: 'Because it crosses two joints, it shortens at the hip while lengthening at the knee during squats, so squats train it less than the vasti. Studies of squat training show little rectus femoris growth, while leg extensions grow it well.',
    exercises: [
      ['Leg extension', 'Leaning back lengthens the muscle at the hip.'],
      ['Reverse Nordic', 'Kneeling, lean back with a straight line from knee to shoulder.'],
      ['Sissy squat', 'Advanced; progress the range slowly.']
    ],
    dose: '4–8 sets of leg extensions a week in addition to squatting. 10–20 reps.',
    cues: ['Pause briefly with the knee straight.', 'Lower under control for 2–3 seconds.', 'Sudden kicking and sprinting strain this muscle; warm up before fast work.'],
    note: ''
  },
  {
    id: 'vastus-lateralis', name: 'Vastus lateralis', latin: 'Musculus vastus lateralis', group: 'Thighs',
    summary: 'The largest quadriceps muscle, forming the outer thigh. With the other vasti it straightens the knee against load.',
    origin: 'Greater trochanter and the lateral lip of the linea aspera of the femur.',
    insertion: 'Patella through the quadriceps tendon.',
    action: 'Extends the knee.',
    nerve: 'Femoral nerve (L2–L4).',
    traits: 'A pennate muscle with high force capacity. Vastus intermedius lies beneath rectus femoris and works with it. The iliotibial tract runs over its outer surface.',
    exercises: [
      ['Squat (back, front or goblet)', 'Full depth for the most quadriceps work.'],
      ['Leg press or hack squat', 'Stable, so the legs can be pushed close to failure safely.'],
      ['Bulgarian split squat', 'Single-leg loading; upright torso for more quadriceps.'],
      ['Leg extension', 'Isolates the quadriceps.']
    ],
    dose: '10–20 sets a week for the quadriceps across 2 sessions. 5–12 reps for squats, 10–20 for machines.',
    cues: ['Let the knees travel forward over the toes; this is normal and increases quadriceps work.', 'Raise the heels on a small wedge if ankle mobility limits depth.', 'Keep the knees in line with the feet.'],
    note: 'Strong quadriceps protect the knee joint. In people with knee osteoarthritis, quadriceps strengthening is a core recommended treatment.'
  },
  {
    id: 'vastus-medialis', name: 'Vastus medialis', latin: 'Musculus vastus medialis', group: 'Thighs',
    summary: 'The teardrop-shaped quadriceps muscle above the inner knee. It straightens the knee and helps keep the kneecap centred.',
    origin: 'Intertrochanteric line and the medial lip of the linea aspera of the femur.',
    insertion: 'Medial border of the patella and the quadriceps tendon.',
    action: 'Extends the knee; its lowest, oblique fibres pull the patella medially.',
    nerve: 'Femoral nerve (L2–L4).',
    traits: 'The lower oblique fibres are often called the VMO. Research has not shown that any exercise isolates them: the vasti are activated together.',
    exercises: [
      ['Squat and split squat, full depth', 'Deep knee flexion loads all the vasti.'],
      ['Leg extension, full lockout', 'Trains the final degrees of extension.'],
      ['Step-down from a low box', 'Controlled single-leg lowering.']
    ],
    dose: 'Covered by quadriceps volume (10–20 sets a week).',
    cues: ['Reach full knee extension in each rep.', 'Control the lowering phase in step-downs with the knee over the second toe.'],
    note: 'Patellofemoral pain (pain around the kneecap) is about twice as common in women. Combined hip and knee strengthening is the best-supported treatment.'
  },
  {
    id: 'biceps-femoris', name: 'Biceps femoris', latin: 'Musculus biceps femoris', group: 'Thighs',
    summary: 'The outer hamstring. It bends the knee and, through its long head, extends the hip.',
    origin: 'Long head: ischial tuberosity. Short head: linea aspera of the femur.',
    insertion: 'Head of the fibula.',
    action: 'Flexes the knee and externally rotates the flexed knee; the long head extends the hip.',
    nerve: 'Sciatic nerve: tibial division (long head) and common fibular division (short head).',
    traits: 'The long head is the most frequently strained muscle in sprinting, typically late in the swing phase when it is lengthening fast. The short head crosses only the knee, so only knee-flexion exercises train it.',
    exercises: [
      ['Romanian deadlift', 'Hip extension at long muscle length.'],
      ['Seated leg curl', 'Hips flexed, so the hamstrings work in a stretched position.'],
      ['Nordic hamstring curl', 'Lower slowly; use assistance at first.'],
      ['45° back extension', 'Hamstrings and glutes together.']
    ],
    dose: '8–16 sets a week for the hamstrings, split between a hip hinge and a knee curl. 6–12 reps for hinges, 8–15 for curls.',
    cues: ['In hinges, push the hips back with a soft knee and feel the stretch high in the thigh.', 'In curls, keep the hips down and control the return.', 'Start Nordics with low volume (2 sets of 3–5); they cause marked soreness.'],
    note: 'Programmes that include the Nordic hamstring exercise roughly halve hamstring injury rates across sports. In one study, seated leg curls produced more hamstring growth than lying curls.'
  },
  {
    id: 'hamstrings-medial', name: 'Semitendinosus & semimembranosus', latin: 'Musculi semitendinosus et semimembranosus', group: 'Thighs',
    summary: 'The two inner hamstrings. They bend the knee, extend the hip and help protect the knee ligaments.',
    origin: 'Ischial tuberosity.',
    insertion: 'Semitendinosus: upper medial tibia (pes anserinus). Semimembranosus: back of the medial tibial condyle.',
    action: 'Flex the knee and internally rotate the flexed knee; extend the hip.',
    nerve: 'Tibial division of the sciatic nerve (L5–S2).',
    traits: 'Semitendinosus has a long cord-like tendon; semimembranosus is broad and lies deeper. Both cross the hip and the knee.',
    exercises: [
      ['Romanian or stiff-leg deadlift', 'Loaded stretch for all hamstrings.'],
      ['Seated or lying leg curl', 'Knee flexion; semitendinosus responds strongly to curls.'],
      ['Nordic hamstring curl', 'High eccentric load.'],
      ['Single-leg hip thrust or bridge, feet far out', 'Simple home option.']
    ],
    dose: 'Shared with biceps femoris: 8–16 sets a week across hinge and curl movements.',
    cues: ['Train both functions: hip extension and knee flexion.', 'Keep a neutral spine in hinges; the stretch should be in the thigh, not the lower back.'],
    note: 'The hamstrings resist forward sliding of the tibia, which is the motion that loads the ACL. ACL injuries are several times more common in female athletes in cutting and jumping sports, and neuromuscular training that includes hamstring strengthening reduces the risk.'
  },
  // ───────────── Lower legs
  {
    id: 'gastrocnemius', name: 'Gastrocnemius', latin: 'Musculus gastrocnemius', group: 'Lower legs',
    summary: 'The two-headed muscle forming the bulge of the calf. It points the foot and provides push-off in running and jumping.',
    origin: 'Back of the medial and lateral condyles of the femur.',
    insertion: 'Calcaneus through the Achilles (calcaneal) tendon.',
    action: 'Plantarflexes the ankle and assists knee flexion.',
    nerve: 'Tibial nerve (S1–S2).',
    traits: 'Crosses the knee and ankle, so it works hardest with the knee straight. It has a larger share of fast fibres than the soleus and contributes most to explosive push-off.',
    exercises: [
      ['Standing calf raise (straight knee)', 'Full stretch at the bottom with a 1–2 s pause.'],
      ['Single-leg calf raise on a step', 'Bodyweight to start, then hold a dumbbell.'],
      ['Leg-press calf raise', 'Stable and easy to load.'],
      ['Skipping and low hops', 'Trains the elastic function of the muscle and tendon.']
    ],
    dose: '6–12 sets a week. 8–15 reps with a pause in the stretch; calves tolerate frequent training (2–4 times a week).',
    cues: ['Use the full range: heel well below the step, then as high as possible.', 'Do not bounce out of the bottom; the pause removes tendon recoil and makes the muscle work.', 'Rise over the big toe, not the outer edge of the foot.'],
    note: 'In a 12-week study, standing (straight-knee) calf raises produced more gastrocnemius growth than seated raises. Regular wearing of high heels is associated with shorter calf muscle fibres and a stiffer Achilles tendon.'
  },
  {
    id: 'soleus', name: 'Soleus', latin: 'Musculus soleus', group: 'Lower legs',
    summary: 'A broad, flat muscle under the gastrocnemius. It works continuously in standing and produces most of the force in walking and distance running.',
    origin: 'Back of the head and upper shaft of the fibula and the soleal line of the tibia.',
    insertion: 'Calcaneus through the Achilles tendon.',
    action: 'Plantarflexes the ankle regardless of knee position; prevents the body from falling forward in standing.',
    nerve: 'Tibial nerve (S1–S2).',
    traits: 'Predominantly slow-twitch fibres (roughly 70–80%), so it is highly fatigue-resistant. Its contractions also squeeze blood back up the leg veins.',
    exercises: [
      ['Seated calf raise', 'Bent knee slackens the gastrocnemius so the soleus does the work.'],
      ['Bent-knee single-leg calf raise', 'No machine needed.'],
      ['Isometric calf hold', 'Hold mid-range under load for 30–45 s.'],
      ['Walking, running, uphill work', 'High-volume natural loading.']
    ],
    dose: '4–8 sets a week. 10–20 reps, or 30–45 s isometric holds.',
    cues: ['Keep the knee bent throughout the rep.', 'Use heavy loads; this muscle handles several times bodyweight in running.'],
    note: 'Calf strength, especially of the soleus, is a key part of preventing and rehabilitating Achilles tendon problems in runners.'
  },
  {
    id: 'tibialis-anterior', name: 'Tibialis anterior', latin: 'Musculus tibialis anterior', group: 'Lower legs',
    summary: 'The muscle beside the shin bone. It lifts the foot so the toes clear the ground and controls the foot as it lowers after heel strike.',
    origin: 'Lateral condyle and upper two-thirds of the lateral surface of the tibia; interosseous membrane.',
    insertion: 'Medial cuneiform and the base of the first metatarsal.',
    action: 'Dorsiflexes the ankle and inverts the foot.',
    nerve: 'Deep fibular (peroneal) nerve (L4–L5).',
    traits: 'Works eccentrically thousands of times a day in walking. It is commonly sore in new runners and after long downhill walks.',
    exercises: [
      ['Wall tibialis raise', 'Back against a wall, heels 30 cm out, lift the toes.'],
      ['Heel walk', '20–30 m on the heels.'],
      ['Banded or weighted dorsiflexion', 'Seated, pull the foot up against resistance.']
    ],
    dose: '2–3 sets of 15–25 reps, 2 times a week.',
    cues: ['Lift the whole forefoot, not only the toes.', 'Lower slowly.'],
    note: 'Shin pain in runners is usually a load-management problem. Increasing running volume gradually and strengthening the lower leg are the main measures.'
  },
  {
    id: 'extensor-digitorum-longus', name: 'Extensor digitorum longus', latin: 'Musculus extensor digitorum longus', group: 'Lower legs',
    summary: 'A slender muscle between the tibialis anterior and the fibular muscles. It lifts the four smaller toes and helps lift the foot.',
    origin: 'Lateral condyle of the tibia, upper three-quarters of the front of the fibula, and the interosseous membrane.',
    insertion: 'Middle and distal phalanges of toes 2–5 through four tendons.',
    action: 'Extends the four lateral toes and dorsiflexes the ankle.',
    nerve: 'Deep fibular (peroneal) nerve (L5–S1).',
    traits: 'Its four tendons fan out across the top of the foot and are easy to see when the toes are lifted. Extensor hallucis longus, which lifts the big toe, lies between it and the tibialis anterior.',
    exercises: [
      ['Toe raise', 'Standing or seated, lift all the toes and the forefoot while the heels stay down.'],
      ['Banded dorsiflexion with the toes pulled up', 'Works it together with the tibialis anterior.'],
      ['Heel walk', '20–30 m on the heels with the toes lifted.']
    ],
    dose: 'Trained with the tibialis anterior: 2–3 sets of 15–25 reps, 2 times a week.',
    cues: ['Lift the toes first, then the forefoot.', 'Lower slowly.'],
    note: ''
  },
  {
    id: 'peroneals', name: 'Fibularis (peroneal) muscles', latin: 'Musculi fibulares longus et brevis', group: 'Lower legs',
    summary: 'Two muscles on the outer side of the lower leg. They turn the sole outward and protect the ankle from rolling.',
    origin: 'Head and lateral surface of the fibula.',
    insertion: 'Longus: crosses under the foot to the medial cuneiform and first metatarsal. Brevis: base of the fifth metatarsal.',
    action: 'Evert the foot, assist plantarflexion, and support the arches.',
    nerve: 'Superficial fibular nerve (L5–S1).',
    traits: 'Their tendons pass behind the outer ankle bone. Their reaction speed is the main active defence against an inversion ankle sprain.',
    exercises: [
      ['Banded ankle eversion', 'Seated, turn the sole outward against a band.'],
      ['Single-leg balance', 'Progress to eyes closed or an unstable surface.'],
      ['Calf raise with pressure through the big toe', 'Keeps the fibularis longus engaged.'],
      ['Lateral hops', 'Low, controlled side-to-side hops.']
    ],
    dose: '2–3 sets of 12–20 reps, or 30–60 s balance holds, 2–3 times a week.',
    cues: ['Move at the ankle only; keep the knee still.', 'After an ankle sprain, balance training reduces the chance of another.'],
    note: ''
  }
];
