/* Skeleton, anterior and posterior. Mostly generated from small tables.
   Shape: { id, d, c (class: f | far | cart | hole | line | shade), w (stroke width => drawn as a stroked band), nomirror } */
(function () {
  const r = (n) => Math.round(n * 10) / 10;

  // rounded rectangle
  function rr(x, y, w, h, q) {
    q = Math.min(q, w / 2, h / 2);
    return `M${r(x + q)},${r(y)} h${r(w - 2 * q)} q${q},0 ${q},${q} v${r(h - 2 * q)} q0,${q} ${-q},${q} h${r(-(w - 2 * q))} q${-q},0 ${-q},${-q} v${r(-(h - 2 * q))} q0,${-q} ${q},${-q} Z`;
  }
  function ell(cx, cy, rx, ry) {
    const k = 0.5523, P = (x, y) => `${r(x)},${r(y)}`;
    return `M${P(cx - rx, cy)} C${P(cx - rx, cy - k * ry)} ${P(cx - k * rx, cy - ry)} ${P(cx, cy - ry)} C${P(cx + k * rx, cy - ry)} ${P(cx + rx, cy - k * ry)} ${P(cx + rx, cy)} ` +
      `C${P(cx + rx, cy + k * ry)} ${P(cx + k * rx, cy + ry)} ${P(cx, cy + ry)} C${P(cx - k * rx, cy + ry)} ${P(cx - rx, cy + k * ry)} ${P(cx - rx, cy)} Z`;
  }
  // The bones were first drawn on a narrower frame. These maps move each region onto the
  // anthropometric frame in body.js (wider shoulder girdle and pelvis, longer lumbar spine and arms).
  const M = window.BODY.map;
  const mapAll = (shapes, fn) => shapes.map((o) => Object.assign({}, o, { d: M(o.d, fn) }));
  const CLAV = ([x, y]) => [200 + (x - 200) * 1.3, y];
  const SCAP = ([x, y]) => [200 + (x - 200) * 1.22, y];
  const UARM = ([x, y]) => [x + 15, 180 + (y - 178) * 1.042];
  const FARM = ([x, y]) => [x + 14.5, 330 + (y - 325) * 1.124];
  const HANDM = ([x, y]) => [331 + (x - 317.5) * 1.2, 450 + (y - 431) * 1.12];
  const PELV = ([x, y]) => [200 + (x - 200) * 1.1, y + 15];
  const FEM = ([x, y]) => { const t = Math.max(0, Math.min(1, (y - 394) / 232)); return [250 + (x - 244) * (1 + 0.22 * (1 - t)) - t, 410 + (y - 394) * 0.948]; };
  const LEG = ([x, y]) => [x + 4.8, y + 3.5];
  const FOOT = ([x, y]) => [238 + (x - 229) * 1.3, y + 5];
  // small long bone between two points: flared ends (e), waisted shaft (m)
  function lb(x1, y1, x2, y2, e, m) {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const P = (t, k) => `${r(x1 + dx * t + nx * k)},${r(y1 + dy * t + ny * k)}`;
    const cap1 = `${r(x1 - ux * e * 1.2)},${r(y1 - uy * e * 1.2)}`, cap2 = `${r(x2 + ux * e * 1.2)},${r(y2 + uy * e * 1.2)}`;
    return `M${P(0, e)} Q${P(0.18, m)} ${P(0.35, m)} L${P(0.65, m)} Q${P(0.82, m)} ${P(1, e)} Q${cap2} ${P(1, -e)} Q${P(0.82, -m)} ${P(0.65, -m)} L${P(0.35, -m)} Q${P(0.18, -m)} ${P(0, -e)} Q${cap1} ${P(0, e)} Z`;
  }

  // ---------- spine
  const SPINE = [];
  let y = 108;
  for (let i = 0; i < 7; i++) { SPINE.push({ id: 'cervical', y, h: 5, hw: 7 + i * 0.35, tp: 2.5 }); y += 6; }
  for (let i = 0; i < 12; i++) { SPINE.push({ id: 'thoracic', y, h: 9.7, hw: 9.3 + i * 0.3, tp: 3 }); y += 11.5; }
  for (let i = 0; i < 5; i++) { SPINE.push({ id: 'lumbar', y, h: 14.4, hw: 13 + i * 0.5, tp: 8 }); y += 17; }
  // y is now 373

  function spine(back) {
    const out = [{ c: 'cart', d: rr(193.5, 110, 13, 261, 3), nomirror: 1 }];
    SPINE.forEach((v) => {
      out.push({ id: v.id, nomirror: 1, d: rr(200 - v.hw - v.tp, v.y + v.h * 0.3, 2 * (v.hw + v.tp), v.h * 0.36, 1.4) }); // transverse processes
      out.push({ id: v.id, nomirror: 1, d: rr(200 - v.hw, v.y, 2 * v.hw, v.h, 2.2) });
      if (back) out.push({ id: v.id, c: 'shade', nomirror: 1, d: rr(198, v.y + v.h * 0.3, 4, v.h * 0.9, 1.6) }); // spinous process
    });
    return out;
  }

  // ---------- ribs: [n, half-width, y lateral, x costochondral, y costochondral, x join, y join]
  const RIBS = [
    [1, 21, 160, 217, 171, 207, 172], [2, 31, 177, 224, 189, 207, 190], [3, 37, 191, 228, 203, 207, 202],
    [4, 41, 204, 231, 216, 207, 213], [5, 43.5, 217, 234, 229, 207, 223], [6, 45, 230, 236, 242, 207, 232],
    [7, 46, 243, 238, 255, 207, 239], [8, 46, 255, 240, 267, 224, 251], [9, 44.5, 266, 241, 278, 231, 262],
    [10, 42.5, 277, 241, 288, 237, 273], [11, 38, 286, 233, 297], [12, 29, 290, 224, 296]
  ];
  const yv = (n) => 150 + (n - 0.5) * 11.5;

  function ribs(back) {
    const post = [], ant = [], cart = [];
    RIBS.forEach(([n, w, yl, xc, yc, xj, yj]) => {
      const X = 200 + w * 1.2, v = yv(n);
      xc = 200 + (xc - 200) * 1.2; if (xj !== undefined && xj !== 207) xj = 200 + (xj - 200) * 1.2;
      post.push(`M208,${r(v)} C${r(200 + w * 0.66)},${r(v - 5)} ${r(X)},${r(v - 1)} ${r(X)},${yl}`);
      if (xj === undefined) { ant.push(`M${r(X)},${yl} Q${r(X - 1)},${yc - 3} ${r(xc)},${yc}`); return; }
      ant.push(`M${r(X)},${yl} C${r(X)},${r(yl + (yc - yl) * 0.7)} ${r(xc + (X - xc) * 0.5)},${yc + 1} ${r(xc)},${yc}`);
      cart.push(n <= 7 ? `M${r(xc)},${yc} C${r(xc - 8)},${yc - 1} 216,${yj + 2} ${xj},${yj}` : `M${r(xc)},${yc} Q${r(xc - 8)},${yc - 1} ${r(xj)},${yj}`);
    });
    const P = post.join(' '), A = ant.join(' '), C = cart.join(' ');
    return back
      ? [{ id: 'ribs', c: 'far', w: 3.6, d: A }, { id: 'ribs', w: 4.2, d: P }]
      : [{ id: 'ribs', c: 'far', w: 3.6, d: P }, { id: 'ribs', c: 'cart', w: 3.4, d: C }, { id: 'ribs', w: 4.2, d: A }];
  }

  // ---------- shared limb bones
  const CLAVICLE = mapAll([{ id: 'clavicle', d: 'M206,165 C218,163 230,170 242,166 C250,163 258,159 265,159 C268,160 268,164 265,165 C258,166 252,168 244,171 C232,175 218,170 207,172 C204,171 204,166 206,165 Z' }], CLAV)[0];
  const HUMERUS = mapAll([{ id: 'humerus', d: 'M261,173 C264,165 277,165 280,174 C282,180 281,187 280,193 C284,221 292,270 299,300 C303,307 308,311 309,317 C308,324 302,327 297,325 C293,328 287,327 284,322 C283,316 286,310 289,305 C283,275 275,226 270,197 C264,193 259,184 261,173 Z' }], UARM)[0];
  const ULNA = mapAll([{ id: 'ulna', d: 'M285,327 C289,323 296,324 297,329 C299,345 304,380 310,415 C312,420 313,425 312,429 L307,429 C305,420 303,410 301,400 C296,378 290,350 285,327 Z' }], FARM)[0];
  const RADIUS = mapAll([{ id: 'radius', d: 'M300,329 C304,326 309,328 309,332 C311,350 316,385 321,410 C324,418 327,424 327,429 L315,430 C315,422 315,414 313,404 C309,380 304,350 300,334 Z' }], FARM)[0];
  const HIP = mapAll([{ id: 'pelvis', d: 'M214,362 C220,348 232,336 244,336 C254,337 260,346 261,356 C260,366 256,374 254,382 C257,390 257,398 253,404 C251,416 247,430 238,438 C230,443 223,440 219,435 C213,430 207,424 203,420 L203,404 C212,402 222,398 228,392 C224,386 218,378 214,370 Z' }], PELV)[0];
  const OBTURATOR = mapAll([{ id: 'pelvis', c: 'hole', d: 'M214,410 C220,404 232,404 236,410 C238,418 232,428 226,428 C220,426 214,418 214,410 Z' }], PELV)[0];
  const FEMUR = mapAll([{ id: 'femur', d: 'M250,388 C256,384 265,385 269,392 C272,400 271,410 267,418 C263,450 255,520 250,580 C251,592 253,600 252,610 C252,620 247,627 241,626 C237,623 233,623 230,626 C222,628 215,620 216,611 C217,600 226,592 236,582 C240,520 247,450 251,420 C250,414 248,408 246,402 Z' }], FEM)[0];
  const FEMUR_HEAD = mapAll([{ id: 'femur', d: ell(244, 394, 9.5, 9.5) }], FEM)[0];
  const TIBIA = mapAll([{ id: 'tibia', d: 'M216,633 C224,630 243,630 250,633 C251,641 247,649 243,655 C240,700 236,760 234,804 C234,810 234,815 234,819 L223,820 C221,825 216,826 215,821 C215,813 217,807 219,801 C220,760 221,700 222,657 C218,651 215,643 216,633 Z' }], LEG)[0];
  const FIBULA = mapAll([{ id: 'fibula', d: 'M248,640 C252,639 255,642 254,647 C253,700 246,765 241,810 C242,818 241,826 238,828 C235,827 234,821 235,814 C239,768 245,700 247,650 C246,646 246,642 248,640 Z' }], LEG)[0];

  // hand (image-right hand, palm forward: thumb is lateral)
  const CARPALS = [[324, 434.5], [318.6, 434.2], [313.6, 434.6], [310.6, 436.6, 1.8], [328, 441], [323.4, 441.4], [318.8, 441.6], [314.2, 441.2]]
    .map(([x, y2, q]) => ({ id: 'carpals', d: ell(x, y2, q || 2.6, q || 3) }));
  const METACARPALS = [[329.5, 445, 338, 459, 2.4], [325, 446, 333, 469.5, 2.1], [320.5, 446.5, 327, 471.5, 2.1], [316.5, 446, 321, 469.5, 2], [313, 445, 315, 466, 1.9]]
    .map(([a, b, c, d, e]) => ({ id: 'metacarpals', d: lb(a, b, c, d, e, e * 0.6) }));
  const HAND_PH = [
    [339, 461.5, 343.8, 473.5], [344.5, 475.5, 347.2, 484.5],
    [333.6, 472.5, 337, 485.5], [337.4, 487.5, 339.3, 495.5], [339.7, 497.5, 341, 503.5],
    [327.6, 474.5, 330.4, 489.5], [330.8, 491.5, 332.5, 501], [332.9, 503, 334, 509.5],
    [321.3, 472.5, 323.2, 486], [323.5, 488, 324.8, 496.5], [325, 498.5, 325.8, 504.5],
    [315.2, 469, 315.8, 479.5], [315.9, 481.5, 316.4, 488], [316.5, 490, 316.8, 495]
  ].map(([a, b, c, d]) => ({ id: 'phalanges-hand', d: lb(a, b, c, d, 1.8, 1.1) }));

  const FOOT_FRONT = mapAll([
    { id: 'tarsals', d: 'M219,822 L237,822 C241,826 243,831 243,838 L214,838 C214,831 216,826 219,822 Z' },
    { id: 'tarsals', d: 'M213,839.5 L244,839.5 L246,847 L211,847 Z' },
    { c: 'line', d: 'M221,839.5 L220,847 M228,839.5 L228,847 M235,839.5 L236,847' },
    ...[[214, 848.5, 211.5, 856, 3], [221, 848.5, 219.6, 856, 2], [228, 848.5, 228, 856, 2], [235, 848.5, 236.4, 856, 2], [242, 848.5, 244.6, 855.5, 2]]
      .map(([a, b, c, d, e]) => ({ id: 'metatarsals', d: lb(a, b, c, d, e, e * 0.7) })),
    ...[[211.2, 858.5, 210.8, 864, 2.8], [219.5, 858.5, 219.3, 863, 1.7], [228, 858.5, 228, 863, 1.7], [236.5, 858.5, 236.8, 862.6, 1.6], [244.8, 858, 245.3, 861.8, 1.5]]
      .map(([a, b, c, d, e]) => ({ id: 'phalanges-foot', d: lb(a, b, c, d, e, e * 0.75) }))
  ], FOOT);
  const HAND = mapAll([...CARPALS, ...METACARPALS, ...HAND_PH], HANDM);

  const SACRUM = mapAll([
    { id: 'sacrum', d: 'M199.5,359 L215,359 C217,366 215,376 212,386 C209,395 205,401 199.5,404' },
    { id: 'sacrum', d: 'M199.5,405 L203,406 C203,411 202,416 199.5,419' },
    { id: 'sacrum', c: 'hole', d: ell(206.5, 368, 1.5, 1.3) + ell(206, 377, 1.4, 1.2) + ell(205, 385.5, 1.3, 1.1) + ell(203.8, 393, 1.1, 1) }
  ], PELV);

  window.BONE_FIGURE = {
    front: [
      ...mapAll([{ id: 'scapula', c: 'far', d: 'M234,162 C244,158 256,156 268,158 C272,160 272,165 268,167 L262,168 C266,172 267,180 264,186 C258,200 250,222 241,238 C236,224 233,190 234,162 Z' }], SCAP),
      ...ribs(false).slice(0, 1),
      ...spine(false),
      ...ribs(false).slice(1),
      { id: 'sternum', d: 'M199.5,165 L204,164 C208,163 211,165 210,170 L207,188 L199.5,189.5' },
      { id: 'sternum', d: 'M199.5,190.5 L206.5,190 C208,205 208.5,225 207,239 L199.5,240' },
      { id: 'sternum', d: 'M199.5,241 L204,241 C204,246 202,250 199.5,253' },
      ...mapAll([{ id: 'scapula', d: 'M249,166 C253,163 258,166 257,172 C254,175 250,172 249,166 Z' }], SCAP), // coracoid process
      CLAVICLE, ...SACRUM, HIP, OBTURATOR, FEMUR, FEMUR_HEAD,
      ...mapAll([{ id: 'patella', d: 'M225,612 C228,607 239,607 242,612 C244,618 240,628 233.5,630 C227,628 223,618 225,612 Z' }], LEG),
      TIBIA, FIBULA, ...FOOT_FRONT, HUMERUS, ULNA, RADIUS, ...HAND,
      { id: 'mandible', d: 'M199.5,103 L213,103 C217,102 220,97 221,92 L226,82 L229,84 C229,95 228,104 225,109 C220,116 210,121 199.5,121' },
      { id: 'skull', d: 'M199.5,25 C220,25 233,40 233,58 C233,66 232,72 230,77 L228,80 C229,86 227,91 223,93 C222,97 219,100 214,101 L199.5,101' },
      { id: 'skull', c: 'hole', d: ell(213, 68, 8.2, 7.2) },
      { id: 'skull', c: 'hole', nomirror: 1, d: 'M200,76 C196,82 194,88 196,91 L204,91 C206,88 204,82 200,76 Z' },
      { c: 'line', d: 'M200,97 L213,97 M203,94.5 L203,99.5 M206.5,94.5 L206.5,99.5 M210,95 L210,99 M200,106.5 L212,106.5 M203,104.5 L203,108.5 M206.5,104.5 L206.5,108.5 M210,104.5 L210,108' }
    ],
    back: [
      ...ribs(true).slice(0, 1),
      { id: 'mandible', d: 'M199.5,103 L213,103 C217,102 220,97 221,92 L226,82 L229,84 C229,95 228,104 225,109 C220,116 210,121 199.5,121' },
      ...ribs(true).slice(1),
      ...spine(true),
      CLAVICLE, HUMERUS,
      ...mapAll([{ id: 'scapula', d: 'M232,166 C242,162 254,160 262,163 L267,173 C265,180 263,186 261,190 C255,206 248,224 240,240 C235,222 231,195 232,166 Z' }], SCAP),
      ...mapAll([{ id: 'scapula', d: 'M233,178 C245,174 256,166 264,158 C269,155 274,158 273,164 C269,168 263,170 259,172 C251,178 243,182 234,184 Z' }], SCAP), // spine of scapula + acromion
      HIP, OBTURATOR, ...SACRUM, FEMUR, FEMUR_HEAD, TIBIA, FIBULA,
      ...mapAll([{ id: 'tarsals', d: 'M221,824 L238,824 C242,836 242,850 238,861 L223,861 C218,850 218,836 221,824 Z' }], FOOT),
      ULNA, RADIUS, ...HAND,
      { id: 'skull', d: 'M199.5,25 C220,25 233,40 233,58 C233,74 229,90 222,100 C216,106 208,108 199.5,108' },
      { c: 'line', d: 'M200,26 L200,62 M200,62 C208,66 218,76 224,92' }
    ]
  };
})();
