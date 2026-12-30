/* Joint markers drawn over the skeleton. Same frame as body.js (400 x 884); the half at x > 200 is mirrored. */
(function () {
  const r = (n) => Math.round(n * 10) / 10;
  function ell(cx, cy, rx, ry) {
    const k = 0.5523, P = (x, y) => `${r(x)},${r(y)}`;
    return `M${P(cx - rx, cy)} C${P(cx - rx, cy - k * ry)} ${P(cx - k * rx, cy - ry)} ${P(cx, cy - ry)} C${P(cx + k * rx, cy - ry)} ${P(cx + rx, cy - k * ry)} ${P(cx + rx, cy)} ` +
      `C${P(cx + rx, cy + k * ry)} ${P(cx + k * rx, cy + ry)} ${P(cx, cy + ry)} C${P(cx - k * rx, cy + ry)} ${P(cx - rx, cy + k * ry)} ${P(cx - rx, cy)} Z`;
  }
  const MARKS = [
    { id: 'neck', c: 'j', nomirror: 1, d: ell(200, 126, 15, 21) },
    { id: 'thoracic-spine', c: 'j', nomirror: 1, d: ell(200, 213, 13, 62) },
    { id: 'lumbar-spine', c: 'j', nomirror: 1, d: ell(200, 319, 16, 40) },
    { id: 'shoulder', c: 'j', d: ell(284, 177, 15, 15) },
    { id: 'elbow', c: 'j', d: ell(311, 332, 13, 13) },
    { id: 'wrist', c: 'j', d: ell(334, 456, 13, 12) },
    { id: 'hip', c: 'j', d: ell(250, 411, 16, 16) },
    { id: 'knee', c: 'j', d: ell(238, 623, 16, 16) },
    { id: 'ankle', c: 'j', d: ell(238, 831, 14, 13) }
  ];
  window.JOINT_FIGURE = { front: MARKS, back: MARKS, under: window.BONE_FIGURE };
})();
