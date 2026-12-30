/* Side-view pose diagrams for the movement patterns: an articulated mannequin drawn from a few
   joint positions. Each pose gives the hip, trunk lean, feet and hands; knees and elbows are solved
   so that every limb keeps its length. Units: one panel is 210 × 235, floor at y = 215, facing right. Captions are added by the page. */
(function () {
  'use strict';
  const L = { thigh: 44, shank: 42, trunk: 50, neck: 21, upper: 29, fore: 25 };
  const FLOOR = 215, PW = 210, PH = 235;
  const rad = (d) => d * Math.PI / 180;
  const dir = (deg) => [Math.sin(rad(deg)), -Math.cos(rad(deg))];           // 0 = up, 90 = forward
  const add = (p, v, k) => [p[0] + v[0] * (k == null ? 1 : k), p[1] + v[1] * (k == null ? 1 : k)];
  const f = (n) => n.toFixed(1);

  // two-bone IK: the joint between a and b; side = +1 bends to the left of a→b, -1 to the right
  function ik(a, b, l1, l2, side) {
    let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 0.001;
    const max = l1 + l2 - 0.01;
    if (d > max) { b = [a[0] + dx / d * max, a[1] + dy / d * max]; dx = b[0] - a[0]; dy = b[1] - a[1]; d = max; }
    const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    const ux = dx / d, uy = dy / d;
    return { j: [a[0] + ux * x + uy * h * side, a[1] + uy * x - ux * h * side], end: b };
  }

  // tapered capsule: the outline around a circle of radius r1 at a and r2 at b
  function capsule(a, b, r1, r2) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
    if (d < 0.5) return `M${f(a[0] - r1)},${f(a[1])}a${r1},${r1} 0 1 0 ${2 * r1},0a${r1},${r1} 0 1 0 ${-2 * r1},0Z`;
    const ang = Math.atan2(dy, dx), beta = Math.acos(Math.max(-1, Math.min(1, (r1 - r2) / d)));
    const pt = (c, r, t) => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)];
    const a1 = pt(a, r1, ang + beta), a2 = pt(a, r1, ang - beta), b1 = pt(b, r2, ang + beta), b2 = pt(b, r2, ang - beta);
    return `M${f(a1[0])},${f(a1[1])}L${f(b1[0])},${f(b1[1])}A${r2},${r2} 0 ${beta > Math.PI / 2 ? 1 : 0} 0 ${f(b2[0])},${f(b2[1])}` +
      `L${f(a2[0])},${f(a2[1])}A${r1},${r1} 0 ${beta > Math.PI / 2 ? 0 : 1} 0 ${f(a1[0])},${f(a1[1])}Z`;
  }

  function figure(p) {
    const hip = p.hip, sh = add(hip, dir(p.trunk), L.trunk), head = add(sh, dir(p.trunk + (p.head || 0)), L.neck);
    const out = { far: [], body: [], near: [], prop: [], propBack: [] };
    const leg = (foot, to) => {
      const ankle = [foot[0], foot[1]], k = ik(hip, ankle, L.thigh, L.shank, foot[3] || 1), fa = rad(foot[2] || 0);
      const fx = [Math.cos(fa), Math.sin(fa)], fy = [-fx[1], fx[0]];
      const heel = add(add(k.end, fx, -2.5), fy, 2.6), toe = add(add(k.end, fx, 14.5), fy, 3.4);
      to.push(capsule(heel, toe, 4.1, 2.7), capsule(k.j, k.end, 6.4, 4.2), capsule(hip, k.j, 9, 6.4));
    };
    const arm = (hand, to) => {
      const e = ik(sh, hand, L.upper, L.fore, hand[2] || 1);
      const dx = e.end[0] - e.j[0], dy = e.end[1] - e.j[1], d = Math.hypot(dx, dy) || 1;
      const palm = [e.end[0] + dx / d * 4, e.end[1] + dy / d * 4];
      to.push(capsule(sh, e.j, 5.6, 4.6), capsule(e.j, e.end, 4.6, 3.5), capsule(e.end, palm, 3.9, 3.6));
      return palm;
    };
    leg(p.feet[1], out.far); const farHand = arm(p.hands[1], out.far);
    out.body.push(capsule(hip, sh, 11.5, 10.5), capsule(sh, head, 4.6, 4.4));
    const hd = dir(p.trunk + (p.head || 0)), back = [-hd[1], hd[0]];
    const bun = add(add(head, hd, 6.5), back, -8.5);
    out.body.push(capsule(bun, bun, 4.6, 4.6), capsule(add(head, hd, -1), add(head, hd, 2.5), 10, 9.6));
    leg(p.feet[0], out.near); const nearHand = arm(p.hands[0], out.near);
    return { out, sh, head, nearHand, farHand };
  }

  function prop(pr, fig) {
    const at = pr.at === 'hand' ? add(fig.nearHand, pr.off || [0, 0]) : pr.at;
    const [x, y] = at;
    switch (pr.k) {
      case 'barbell': return { back: `<circle class="plate" cx="${f(x)}" cy="${f(y)}" r="${pr.r || 19}"/>`, front: `<circle class="iron" cx="${f(x)}" cy="${f(y)}" r="3.2"/>` };
      case 'dumbbell': return { front: `<path class="iron" d="M${f(x - 6)},${f(y - 4.5)}h12a2,2 0 0 1 2,2v5a2,2 0 0 1 -2,2h-12a2,2 0 0 1 -2,-2v-5a2,2 0 0 1 2,-2Z"/>` };
      case 'kettlebell': return { front: `<path class="handle" d="M${f(x - 5)},${f(y + 7)}C${f(x - 7)},${f(y - 3)} ${f(x + 7)},${f(y - 3)} ${f(x + 5)},${f(y + 7)}"/><circle class="iron" cx="${f(x)}" cy="${f(y + 14)}" r="8.5"/>` };
      case 'bar': return { back: `<path class="rig" d="M${f(x)},0V${f(y)}"/>`, front: `<circle class="iron" cx="${f(x)}" cy="${f(y)}" r="3.4"/>` };
    }
    return {};
  }

  // the part of a 210-wide panel each movement actually uses: [left, right, top]
  const CROP = {
    squat: [50, 185, 30], hinge: [40, 166, 30], lunge: [40, 182, 36], 'push-horizontal': [0, 210, 118], 'push-vertical': [58, 162, -4],
    'pull-horizontal': [48, 166, 64], 'pull-vertical': [50, 166, 0], carry: [44, 186, 30], trunk: [0, 210, 118]
  };

  function panel(p, label, x0, crop) {
    const fig = figure(p), o = fig.out;
    let back = '', front = '';
    (p.props || []).forEach((pr) => { const g = prop(pr, fig); back += g.back || ''; front += g.front || ''; });
    const paths = (arr, cls) => arr.map((d) => `<path class="${cls}" d="${d}"/>`).join('');
    const arrows = (p.arrows || []).map(([x1, y1, x2, y2, bend]) => {
      const mx = (x1 + x2) / 2 + (bend || 0) * (y2 - y1) / 4, my = (y1 + y2) / 2 - (bend || 0) * (x2 - x1) / 4;
      return `<path class="arrow" marker-end="url(#pose-arrow)" d="M${x1},${y1}Q${f(mx)},${f(my)} ${x2},${y2}"/>`;
    }).join('');
    return `<g transform="translate(${x0 - crop[0]} 0)">` +
      (p.nofloor ? '' : `<path class="floor" d="M${crop[0] + 5},${FLOOR + 0.5}H${crop[1] - 5}"/>`) +
      `<g transform="translate(${p.dx || 0} 0)">${back}${paths(o.far, 'far')}${paths(o.body, 'near')}${paths(o.near, 'near')}${front}${arrows}</g>` +
      '</g>';
  }

  const stand = (x) => [x, 208, 0];
  const POSES = {
    squat: [
      { hip: [103, 122], trunk: 4, feet: [stand(103), stand(103)], hands: [[99.5, 76], [99.5, 76]], props: [{ k: 'barbell', at: [98.4, 73.5], r: 16 }] },
      { hip: [80, 178], trunk: 38, head: -22, feet: [stand(103), stand(103)], hands: [[104.5, 138], [104.5, 138]], props: [{ k: 'barbell', at: [103.3, 135.3], r: 16 }], arrows: [[160, 96, 160, 150]] }
    ],
    hinge: [
      { hip: [103, 122], trunk: 2, feet: [stand(103), stand(103)], hands: [[111, 124], [111, 124]], props: [{ k: 'barbell', at: 'hand' }] },
      { hip: [72, 130], trunk: 68, head: -30, feet: [stand(103), stand(103)], hands: [[112, 163], [112, 163]], props: [{ k: 'barbell', at: 'hand' }], arrows: [[70, 96, 48, 118, 1]] }
    ],
    lunge: [
      { hip: [100, 130], trunk: 4, feet: [[136, 208, 0], [58, 197, 52]], hands: [[104, 132], [104, 132]], props: [{ k: 'dumbbell', at: 'hand', off: [0, 5] }] },
      { hip: [98, 166], trunk: 6, feet: [[136, 208, 0], [58, 197, 52]], hands: [[103, 168], [103, 168]], props: [{ k: 'dumbbell', at: 'hand', off: [0, 5] }], arrows: [[168, 96, 168, 136]] }
    ],
    'push-horizontal': [
      { hip: [100.5, 174.5], trunk: 69.5, head: -8, feet: [[20, 203, 78], [20, 203, 78]], hands: [[150, 211, -1], [150, 211, -1]] },
      { hip: [105.3, 192.3], trunk: 82.8, head: -20, feet: [[20, 203, 78], [20, 203, 78]], hands: [[150, 211, -1], [150, 211, -1]], arrows: [[112, 136, 112, 166]] }
    ],
    'push-vertical': [
      { hip: [103, 122], trunk: 0, feet: [stand(103), stand(103)], hands: [[116, 70, -1], [116, 70, -1]], props: [{ k: 'barbell', at: [117, 66], r: 15 }] },
      { hip: [103, 122], trunk: 0, feet: [stand(103), stand(103)], hands: [[105, 18], [105, 18]], props: [{ k: 'barbell', at: [105, 13], r: 15 }], arrows: [[146, 66, 146, 22]] }
    ],
    'pull-horizontal': [
      { hip: [76, 129], trunk: 60, head: -28, feet: [stand(103), stand(103)], hands: [[118, 157], [118, 157]], props: [{ k: 'barbell', at: 'hand', r: 15 }] },
      { hip: [76, 129], trunk: 60, head: -28, feet: [stand(103), stand(103)], hands: [[105, 129, -1], [105, 129, -1]], props: [{ k: 'barbell', at: 'hand', r: 15 }], arrows: [[146, 168, 138, 136, -1]] }
    ],
    'pull-vertical': [
      { hip: [104, 151], trunk: 0, feet: [[78, 211, 105], [78, 211, 105]], hands: [[105, 47], [105, 47]], props: [{ k: 'bar', at: [105, 42] }], nofloor: 1 },
      { hip: [104, 107], trunk: -9, head: 4, feet: [[76, 178, 105], [76, 178, 105]], hands: [[105, 47, -1], [105, 47, -1]], props: [{ k: 'bar', at: [105, 42] }], arrows: [[150, 150, 150, 106]], nofloor: 1 }
    ],
    carry: [
      { hip: [100, 123], trunk: 2, feet: [[98, 208, 0], [120, 196, 12]], hands: [[103, 126], [103, 126]], props: [{ k: 'kettlebell', at: 'hand' }] },
      { hip: [100, 126], trunk: 3, feet: [[128, 205, -14], [66, 200, 48]], hands: [[104, 129], [104, 129]], props: [{ k: 'kettlebell', at: 'hand' }], arrows: [[140, 96, 176, 96]] }
    ],
    trunk: [
      { hip: [98.5, 188.5], trunk: 79.8, head: -10, feet: [[14, 203, 78], [14, 203, 78]], hands: [[173, 209, -1], [173, 209, -1]] },
      { hip: [92, 163], trunk: 78, head: -6, feet: [[50, 209, 178], [8, 160, 178]], hands: [[195, 147], [141, 209]] }
    ]
  };

  function svg(id, labels) {
    const p = POSES[id];
    if (!p) return '';
    const c = CROP[id], w = c[1] - c[0];
    return `<svg class="pose" viewBox="0 ${c[2]} ${w * 2} ${PH - 14 - c[2]}" role="img" aria-label="${labels[0]} – ${labels[1]}">` +
      '<defs><marker id="pose-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10Z"/></marker></defs>' +
      panel(p[0], labels[0], 0, c) + panel(p[1], labels[1], w, c) + '</svg>';
  }

  // unlabelled single panels, for the landing page
  const strip = (items) => items.map(([id, i]) => {
    const c = CROP[id], w = c[1] - c[0] - 24, top = Math.max(c[2], -4), h = PH - 16 - top;
    return `<svg class="pose" style="flex:${w} 1 0;aspect-ratio:${w}/${h}" viewBox="0 ${top} ${w} ${h}" aria-hidden="true">` +
      panel(Object.assign({}, POSES[id][i], { arrows: null }), '', -12, c) + '</svg>';
  }).join('');

  window.Poses = { svg, strip, ids: Object.keys(POSES) };
})();
