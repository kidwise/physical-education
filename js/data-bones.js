/* Bone reference. Anatomy follows Gray's Anatomy (42nd ed.); loading notes follow the
   bone-health literature listed at the bottom of bones.html. */
window.BONES = [
  // ───────────── Skull
  {
    id: 'skull', name: 'Skull (cranium and face)', latin: 'Cranium', group: 'Skull',
    type: 'Flat and irregular bones', count: '21 bones joined by sutures: 8 cranial, 13 facial (the mandible is the 22nd)',
    joints: 'Sutures (immovable fibrous joints) between the skull bones; atlanto-occipital joint with the first cervical vertebra.',
    landmarks: 'Frontal, parietal, temporal and occipital bones; orbits; zygomatic arch; maxilla; mastoid process; foramen magnum.',
    summary: 'A rigid case that protects the brain and houses the eyes, ears, nose and mouth.',
    func: 'The cranial vault is built as two layers of compact bone with a spongy layer between, which spreads impact forces. The facial bones form the airway and the upper jaw and give attachment to the muscles of chewing and expression. The sutures stay slightly flexible in childhood so the skull can grow and fuse gradually through adult life.',
    load: 'The skull is not a bone you train. Protect it: wear a helmet for cycling, skiing and contact sports, and treat any suspected concussion with a graded return to activity. Strong neck muscles help control head movement on impact.',
    note: 'Flat bones of the skull contain red marrow and make blood cells throughout life.'
  },
  {
    id: 'mandible', name: 'Mandible', latin: 'Mandibula', group: 'Skull',
    type: 'Irregular bone', count: '1',
    joints: 'Temporomandibular joints (TMJ) with the temporal bones, one on each side.',
    landmarks: 'Body, angle, ramus, condylar process, coronoid process, mental protuberance (chin).',
    summary: 'The lower jaw: the largest and strongest bone of the face and the only skull bone that moves freely.',
    func: 'Holds the lower teeth and moves against the upper jaw for chewing and speech. The masseter and temporalis muscles attach to it and can generate very high bite forces at the molars.',
    load: 'Chewing loads the jaw every day and maintains the bone that supports the teeth. Tooth loss leads to local bone loss, so dental health is bone health here.',
    note: 'Temporomandibular disorders (jaw pain, clicking, limited opening) are diagnosed about twice as often in women. Most cases settle with conservative care such as jaw exercises and reducing clenching.'
  },
  // ───────────── Spine
  {
    id: 'cervical', name: 'Cervical vertebrae', latin: 'Vertebrae cervicales (C1–C7)', group: 'Spine',
    type: 'Irregular bones', count: '7',
    joints: 'Atlanto-occipital joint (nodding), atlanto-axial joint (rotation), intervertebral discs and paired facet joints below C2.',
    landmarks: 'Atlas (C1), axis (C2) with its dens, transverse foramina for the vertebral arteries, vertebra prominens (C7).',
    summary: 'The seven small vertebrae of the neck. They carry the head and give it the widest range of movement in the spine.',
    func: 'The atlas and axis are specialised: the joint between them provides about half of all neck rotation. The cervical spine forms a gentle forward curve (lordosis) and protects the spinal cord and the vertebral arteries, which run through holes in the transverse processes.',
    load: 'Neck bones adapt to the muscles that pull on them. Strengthen the neck with isometric holds and chin tucks, train the upper back with rows, and change working posture often rather than holding one "correct" position.',
    note: 'C7 is the bump you can feel at the base of the neck. It is a useful landmark for counting vertebrae.'
  },
  {
    id: 'thoracic', name: 'Thoracic vertebrae', latin: 'Vertebrae thoracicae (T1–T12)', group: 'Spine',
    type: 'Irregular bones', count: '12',
    joints: 'Intervertebral discs and facet joints; costovertebral and costotransverse joints with the ribs.',
    landmarks: 'Heart-shaped bodies, long downward-sloping spinous processes, costal facets for the ribs.',
    summary: 'The twelve vertebrae of the upper and middle back. Each carries a pair of ribs.',
    func: 'They form the back of the ribcage and a backward curve (kyphosis). The rib attachments limit bending forward and back, but the facet joints allow rotation, so most trunk twisting happens here rather than in the lower back.',
    load: 'Keep it mobile and strong in extension: rows, back extensions, overhead reaching and thoracic rotation drills. Strengthening the back extensors reduces the forward curve that tends to increase with age.',
    note: 'The thoracic spine is the most common site of osteoporotic compression fractures, which cause height loss and a rounded upper back. In a 10-year follow-up study, women who had done back-extensor strengthening had fewer vertebral fractures. People with diagnosed osteoporosis should avoid heavy loaded forward bending and get an individual programme.'
  },
  {
    id: 'lumbar', name: 'Lumbar vertebrae', latin: 'Vertebrae lumbales (L1–L5)', group: 'Spine',
    type: 'Irregular bones', count: '5',
    joints: 'Intervertebral discs (the thickest in the spine) and facet joints; lumbosacral joint with the sacrum.',
    landmarks: 'Large kidney-shaped bodies, short thick spinous processes, long transverse processes.',
    summary: 'The five largest vertebrae, in the lower back. They carry the weight of the whole upper body.',
    func: 'The bodies are mostly spongy (trabecular) bone, which is light and absorbs load but responds quickly to hormonal change. The facet joints favour bending forward and back and allow very little rotation. The lumbar curve (lordosis) balances the trunk over the pelvis.',
    load: 'The lumbar spine responds to compressive load along its length. Squats, deadlifts, overhead presses and loaded carries, progressed gradually with good technique, increase lumbar bone density. Walking alone is not enough to do so.',
    note: 'Trabecular bone in the spine is lost fastest in the first years after menopause. In the LIFTMOR trial, postmenopausal women with low bone mass who did supervised heavy lifting and impact training twice a week for 8 months gained lumbar spine bone density, while the control group lost it.'
  },
  {
    id: 'sacrum', name: 'Sacrum and coccyx', latin: 'Os sacrum et os coccygis', group: 'Spine',
    type: 'Irregular bones (fused vertebrae)', count: '5 fused sacral + 3–5 coccygeal vertebrae',
    joints: 'Sacroiliac joints with the hip bones; lumbosacral joint with L5; sacrococcygeal joint.',
    landmarks: 'Sacral promontory, four pairs of sacral foramina, median sacral crest, auricular surface.',
    summary: 'A triangular bone wedged between the two hip bones, with the small tailbone below it.',
    func: 'The sacrum transfers the weight of the trunk to the pelvis and legs through the sacroiliac joints, which are held by some of the strongest ligaments in the body and move only a few degrees. The coccyx anchors pelvic-floor muscles and ligaments.',
    load: 'It is loaded by everything done standing: walking, running, squatting and carrying. No specific exercise is needed beyond general lower-body training.',
    note: 'The female sacrum is shorter, wider and less curved, which enlarges the pelvic outlet for childbirth. Sacral stress fractures occur in distance runners, particularly with low energy availability or missed periods; persistent deep buttock or low-back pain in a runner should be assessed.'
  },
  // ───────────── Thorax
  {
    id: 'sternum', name: 'Sternum', latin: 'Sternum', group: 'Thorax',
    type: 'Flat bone', count: '1 (three parts)',
    joints: 'Sternoclavicular joints with the clavicles; sternocostal joints with the cartilages of ribs 1–7.',
    landmarks: 'Manubrium, jugular notch, sternal angle (level of the second rib), body, xiphoid process.',
    summary: 'The breastbone: a flat plate at the front of the chest that closes the ribcage.',
    func: 'Protects the heart and great vessels and anchors the ribs through flexible costal cartilage. The pectoralis major attaches along its length. It contains red marrow throughout life.',
    load: 'Not trained directly. Pressing exercises load it through the pectoral muscles and the clavicles.',
    note: 'The sternal angle is the ridge you can feel about 5 cm below the notch at the base of the throat. It marks the second rib and is the starting point for counting ribs.'
  },
  {
    id: 'ribs', name: 'Ribs', latin: 'Costae', group: 'Thorax',
    type: 'Flat bones', count: '12 pairs',
    joints: 'Costovertebral joints with the thoracic vertebrae; costal cartilages to the sternum (ribs 1–7) or to the cartilage above (8–10); ribs 11–12 end free.',
    landmarks: 'Head, neck, tubercle, angle, shaft, costal groove; costal cartilage (shown in blue-grey).',
    summary: 'Twelve pairs of curved bones forming a flexible cage around the heart and lungs.',
    func: 'Ribs 1–7 are "true" ribs with their own cartilage to the sternum, 8–10 are "false" ribs, and 11–12 are "floating". In breathing, the upper ribs lift the sternum forward like a pump handle and the lower ribs swing outward like bucket handles, increasing chest volume.',
    load: 'Ribs are loaded by breathing and by the trunk and shoulder muscles attached to them. General strength training and aerobic exercise are sufficient.',
    note: 'Rib stress fractures occur in rowers and other athletes with very high volumes of repetitive pulling. A rib fracture after a minor fall or a cough can be a sign of low bone density.'
  },
  // ───────────── Shoulder girdle
  {
    id: 'clavicle', name: 'Clavicle', latin: 'Clavicula', group: 'Shoulder girdle',
    type: 'Long bone (S-shaped)', count: '2',
    joints: 'Sternoclavicular joint with the sternum; acromioclavicular joint with the scapula.',
    landmarks: 'Sternal end, shaft, acromial end, conoid tubercle.',
    summary: 'The collarbone: a strut that holds the shoulder out from the chest so the arm can swing freely.',
    func: 'It is the only bony connection between the arm and the trunk. It transmits force from the arm to the sternum and protects the nerves and vessels passing to the arm beneath it.',
    load: 'Loaded by pressing, carrying and hanging. Overhead presses, push-ups and loaded carries all send force through it.',
    note: 'The clavicle is the first bone to start ossifying in the embryo and the last to finish: its inner growth plate closes in the mid-twenties. It is one of the most commonly fractured bones, usually in its middle third after a fall onto the shoulder.'
  },
  {
    id: 'scapula', name: 'Scapula', latin: 'Scapula', group: 'Shoulder girdle',
    type: 'Flat bone', count: '2',
    joints: 'Glenohumeral joint with the humerus; acromioclavicular joint with the clavicle; it glides on the ribcage without a true joint.',
    landmarks: 'Spine, acromion, coracoid process, glenoid cavity, medial and lateral borders, inferior angle.',
    summary: 'The shoulder blade: a thin triangular bone that carries the shoulder socket and glides over the back of the ribs.',
    func: 'Seventeen muscles attach to it. They position the socket so the arm can reach in any direction. When the arm is raised, about two-thirds of the movement comes from the shoulder joint and one-third from rotation of the scapula.',
    load: 'A scapula is as good as the muscles that control it. Train rows, pull-ups, overhead presses, push-up plus and Y-raises so the trapezius, rhomboids and serratus anterior can move and steady it.',
    note: 'A shoulder blade that lifts away from the ribcage ("winging") usually indicates weakness of the serratus anterior.'
  },
  // ───────────── Arm & hand
  {
    id: 'humerus', name: 'Humerus', latin: 'Humerus', group: 'Arm & hand',
    type: 'Long bone', count: '2',
    joints: 'Glenohumeral (shoulder) joint with the scapula; elbow joint with the ulna and radius.',
    landmarks: 'Head, greater and lesser tubercles, surgical neck, deltoid tuberosity, radial groove, medial and lateral epicondyles, trochlea, capitulum.',
    summary: 'The single bone of the upper arm, from shoulder to elbow.',
    func: 'Its rounded head sits in a shallow socket, which makes the shoulder the most mobile joint in the body and dependent on muscles for stability. The shaft gives attachment to the deltoid, pectoralis major, latissimus dorsi, biceps, brachialis and triceps.',
    load: 'Bone adapts where it is loaded. Pressing, pulling, hanging and throwing strengthen the humerus. Studies of tennis players show clearly greater bone mass and strength in the racquet arm, with the largest effect in those who started before puberty.',
    note: 'The surgical neck, just below the head, is a common fracture site in older adults after a fall onto the arm or shoulder.'
  },
  {
    id: 'radius', name: 'Radius', latin: 'Radius', group: 'Arm & hand',
    type: 'Long bone', count: '2',
    joints: 'Elbow (with the capitulum of the humerus); proximal and distal radioulnar joints; wrist joint with the scaphoid and lunate.',
    landmarks: 'Head, neck, radial tuberosity, styloid process, ulnar notch.',
    summary: 'The forearm bone on the thumb side. It rotates around the ulna to turn the palm up and down.',
    func: 'Its disc-shaped head spins at the elbow, and its broad lower end carries most of the load passing from the hand to the forearm (about 80%). The biceps attaches to the radial tuberosity.',
    load: 'Put weight through the hands: push-ups, planks, crawling, handstand work, and heavy gripping and carrying. Progress gradually so the wrist tissues adapt.',
    note: 'A fracture of the lower radius from a fall onto an outstretched hand is often the first fracture related to low bone density in women after menopause. It is a reason to ask for a bone-density assessment.'
  },
  {
    id: 'ulna', name: 'Ulna', latin: 'Ulna', group: 'Arm & hand',
    type: 'Long bone', count: '2',
    joints: 'Elbow (hinge with the trochlea of the humerus); proximal and distal radioulnar joints.',
    landmarks: 'Olecranon (point of the elbow), trochlear notch, coronoid process, head, styloid process.',
    summary: 'The forearm bone on the little-finger side. It forms the hinge of the elbow.',
    func: 'The wrench-shaped upper end grips the humerus and gives the elbow its stability. The triceps attaches to the olecranon and the brachialis to the coronoid process. The ulna stays still while the radius rotates around it.',
    load: 'Loaded by pushing, pulling and weight-bearing on the hands, together with the radius.',
    note: 'The "funny bone" is the ulnar nerve, which passes behind the medial epicondyle of the humerus next to the olecranon.'
  },
  {
    id: 'carpals', name: 'Carpal bones', latin: 'Ossa carpi', group: 'Arm & hand',
    type: 'Short bones', count: '8 per hand',
    joints: 'Wrist (radiocarpal) joint, midcarpal joint, carpometacarpal joints.',
    landmarks: 'Proximal row: scaphoid, lunate, triquetrum, pisiform. Distal row: trapezium, trapezoid, capitate, hamate.',
    summary: 'Eight small bones in two rows that form the wrist.',
    func: 'They glide on each other to give the wrist its range while passing force between the hand and forearm. Together they form an arch; the carpal tunnel beneath it carries the finger flexor tendons and the median nerve.',
    load: 'Weight-bearing on the hands and grip training load them. Warm up the wrists before push-ups, front squats or handstands.',
    note: 'The scaphoid is the most commonly fractured carpal bone, typically from a fall onto the hand. Its blood supply enters from the far end, so fractures can heal poorly. Persistent pain at the base of the thumb after a fall needs imaging. Carpal tunnel syndrome is about three times more common in women.'
  },
  {
    id: 'metacarpals', name: 'Metacarpals', latin: 'Ossa metacarpi', group: 'Arm & hand',
    type: 'Long bones (miniature)', count: '5 per hand',
    joints: 'Carpometacarpal joints at the base; metacarpophalangeal joints (knuckles) at the head.',
    landmarks: 'Base, shaft, head.',
    summary: 'The five bones of the palm, one leading to each digit.',
    func: 'They form the framework of the palm and its arches. The saddle-shaped joint at the base of the thumb metacarpal lets the thumb swing across the palm (opposition), which is the basis of human grip.',
    load: 'Grip work, hanging and carrying load them.',
    note: 'Osteoarthritis at the base of the thumb is common in women after 50. Keeping grip and pinch strength helps function.'
  },
  {
    id: 'phalanges-hand', name: 'Phalanges of the hand', latin: 'Phalanges manus', group: 'Arm & hand',
    type: 'Long bones (miniature)', count: '14 per hand',
    joints: 'Metacarpophalangeal joints and hinge-type interphalangeal joints.',
    landmarks: 'Proximal, middle and distal phalanx in each finger; proximal and distal only in the thumb.',
    summary: 'The finger bones: three in each finger and two in the thumb.',
    func: 'Long flexor and extensor tendons from the forearm run along them, so the fingers contain no muscle bellies. Climbers show thicker finger bones as an adaptation to years of loading.',
    load: 'Hanging, carrying and climbing load them. Increase finger loading slowly; the pulleys that hold the tendons adapt over months.',
    note: ''
  },
  // ───────────── Pelvis
  {
    id: 'pelvis', name: 'Hip bone (pelvis)', latin: 'Os coxae', group: 'Pelvis',
    type: 'Irregular bone (three fused bones)', count: '2',
    joints: 'Sacroiliac joint with the sacrum; pubic symphysis with the opposite hip bone; hip joint with the femur at the acetabulum.',
    landmarks: 'Ilium, ischium and pubis; iliac crest, anterior superior iliac spine, acetabulum, ischial tuberosity (sitting bone), obturator foramen.',
    summary: 'Each hip bone is formed from the ilium, ischium and pubis, which fuse in the teenage years. With the sacrum they form the pelvic ring.',
    func: 'The pelvis transfers weight from the spine to the legs, protects the pelvic organs, and gives attachment to the largest muscles of the body: the glutes, hamstrings, adductors, hip flexors and abdominals.',
    load: 'Squats, deadlifts, hip thrusts, lunges, stair climbing and impact (jumping, running) load the pelvis and the upper femur. These are the priority exercises for hip bone density.',
    note: 'The female pelvis is wider and shallower, with a rounder inlet and a subpubic angle of roughly 80–90° or more (about 50–60° in males). This is the most reliable skeletal difference between the sexes. In pregnancy the hormone relaxin loosens the pelvic ligaments; pelvic girdle pain is common and usually manageable with adapted exercise.'
  },
  // ───────────── Leg & foot
  {
    id: 'femur', name: 'Femur', latin: 'Femur', group: 'Leg & foot',
    type: 'Long bone', count: '2',
    joints: 'Hip joint (ball-and-socket) with the acetabulum; knee joint with the tibia and patella.',
    landmarks: 'Head, neck, greater and lesser trochanters, linea aspera, medial and lateral condyles and epicondyles.',
    summary: 'The thigh bone: the longest, heaviest and strongest bone in the body, about a quarter of standing height.',
    func: 'The neck angles the shaft away from the pelvis (about 125°), which gives the hip muscles leverage. The shafts slope inward so the knees sit under the body. Compact bone in the shaft can withstand loads several times bodyweight.',
    load: 'The upper femur responds to high forces and to impact. Heavy squats and deadlifts, jumping, hopping, skipping and running all stimulate it. Cycling and swimming are good for fitness but do not build hip bone, because the bone is not loaded against gravity.',
    note: 'Fractures of the femoral neck ("hip fractures") are the most serious osteoporotic fractures and occur mostly in older women. Bone density at the femoral neck is what a DXA scan measures to assess this risk. Because the female pelvis is wider, the femur angles inward more (a larger Q-angle), which is one reason knee alignment during squats and landings deserves attention.'
  },
  {
    id: 'patella', name: 'Patella', latin: 'Patella', group: 'Leg & foot',
    type: 'Sesamoid bone', count: '2',
    joints: 'Patellofemoral joint with the groove on the front of the femur.',
    landmarks: 'Base (top), apex (bottom), articular facets on the back surface.',
    summary: 'The kneecap: the largest sesamoid bone, embedded in the quadriceps tendon.',
    func: 'It holds the tendon away from the joint axis, which increases the leverage of the quadriceps substantially, and it protects the front of the knee. The cartilage on its back surface is the thickest in the body.',
    load: 'It needs strong quadriceps and hips. Squats, split squats, step-downs and leg extensions, progressed gradually, strengthen the tissues around it. Deep knee bending is safe for healthy knees.',
    note: 'Pain around or behind the kneecap (patellofemoral pain) is about twice as common in women. Strengthening the hip and thigh muscles is the best-supported treatment.'
  },
  {
    id: 'tibia', name: 'Tibia', latin: 'Tibia', group: 'Leg & foot',
    type: 'Long bone', count: '2',
    joints: 'Knee joint with the femur; proximal and distal tibiofibular joints; ankle joint with the talus.',
    landmarks: 'Medial and lateral condyles (tibial plateau), tibial tuberosity, anterior border (shin), medial malleolus.',
    summary: 'The shin bone: the main weight-bearing bone of the lower leg and the second-longest bone in the body.',
    func: 'It carries most of the load between knee and ankle. Its front edge and inner surface lie directly under the skin. The patellar ligament attaches to the tibial tuberosity, so every knee extension pulls on it.',
    load: 'The tibia adapts well to impact. Running, jumping, hopping and skipping strengthen it. Bone cells stop responding after a few dozen loading cycles, so short bouts (for example 30–50 jumps) repeated on several days work better than one long session. Increase running volume gradually.',
    note: 'The tibia is the most common site of stress fractures in runners. Risk rises with rapid increases in training and with low energy availability. Localised bone pain that worsens with running and persists at rest should be assessed.'
  },
  {
    id: 'fibula', name: 'Fibula', latin: 'Fibula', group: 'Leg & foot',
    type: 'Long bone', count: '2',
    joints: 'Proximal tibiofibular joint; distal tibiofibular syndesmosis; ankle joint with the talus.',
    landmarks: 'Head, neck, shaft, lateral malleolus.',
    summary: 'The slender bone on the outer side of the lower leg.',
    func: 'It carries only a small share of body weight (roughly 10–15%). Its main roles are to provide attachment for muscles and to form the outer wall of the ankle joint through the lateral malleolus.',
    load: 'Loaded with the tibia in all standing, running and jumping activity. Balance and ankle-strength training protect the ankle it helps to form.',
    note: 'The lateral malleolus is the bone most often broken in ankle fractures. Because the fibula is not essential for weight-bearing, surgeons use sections of it as bone grafts.'
  },
  {
    id: 'tarsals', name: 'Tarsal bones', latin: 'Ossa tarsi', group: 'Leg & foot',
    type: 'Short bones', count: '7 per foot',
    joints: 'Ankle (talocrural) joint, subtalar joint, midtarsal joints, tarsometatarsal joints.',
    landmarks: 'Talus, calcaneus (heel bone), navicular, cuboid, and the medial, intermediate and lateral cuneiforms.',
    summary: 'Seven bones forming the ankle, heel and back half of the foot.',
    func: 'The talus passes body weight from the tibia to the foot and has no muscles attached to it. The calcaneus is the largest tarsal and the lever on which the Achilles tendon pulls. Together with the metatarsals the tarsals form the arches of the foot, which store and return energy with each step.',
    load: 'Walking, running, jumping and calf raises load them. Heel-bone density responds to impact: regular hopping and skipping are effective.',
    note: 'Stress fractures of the navicular are uncommon but heal slowly and are easily missed. Persistent pain on the top of the midfoot in a runner or jumper needs imaging.'
  },
  {
    id: 'metatarsals', name: 'Metatarsals', latin: 'Ossa metatarsi', group: 'Leg & foot',
    type: 'Long bones (miniature)', count: '5 per foot',
    joints: 'Tarsometatarsal joints at the base; metatarsophalangeal joints at the head (ball of the foot).',
    landmarks: 'Base, shaft, head; tuberosity of the fifth metatarsal.',
    summary: 'The five long bones of the forefoot.',
    func: 'They form the front of the foot arches and the ball of the foot. In push-off, body weight rolls across the metatarsal heads, with the first (big-toe) metatarsal taking the largest share.',
    load: 'They adapt to walking and running if volume rises gradually. Calf raises and foot-strength exercises support them.',
    note: 'Metatarsal stress fractures ("march fractures"), most often in the second and third metatarsals, are typical overload injuries in runners, dancers and military recruits.'
  },
  {
    id: 'phalanges-foot', name: 'Phalanges of the foot', latin: 'Phalanges pedis', group: 'Leg & foot',
    type: 'Long bones (miniature)', count: '14 per foot',
    joints: 'Metatarsophalangeal joints and interphalangeal joints.',
    landmarks: 'Two phalanges in the big toe (hallux), three in each of the other toes.',
    summary: 'The toe bones.',
    func: 'The toes widen the base of support and press into the ground at push-off. The big toe carries the most load and needs about 60° of upward bend for normal walking.',
    load: 'Barefoot balance work, calf raises finishing over the big toe, and toe-spreading or towel-curl exercises keep the toes strong and mobile.',
    note: 'Bunions (hallux valgus) are several times more common in women. Narrow, pointed and high-heeled shoes contribute; shoes with a wide toe box reduce pressure on the joint.'
  }
];
