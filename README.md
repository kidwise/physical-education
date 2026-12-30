# Physical Education

An interactive, textbook-level atlas of the body and how to train it.

- **Muscles** (`muscles.html`): 44 muscles and groups in a superficial and a deep layer, anterior and posterior. Each has attachments, action, innervation, exercises, weekly dose and technique points.
- **Bones** (`bones.html`): the skeleton in 24 groups, anterior and posterior. Each has type, joints, landmarks, function and how to load it.
- **Joints** (`joints.html`): nine major joints on the skeleton figure. Type, bones, each movement with its normal range and main muscles, stability, which movement patterns depend on it, a self-check and how to improve range. Data in `js/data-joints.js` and `js/data-joints.zh.js`, markers in `js/figure-joints.js`, renderer in `js/joints.js`.
- **Movements** (`movements.html`): the nine basic movement patterns (squat, hinge, lunge, horizontal and vertical push and pull, loaded carry, trunk). Selecting one colours the muscles that perform it by role on the muscle figures, with a pose diagram, technique, common faults, progressions and variations.
- **Principles** (`principles.html`): how the body adapts to training. The stress, recovery and adaptation cycle, eight rules that follow from it, what adapts and how fast, when to add load, and the dose for health.
- **Programmes** (`programs.html`): training plans for two, three or four days a week, with body weight, dumbbells or a gym, in a full or 20-minute version. Built from `js/data-programs.js` by `js/programs.js`; the choice is kept in the URL (`programs.html#3-db-full`).
- **Heart and lungs** (`cardio.html`): aerobic training. The oxygen path and what training changes, three intensities with a heart-rate zone calculator (`js/cardio.js`), four methods, and how to combine them with the strength plans.
- **Eating for training** (`nutrition.html`): energy, protein, carbohydrate, fat and fluid in order of importance, a calculator by body weight, training load and goal (`js/nutrition.js`), amounts around a session, energy availability, changing body composition, bone and blood nutrients, and supplements.
- **Returning from injury** (`injury.html`): six rules, why pain settles before strength returns, a pain scale for rehabilitation, a selector by injury type (`js/injury.js`: muscle, tendon, ligament, bone, low back), typical times, the three steps of return, tests before full training, and when to be examined.
- **Life stages** (`life.html`): the hub for the guides below.
- **Training when young** (`young.html`): the evidence on activity and strength training in children and teenagers, the growth spurt, a growth-stage selector (`js/young.js`), the weekly amounts, rules for strength training and when to get advice.
- **Training as a woman** (`women.html`): what is the same and what differs, a life-stage selector (regular cycles, pregnancy, after birth, perimenopause and after; `js/women.js`), bone across life, and the pelvic floor.
- **Training in later life** (`older.html`): what ageing changes, a strength-reserve chart, three self-checks with reference values (`js/older.js`), the weekly dose, where to start and when to get advice.

Every page is available in English and Simplified Chinese (button in the header; `?lang=zh` or `?lang=en` forces one).

## Run

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Structure

| File | Purpose |
| --- | --- |
| `js/body.js` | Shared body outline (female proportions, 400 × 884 units, one half mirrored) |
| `js/figure-muscles.js`, `js/figure-muscles-deep.js`, `js/figure-bones.js` | Vector shapes for each view, keyed by structure id. The deep muscle layer is drawn over the skeleton |
| `js/data-muscles.js`, `js/data-bones.js` | English reference text for each structure |
| `js/data-muscles.zh.js`, `js/data-bones.zh.js` | Chinese text, keyed by the same ids |
| `js/data-muscles-deep.js` | Deep-layer muscles, English and Chinese together |
| `js/data-movements.js`, `js/data-movements.zh.js` | Movement patterns: muscles by role (ids from the muscle data), steps, faults, progressions; English and Chinese |
| `js/figure-poses.js` | Side-view pose diagrams, drawn from a few joint positions per pose |
| `js/movements.js` | The movement page: colours the muscle figures by role, links to the muscle atlas (`movements.html#hinge`) |
| `js/i18n.js` | Chooses the language; static page text is in the HTML twice, marked `lang="en"` / `lang="zh"` |
| `js/atlas.js` | Draws the figures and handles hover, selection, index, search and deep links (`muscles.html#deltoid`) |
| `css/style.css` | All styling |

To add a structure, add an entry to the data file (and its Chinese text under the same `id`) and one or more shapes with that `id` to the figure file.

## Content

Anatomy follows *Gray's Anatomy* (42nd ed.). Training and bone-loading guidance cites the studies listed at the bottom of each page. The figures are schematic drawings, not traced from scans. This is educational material, not medical advice.
