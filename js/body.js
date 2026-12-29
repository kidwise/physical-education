/* Shared body outline: adult female, anatomical position, about 166 cm at 5.1 units per cm.
   Proportions follow anthropometric means (shoulder, chest, waist and hip breadths, limb
   segment lengths and girths), not fashion-figure conventions.
   Coordinate system: 400 x 884, midline at x = 200.
   Only the half at x > 200 is authored; the other half is mirrored.
   Paths that touch the midline are left open so no seam is stroked. */
window.BODY = {
  viewBox: '0 0 400 884',
  mirror: 'translate(400 0) scale(-1 1)',
  ear: 'M234,60 C241,57 244,66 242,75 C241,82 237,87 233,85 Z',
  _half:
    // head, neck, shoulder
    'M199.5,21 C218,21 235,34 236,58 C236,70 235,80 232,90 C230,99 227,105 223,110 L222,114 L222,134 ' +
    'C228,148 256,156 284,161 C299,164 307,183 307,206 C308,226 314,246 318,256 ' +
    // arm, lateral side
    'C322,276 325,300 326,316 C327,322 329,327 331,332 C336,345 338,356 338,368 C339,390 340,415 343,436 C344,442 345,446 345,450 ' +
    // hand: thumb, then index to little finger
    'C349,456 356,466 361,474 L371,500 Q373.5,510 369,511.5 Q364.5,512 363,506 L356,486 C356,488 356,490 356.5,492 ' +
    'L364.5,524 Q366,532.5 361.5,533 Q357.5,533 356.5,527 L349.5,500 L348.5,501 ' +
    'L355.5,533 Q356.5,542 352,542 Q348,542 347.3,536 L340.5,502 L340,501 ' +
    'L344.3,529 Q345,537.5 340.8,537.5 Q337,537.5 336.5,531.5 L332.5,498 L332,496 ' +
    'L333.5,517 Q334,525 329.8,525 Q326,525 325.5,519 L322.5,488 C320,478 318.5,466 318,456 L317.5,450 ' +
    // arm, medial side, to the armpit
    'C314,430 308,405 303,385 C299,370 294,355 292,345 C290,340 290,335 290,330 C287,310 281,280 276,256 C274,246 272,238 268,228 ' +
    // trunk and hip
    'C268,244 267,262 265,280 C263,296 260,310 260,322 C261,340 270,360 280,384 C286,398 290,416 290,432 C290,448 288,468 286,484 ' +
    // leg, lateral side
    'C282,530 272,585 264,618 C262,628 261,636 262,644 C267,668 269,700 264,736 C260,768 252,800 250,820 C252,826 254,832 253,838 ' +
    '@FOOT@' +
    // leg, medial side
    'C214,826 215,822 216,820 ' +
    'C217,800 214,770 211,742 C208,712 209,672 214,644 C215,632 214,620 213,608 C210,570 206,510 203.5,452 L199.5,448',

  // front view shows the forefoot and toes; back view shows the heel
  footFront: 'C255,846 262,856 264,862 C265,868 261,871 256,870 Q252,873 248,870.5 Q244,873.5 240,871 Q236,874 231,871.5 Q226,874.5 221,872 Q214,875 209,870 C205,866 206,856 210,846 C212,840 213,834 213,830 ',
  footBack: 'C254,848 255,860 252,868 C250,872 244,873 238,873 C230,873 223,872 221,867 C218,858 215,846 213,830 ',

  // apply fn([x, y]) -> [x, y] to every coordinate pair of an absolute path
  map(d, fn) {
    return d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (m, x, y) => {
      const p = fn([+x, +y]);
      return (Math.round(p[0] * 10) / 10) + ',' + (Math.round(p[1] * 10) / 10);
    });
  }
};
window.BODY.half = window.BODY._half.replace('@FOOT@', window.BODY.footFront);
window.BODY.halfBack = window.BODY._half.replace('@FOOT@', window.BODY.footBack);
