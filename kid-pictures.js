/* Self-contained inline SVG pictures for the Pre A1 Starters and A1 Movers levels.
   No image files or network requests: every question can carry a friendly picture. */
(function (global) {
  'use strict';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  const S = (fill = 'none', stroke = '#334155', sw = 2, extra = '') =>
    `stroke="${stroke}" stroke-width="${sw}" fill="${fill}" ${extra}`;
  const circ = (cx, cy, r, fill, stroke = 'none', sw = 2, extra = '') =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;
  const ell = (cx, cy, rx, ry, fill, stroke = 'none', sw = 2, extra = '') =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;
  const rect = (x, y, w, h, r, fill, stroke = 'none', sw = 2, extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;
  const path = (d, fill, stroke = 'none', sw = 2, extra = '') =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const line = (x1, y1, x2, y2, stroke = '#334155', sw = 2, extra = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" ${extra}/>`;
  const poly = (points, fill, stroke = 'none', sw = 2, extra = '') =>
    `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" ${extra}/>`;
  const g = (transform, inner) => `<g transform="${transform}">${inner}</g>`;
  const eyes = (x1, x2, y, r = 2.4) =>
    circ(x1, y, r, '#26323a') + circ(x2, y, r, '#26323a') +
    circ(x1 - 0.7, y - 0.7, 0.7, '#fff') + circ(x2 - 0.7, y - 0.7, 0.7, '#fff');
  const smile = (x1, y1, x2, y2, cx, cy) =>
    path(`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`, 'none', '#26323a', 1.8);

  /* Drawing shapes only, without the rounded card background. */
  const RAW = {
    /* Animals */
    cat: () =>
      path('M 80 57 Q 102 42 96 68 Q 94 78 84 74', 'none', '#d98b5f', 5) +
      ell(52, 65, 27, 17, '#f3b47f', '#c98355', 2) +
      circ(74, 47, 15, '#f3b47f', '#c98355', 2) +
      poly('61,36 64,23 73,34', '#f3b47f', '#c98355', 2) +
      poly('78,34 87,23 88,37', '#f3b47f', '#c98355', 2) +
      eyes(69, 80, 46) + poly('73,53 77,53 75,56', '#b65f67') +
      line(64, 54, 53, 51, '#8a5b42', 1.4) + line(64, 57, 53, 59, '#8a5b42', 1.4) +
      line(85, 54, 96, 51, '#8a5b42', 1.4) + line(85, 57, 96, 59, '#8a5b42', 1.4),
    dog: () =>
      ell(53, 66, 27, 17, '#d7a56f', '#a97445', 2) +
      path('M 78 59 Q 97 47 94 70', 'none', '#a97445', 5) +
      circ(74, 46, 15, '#d7a56f', '#a97445', 2) +
      ell(62, 47, 6, 12, '#a97445') + ell(86, 47, 6, 12, '#a97445') +
      eyes(70, 80, 45) + ell(76, 55, 6, 4, '#f5dfc2') + circ(76, 54, 2.4, '#4a3b33') +
      smile(72, 58, 80, 58, 76, 62),
    bird: () =>
      ell(58, 57, 25, 18, '#7cc8e8', '#4d9fc1', 2) +
      circ(78, 43, 12, '#7cc8e8', '#4d9fc1', 2) +
      poly('89,42 103,47 89,51', '#f2b84b', '#c98f2f', 1.5) +
      circ(81, 40, 2.4, '#26323a') +
      path('M 52 53 Q 64 48 67 63 Q 56 67 52 53', '#a7dced', '#4d9fc1', 1.5) +
      line(53, 74, 50, 82, '#c98f2f', 2) + line(65, 74, 68, 82, '#c98f2f', 2),
    fish: () =>
      ell(57, 53, 29, 17, '#74c7d8', '#3c98ab', 2) +
      poly('28,53 12,38 13,68', '#74c7d8', '#3c98ab', 2) +
      poly('58,36 72,22 76,43', '#59b5c9', '#3c98ab', 1.5) +
      circ(72, 49, 2.6, '#26323a') + smile(76, 56, 84, 56, 80, 60) +
      circ(96, 30, 3, 'none', '#8bcddd', 1.5) + circ(103, 23, 2, 'none', '#8bcddd', 1.5),
    rabbit: () =>
      ell(56, 67, 24, 16, '#e7d9ef', '#a892b8', 2) +
      circ(76, 48, 14, '#e7d9ef', '#a892b8', 2) +
      ell(69, 29, 5, 14, '#e7d9ef', '#a892b8', 2) +
      ell(82, 28, 5, 14, '#e7d9ef', '#a892b8', 2) +
      eyes(71, 81, 47) + circ(76, 54, 2.3, '#c77b8d') +
      circ(93, 64, 7, '#f8f3fa', '#a892b8', 1.5),
    duck: () =>
      ell(53, 65, 28, 16, '#f4d56b', '#c6a63e', 2) +
      circ(76, 47, 14, '#f4d56b', '#c6a63e', 2) +
      poly('88,47 104,51 88,55', '#ef9e4f', '#c87a35', 1.5) +
      circ(79, 44, 2.4, '#26323a') +
      path('M 10 82 Q 28 76 46 82 T 82 82 T 112 82', 'none', '#75bdd4', 2),
    cow: () =>
      ell(56, 65, 29, 17, '#f7f3ea', '#9c9c94', 2) +
      ell(47, 64, 8, 6, '#5b5b55') + ell(68, 60, 6, 8, '#5b5b55') +
      circ(78, 47, 14, '#f7f3ea', '#9c9c94', 2) +
      poly('66,36 63,26 73,34', '#f7f3ea', '#9c9c94', 1.5) +
      poly('83,34 91,26 89,37', '#f7f3ea', '#9c9c94', 1.5) +
      ell(79, 54, 8, 6, '#f2b6bd', '#c8838e', 1.5) +
      circ(76, 54, 1.4, '#7c4a4a') + circ(82, 54, 1.4, '#7c4a4a') +
      eyes(73, 83, 45) + line(46, 81, 46, 87, '#9c9c94', 3) + line(67, 81, 67, 87, '#9c9c94', 3),
    pig: () =>
      ell(54, 66, 28, 17, '#f2aeb8', '#c97887', 2) +
      circ(76, 48, 14, '#f2aeb8', '#c97887', 2) +
      poly('65,37 63,27 73,35', '#f2aeb8', '#c97887', 1.5) +
      poly('81,35 89,27 87,38', '#f2aeb8', '#c97887', 1.5) +
      ell(79, 54, 8, 6, '#f7c7ce', '#c97887', 1.5) +
      circ(76, 54, 1.5, '#a75d6c') + circ(82, 54, 1.5, '#a75d6c') +
      eyes(71, 81, 45) + path('M 78 59 Q 96 62 94 72', 'none', '#c97887', 3),
    frog: () =>
      ell(58, 65, 27, 16, '#83c878', '#55985a', 2) +
      circ(48, 48, 8, '#83c878', '#55985a', 2) + circ(68, 47, 8, '#83c878', '#55985a', 2) +
      circ(48, 47, 2.6, '#26323a') + circ(68, 46, 2.6, '#26323a') +
      smile(50, 59, 68, 59, 59, 66) +
      ell(31, 72, 10, 5, '#83c878', '#55985a', 1.5) + ell(86, 72, 10, 5, '#83c878', '#55985a', 1.5),
    bear: () =>
      ell(56, 67, 27, 17, '#c9956a', '#946743', 2) +
      circ(76, 47, 15, '#c9956a', '#946743', 2) +
      circ(65, 35, 6, '#c9956a', '#946743', 1.5) + circ(87, 35, 6, '#c9956a', '#946743', 1.5) +
      ell(76, 55, 8, 6, '#e9cbaa') + eyes(70, 82, 45) + circ(76, 53, 2.5, '#4a3b33'),
    elephant: () =>
      ell(50, 65, 30, 18, '#9fb4c7', '#6f879c', 2) +
      ell(70, 57, 17, 20, '#b6c8d8', '#6f879c', 2) +
      path('M 72 60 Q 76 76 67 82 Q 62 86 67 89', 'none', '#6f879c', 8) +
      eyes(64, 76, 48) + path('M 36 53 Q 27 42 32 34', 'none', '#6f879c', 3),
    lion: () =>
      circ(76, 48, 19, '#e6ae5b', '#bd843e', 2) +
      circ(76, 48, 13, '#f4d49b') +
      ell(55, 67, 27, 17, '#e6ae5b', '#bd843e', 2) +
      eyes(71, 81, 45) + circ(76, 53, 2.5, '#8d5b3f') + smile(72, 57, 80, 57, 76, 61),
    snake: () =>
      path('M 18 77 Q 38 74 44 61 Q 50 48 66 55 Q 82 62 76 44 Q 72 31 88 34', 'none', '#7dbf73', 9) +
      ell(88, 34, 9, 7, '#8fcd84', '#55985a', 2) +
      circ(91, 32, 2, '#26323a') + path('M 93 37 l 7 2', 'none', '#b55464', 2),
    turtle: () =>
      ell(57, 63, 29, 19, '#88bd78', '#548f5b', 2) +
      ell(57, 62, 22, 15, '#b5d19b', '#548f5b', 1.5) +
      path('M 45 49 L 50 75 M 57 48 L 57 77 M 69 50 L 64 75', 'none', '#548f5b', 1.5) +
      circ(87, 57, 8, '#9bcf8d', '#548f5b', 2) + circ(90, 55, 2, '#26323a') +
      ell(35, 80, 7, 4, '#9bcf8d', '#548f5b', 1.5) + ell(78, 80, 7, 4, '#9bcf8d', '#548f5b', 1.5),
    dolphin: () =>
      path('M 20 60 Q 45 28 82 45 Q 91 49 99 38 Q 96 58 83 63 Q 56 78 20 60', '#76bcd6', '#438ba5', 2) +
      poly('42,48 45,32 54,47', '#76bcd6', '#438ba5', 1.5) +
      circ(82, 49, 2.4, '#26323a') + smile(84, 54, 92, 54, 88, 57),
    dragon: () =>
      ell(53, 65, 29, 17, '#8bc98c', '#52985f', 2) +
      circ(76, 46, 15, '#8bc98c', '#52985f', 2) +
      poly('64,35 62,23 73,33', '#f3c974', '#bd9040', 1.5) +
      poly('84,35 91,24 89,38', '#f3c974', '#bd9040', 1.5) +
      path('M 82 62 Q 100 72 105 55 Q 96 64 88 58', '#b7e0a9', '#52985f', 1.5) +
      eyes(71, 81, 45) + path('M 86 53 Q 94 55 92 61', 'none', '#52985f', 2),

    /* Food and drink */
    apple: () =>
      path('M 60 40 Q 42 40 40 58 Q 38 78 60 82 Q 82 78 80 58 Q 78 40 60 40', '#ef8f86', '#c66d67', 2) +
      path('M 60 41 Q 61 30 70 28', 'none', '#7a5b3d', 3) +
      ell(72, 31, 7, 4, '#7fc47f', '#4e9654', 1.5),
    banana: () =>
      path('M 32 51 Q 39 76 68 78 Q 88 77 96 58 Q 76 69 57 61 Q 43 55 32 51', '#f4d66b', '#c6a63e', 2) +
      path('M 32 51 Q 33 45 38 43', 'none', '#8d6b46', 3) +
      circ(94, 57, 2.5, '#8d6b46'),
    orange: () =>
      circ(59, 61, 22, '#f4ad5c', '#c98237', 2) +
      circ(59, 61, 16, 'none', '#f7c98b', 1.5) +
      path('M 59 45 L 59 77 M 43 61 L 75 61 M 48 50 L 70 72 M 70 50 L 48 72', 'none', '#f7c98b', 1.2) +
      path('M 59 39 Q 60 31 68 29', 'none', '#7a5b3d', 2.5) +
      ell(70, 31, 6, 3.5, '#7fc47f', '#4e9654', 1),
    bread: () =>
      path('M 30 70 Q 30 44 60 44 Q 90 44 90 70 Z', '#e8bd7c', '#b98a4d', 2) +
      path('M 38 64 Q 40 50 52 49 M 54 65 Q 56 49 68 50 M 70 65 Q 72 51 82 55', 'none', '#c99b60', 2),
    milk: () =>
      poly('42,35 72,35 78,47 74,80 44,80 40,47', '#eaf3f8', '#8fa9b8', 2) +
      poly('42,35 57,24 72,35', '#d8e8f0', '#8fa9b8', 2) +
      rect(47, 52, 22, 17, 3, '#a9d6e8') +
      path('M 52 61 Q 57 57 62 61', 'none', '#fff', 2),
    egg: () =>
      path('M 60 27 Q 83 27 83 58 Q 83 80 60 80 Q 37 80 37 58 Q 37 27 60 27', '#fdf5df', '#d8c9a6', 2) +
      ell(51, 48, 5, 10, '#fff', 'none') + circ(71, 66, 4, '#f6e2a8'),
    cake: () =>
      rect(32, 57, 56, 24, 5, '#f6c6d2', '#c9879b', 2) +
      path('M 32 61 Q 40 52 48 61 Q 56 52 64 61 Q 72 52 88 61', 'none', '#fff', 3) +
      line(50, 56, 50, 43, '#8d6bff', 2.5) + line(70, 56, 70, 43, '#f2b84b', 2.5) +
      path('M 50 42 q -5 -6 0 -10 q 5 4 0 10', '#ffd76f') +
      path('M 70 42 q -5 -6 0 -10 q 5 4 0 10', '#8ee2c2'),

    breakfast: () =>
      rect(20, 66, 80, 8, 4, '#d5a66f', '#a77b4d', 2) +
      g('translate(8 6) scale(.55)', RAW.egg()) +
      g('translate(50 10) scale(.5)', RAW.bread()) +
      g('translate(-16 16) scale(.42)', RAW.milk()),
    dinner: () =>
      rect(20, 66, 80, 8, 4, '#d5a66f', '#a77b4d', 2) +
      circ(47, 55, 15, '#f7f2e6', '#9b8d76', 2) +
      circ(47, 55, 10, '#f4ad5c', '#c98237', 1.5) +
      g('translate(50 10) scale(.48)', RAW.fish()) +
      g('translate(-18 18) scale(.4)', RAW.cup()),

    /* Toys, transport and objects */
    ball: () =>
      circ(60, 58, 26, '#f0f3f6', '#8fa0ad', 2) +
      path('M 60 32 Q 45 47 60 84 M 60 32 Q 75 47 60 84 M 35 57 Q 60 46 85 57', 'none', '#8d6bff', 2.2),
    bike: () =>
      circ(34, 68, 16, 'none', '#5d7180', 3) + circ(86, 68, 16, 'none', '#5d7180', 3) +
      path('M 34 68 L 53 45 L 70 68 L 53 45 L 86 68 M 53 45 L 45 45', 'none', '#5d7180', 3) +
      path('M 80 41 L 90 41', 'none', '#5d7180', 3) + circ(53, 45, 3, '#f4a261'),
    bus: () =>
      rect(22, 35, 76, 36, 7, '#f2b84b', '#c98f2f', 2) +
      rect(29, 41, 20, 13, 2, '#d9eff8') + rect(54, 41, 20, 13, 2, '#d9eff8') +
      rect(79, 41, 13, 20, 2, '#d9eff8') +
      circ(40, 72, 8, '#4b5563') + circ(82, 72, 8, '#4b5563') +
      circ(40, 72, 3, '#d1d5db') + circ(82, 72, 3, '#d1d5db'),
    car: () =>
      path('M 24 65 L 32 48 Q 35 42 44 42 L 76 42 Q 84 42 88 49 L 96 65 Z', '#ef8f86', '#c66d67', 2) +
      rect(29, 60, 62, 13, 5, '#ef8f86', '#c66d67', 2) +
      rect(43, 46, 34, 12, 3, '#d9eff8') +
      circ(42, 73, 8, '#4b5563') + circ(80, 73, 8, '#4b5563') +
      circ(42, 73, 3, '#d1d5db') + circ(80, 73, 3, '#d1d5db'),
    train: () =>
      rect(25, 34, 70, 34, 6, '#8d6bff', '#6447c2', 2) +
      rect(32, 41, 17, 12, 2, '#e5e0ff') + rect(55, 41, 17, 12, 2, '#e5e0ff') +
      rect(78, 41, 11, 12, 2, '#e5e0ff') +
      circ(40, 70, 7, '#4b5563') + circ(62, 70, 7, '#4b5563') + circ(84, 70, 7, '#4b5563') +
      path('M 34 31 L 42 22 M 60 31 L 68 22', 'none', '#c9c4df', 2),
    plane: () =>
      path('M 18 56 L 92 43 L 101 49 L 92 56 L 74 60 L 83 78 L 72 81 L 61 62 L 37 66 L 25 75 L 18 74 L 25 60 Z', '#dbe7f1', '#7d94a7', 2) +
      path('M 34 57 Q 52 50 69 52', 'none', '#9fb6c7', 2),
    boat: () =>
      path('M 26 66 L 94 66 L 84 79 L 38 79 Z', '#c88f5f', '#8f633f', 2) +
      line(58, 18, 58, 65, '#7d5b42', 3) +
      poly('60,23 60,61 88,61', '#eef4f8', '#7d94a7', 2) +
      path('M 12 84 Q 30 78 48 84 T 84 84 T 112 84', 'none', '#75bdd4', 2),
    book: () =>
      path('M 26 30 Q 48 25 60 34 Q 72 25 94 30 L 94 74 Q 72 69 60 78 Q 48 69 26 74 Z', '#f7f2e6', '#9b8d76', 2) +
      line(60, 34, 60, 78, '#9b8d76', 2) +
      path('M 34 44 Q 45 41 53 45 M 34 54 Q 45 51 53 55 M 67 45 Q 77 41 86 44 M 67 55 Q 77 51 86 54', 'none', '#c8bda8', 1.6),
    bag: () =>
      path('M 36 42 L 84 42 L 90 78 L 30 78 Z', '#d8b4e2', '#a47bb3', 2) +
      path('M 46 43 Q 46 26 60 26 Q 74 26 74 43', 'none', '#a47bb3', 3) +
      rect(48, 55, 24, 12, 3, '#f3e2f7'),
    coat: () =>
      path('M 42 34 L 52 27 L 60 32 L 68 27 L 78 34 L 86 78 L 34 78 Z', '#ef8f86', '#c66d67', 2) +
      path('M 52 27 L 60 32 L 68 27 M 60 32 L 60 78', 'none', '#c66d67', 2) +
      circ(54, 52, 2.5, '#f6cf69') + circ(54, 62, 2.5, '#f6cf69'),
    hat: () =>
      ell(60, 70, 39, 9, '#7cc8e8', '#4d9fc1', 2) +
      path('M 38 68 Q 38 36 60 36 Q 82 36 82 68 Z', '#7cc8e8', '#4d9fc1', 2) +
      rect(38, 58, 44, 8, 2, '#f4d56b'),
    shoes: () =>
      path('M 25 63 Q 40 61 45 71 L 48 78 L 23 78 Q 18 73 25 63', '#8d6bff', '#6447c2', 2) +
      path('M 64 63 Q 79 61 84 71 L 87 78 L 62 78 Q 57 73 64 63', '#8d6bff', '#6447c2', 2) +
      line(24, 75, 45, 75, '#fff', 2) + line(63, 75, 84, 75, '#fff', 2),
    chair: () =>
      rect(35, 29, 48, 32, 5, '#d5a66f', '#a77b4d', 2) +
      rect(30, 58, 58, 10, 4, '#e3bd8f', '#a77b4d', 2) +
      line(36, 68, 33, 84, '#8f633f', 4) + line(82, 68, 85, 84, '#8f633f', 4),
    table: () =>
      rect(20, 48, 80, 11, 4, '#d5a66f', '#a77b4d', 2) +
      line(28, 59, 25, 84, '#8f633f', 4) + line(92, 59, 95, 84, '#8f633f', 4) +
      ell(60, 41, 15, 5, '#eef4f8', '#7d94a7', 1.5),
    bed: () =>
      rect(20, 56, 80, 18, 5, '#e3bd8f', '#a77b4d', 2) +
      rect(18, 40, 18, 34, 4, '#f7f2e6', '#a77b4d', 2) +
      ell(54, 53, 22, 8, '#fdfbf4', '#c8bda8', 1.5) +
      line(23, 74, 23, 84, '#8f633f', 3) + line(97, 74, 97, 84, '#8f633f', 3),
    clock: () =>
      circ(60, 57, 27, '#f7f2e6', '#8fa0ad', 2) +
      circ(60, 57, 21, 'none', '#d8d2c3', 1.5) +
      line(60, 57, 60, 40, '#4b5563', 3) + line(60, 57, 73, 62, '#4b5563', 3) +
      circ(60, 57, 2.5, '#4b5563'),
    cup: () =>
      path('M 37 40 L 80 40 L 75 72 Q 60 78 43 72 Z', '#f7f2e6', '#8fa0ad', 2) +
      path('M 80 47 Q 96 47 94 58 Q 92 67 78 65', 'none', '#8fa0ad', 3) +
      path('M 46 48 Q 54 43 61 48 M 66 48 Q 72 44 77 48', 'none', '#b7a98f', 1.5),
    box: () =>
      poly('30,45 60,34 90,45 60,56', '#e8bd7c', '#a77b4d', 2) +
      poly('30,45 60,56 60,81 30,69', '#d5a66f', '#a77b4d', 2) +
      poly('90,45 60,56 60,81 90,69', '#c99861', '#a77b4d', 2) +
      line(60, 56, 60, 81, '#a77b4d', 1.5),
    house: () =>
      poly('22,49 60,21 98,49', '#ef8f86', '#c66d67', 2) +
      rect(30, 48, 60, 33, 3, '#f7e6cf', '#c66d67', 2) +
      rect(52, 59, 17, 22, 2, '#9d7b5c') +
      rect(35, 55, 12, 11, 2, '#bfe4f2') + rect(74, 55, 12, 11, 2, '#bfe4f2'),
    tree: () =>
      rect(54, 61, 12, 22, 2, '#9d7b5c') +
      circ(60, 48, 21, '#8ecb8b', '#5c9e65', 2) +
      circ(47, 53, 13, '#8ecb8b', '#5c9e65', 1.5) + circ(73, 53, 13, '#8ecb8b', '#5c9e65', 1.5),
    flower: () =>
      line(60, 82, 60, 52, '#5c9e65', 3) +
      circ(60, 41, 8, '#f4d56b', '#c6a63e', 1.5) +
      circ(60, 28, 8, '#f2aeb8', '#c97887', 1.5) +
      circ(47, 39, 8, '#f2aeb8', '#c97887', 1.5) +
      circ(73, 39, 8, '#f2aeb8', '#c97887', 1.5) +
      circ(51, 52, 8, '#f2aeb8', '#c97887', 1.5) +
      circ(69, 52, 8, '#f2aeb8', '#c97887', 1.5),
    sun: () =>
      circ(60, 55, 20, '#f6cf69', '#d4a63c', 2) +
      Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return line(60 + Math.cos(a) * 25, 55 + Math.sin(a) * 25, 60 + Math.cos(a) * 34, 55 + Math.sin(a) * 34, '#e8b74c', 3);
      }).join(''),
    moon: () =>
      path('M 76 29 Q 48 29 42 53 Q 36 78 60 82 Q 44 68 52 49 Q 58 34 76 29', '#f2e6a8', '#cbbd6c', 2) +
      circ(87, 40, 2.5, '#f7f2e6') + circ(94, 55, 1.8, '#f7f2e6'),
    star: () =>
      poly('60,22 68,45 93,45 73,59 80,83 60,68 40,83 47,59 27,45 52,45', '#f6cf69', '#d4a63c', 2),
    umbrella: () =>
      path('M 22 54 Q 32 24 60 24 Q 88 24 98 54 Q 83 47 72 54 Q 60 47 48 54 Q 36 47 22 54', '#ef8f86', '#c66d67', 2) +
      line(60, 52, 60, 79, '#7d5b42', 3) + path('M 60 79 Q 70 72 76 78', 'none', '#7d5b42', 3),
    kite: () =>
      poly('60,18 87,49 60,80 33,49', '#a9d6e8', '#4d9fc1', 2) +
      path('M 60 18 L 60 80 M 33 49 L 87 49', 'none', '#4d9fc1', 1.5) +
      path('M 60 80 Q 52 87 58 91 Q 65 87 60 80', '#f4d56b', '#c6a63e', 1.5) +
      path('M 58 91 Q 45 84 36 90', 'none', '#7d5b42', 1.5),
    pencil: () =>
      poly('33,68 76,25 90,39 47,82 32,85 35,70', '#f4d56b', '#c6a63e', 2) +
      poly('76,25 90,39 83,42', '#f2aeb8', '#c97887', 1.5) +
      poly('32,85 35,70 47,82', '#f7e6cf', '#c6a63e', 1.5),
    crayon: () =>
      rect(43, 30, 34, 48, 6, '#f2aeb8', '#c97887', 2) +
      poly('43,30 60,18 77,30', '#f7c7ce', '#c97887', 2) +
      rect(43, 60, 34, 8, 2, '#fff'),
    camera: () =>
      rect(28, 42, 64, 36, 7, '#8fa0ad', '#5d7180', 2) +
      rect(44, 34, 22, 9, 3, '#5d7180') +
      circ(60, 60, 12, '#dceaf2', '#5d7180', 2) + circ(60, 60, 6, '#8d6bff') +
      circ(82, 49, 2.5, '#f6cf69'),
    guitar: () =>
      ell(50, 64, 22, 18, '#d5a66f', '#a77b4d', 2) +
      circ(50, 64, 7, '#8f633f') +
      rect(66, 36, 10, 34, 2, '#a77b4d') +
      rect(63, 22, 16, 15, 3, '#d5a66f', '#a77b4d', 2) +
      path('M 47 61 L 55 67 M 55 61 L 47 67', 'none', '#f7e6cf', 1.5),
    drum: () =>
      ell(60, 47, 29, 10, '#f7e6cf', '#a77b4d', 2) +
      path('M 31 47 L 34 75 Q 60 84 86 75 L 89 47', '#ef8f86', '#c66d67', 2) +
      ell(60, 75, 26, 8, '#f7e6cf', '#a77b4d', 2) +
      line(36, 40, 22, 28, '#7d5b42', 3) + line(84, 40, 98, 28, '#7d5b42', 3),
    phone: () =>
      rect(42, 24, 36, 54, 6, '#4b5563', '#2f3741', 2) +
      rect(46, 31, 28, 38, 2, '#dceaf2') +
      circ(60, 74, 2.5, '#dceaf2') + line(52, 29, 68, 29, '#2f3741', 1.5),
    comic: () =>
      rect(29, 30, 62, 49, 4, '#f7f2e6', '#9b8d76', 2) +
      rect(35, 36, 24, 18, 2, '#bfe4f2') + rect(62, 36, 23, 18, 2, '#f4d56b') +
      rect(35, 58, 50, 15, 2, '#e7dcf2') +
      path('M 41 47 Q 47 40 53 47', 'none', '#5d7180', 1.5),
    kitchen: () =>
      rect(22, 38, 76, 42, 5, '#f7f2e6', '#9b8d76', 2) +
      rect(28, 45, 28, 28, 3, '#dceaf2') + rect(64, 45, 28, 28, 3, '#dceaf2') +
      line(42, 45, 42, 73, '#9b8d76', 1.5) + line(78, 45, 78, 73, '#9b8d76', 1.5) +
      circ(34, 59, 2, '#5d7180') + circ(50, 59, 2, '#5d7180') + circ(70, 59, 2, '#5d7180') + circ(86, 59, 2, '#5d7180'),
    bedroom: () =>
      rect(18, 56, 84, 20, 5, '#e3bd8f', '#a77b4d', 2) +
      rect(18, 41, 19, 35, 4, '#f7f2e6', '#a77b4d', 2) +
      ell(52, 52, 20, 7, '#fdfbf4', '#c8bda8', 1.5) +
      rect(78, 28, 25, 28, 3, '#bfe4f2', '#5d7180', 2),
    garden: () =>
      rect(10, 70, 100, 14, 5, '#b7dba8', '#7db56f', 2) +
      line(34, 70, 34, 47, '#5c9e65', 3) + circ(34, 43, 7, '#f2aeb8', '#c97887', 1.5) +
      line(60, 70, 60, 41, '#5c9e65', 3) + circ(60, 37, 7, '#f4d56b', '#c6a63e', 1.5) +
      line(85, 70, 85, 49, '#5c9e65', 3) + circ(85, 45, 7, '#a9d6e8', '#4d9fc1', 1.5),
    park: () =>
      rect(10, 74, 100, 10, 5, '#b7dba8', '#7db56f', 2) +
      rect(54, 60, 12, 15, 2, '#9d7b5c') + circ(60, 50, 18, '#8ecb8b', '#5c9e65', 2) +
      rect(82, 66, 7, 9, 2, '#9d7b5c') + circ(85, 60, 9, '#8ecb8b', '#5c9e65', 1.5) +
      rect(28, 69, 5, 6, 1, '#9d7b5c') + circ(30, 64, 7, '#8ecb8b', '#5c9e65', 1.5),
    beach: () =>
      rect(8, 68, 104, 16, 6, '#f4dfa9', '#d8bd78', 2) +
      path('M 8 66 Q 30 60 52 66 T 96 66 T 112 66', 'none', '#75bdd4', 3) +
      line(74, 66, 74, 32, '#9d7b5c', 3) + path('M 74 33 Q 88 35 90 48 L 74 48', '#f4d56b', '#c6a63e', 1.5),
    mountain: () =>
      poly('12,78 52,26 92,78', '#a9b8c6', '#6f879c', 2) +
      poly('36,50 52,26 68,50 58,44 52,50 45,43', '#fdfbf4', '#c8d2dc', 1.5) +
      poly('70,78 96,43 112,78', '#93a8b8', '#6f879c', 2),
    river: () =>
      path('M 10 82 Q 36 72 50 80 Q 66 88 82 76 Q 96 66 112 74', 'none', '#75bdd4', 10) +
      path('M 10 82 Q 36 72 50 80 Q 66 88 82 76 Q 96 66 112 74', 'none', '#bde3ef', 5) +
      ell(84, 70, 7, 4, '#f4d56b', '#c6a63e', 1.5),
    cloud: () =>
      ell(45, 56, 19, 13, '#f7f2e6', '#a9b8c6', 2) +
      ell(64, 49, 20, 16, '#f7f2e6', '#a9b8c6', 2) +
      ell(82, 58, 17, 12, '#f7f2e6', '#a9b8c6', 2) +
      rect(35, 55, 55, 14, 7, '#f7f2e6', '#a9b8c6', 2),
    rain: () =>
      ell(45, 42, 18, 12, '#d9e4ec', '#8fa0ad', 2) + ell(66, 38, 20, 14, '#d9e4ec', '#8fa0ad', 2) +
      ell(84, 46, 15, 10, '#d9e4ec', '#8fa0ad', 2) +
      line(42, 56, 37, 70, '#6fa8c4', 3) + line(60, 56, 55, 72, '#6fa8c4', 3) + line(78, 56, 73, 70, '#6fa8c4', 3),
    cinema: () =>
      rect(24, 32, 72, 46, 6, '#8d6bff', '#6447c2', 2) +
      rect(32, 39, 56, 25, 3, '#2f3741') +
      rect(36, 43, 48, 17, 2, '#f7e6cf') +
      circ(46, 83, 5, '#f4d56b') + circ(60, 83, 5, '#f2aeb8') + circ(74, 83, 5, '#8ecb8b'),
    'bus-stop': () =>
      line(42, 34, 42, 80, '#5d7180', 4) +
      rect(28, 28, 58, 24, 4, '#f7f2e6', '#5d7180', 2) +
      rect(42, 33, 16, 14, 2, '#75bdd4', '#5d7180', 1.5) +
      path('M 62 36 L 76 36 M 62 42 L 72 42', 'none', '#8fa0ad', 2) +
      rect(70, 62, 30, 13, 4, '#f2b84b', '#c98f2f', 2) + circ(77, 76, 4, '#4b5563') + circ(93, 76, 4, '#4b5563'),
    farm: () =>
      rect(10, 65, 100, 19, 5, '#b7dba8', '#7db56f', 2) +
      rect(22, 39, 44, 28, 3, '#e8bd7c', '#a77b4d', 2) +
      poly('18,41 44,24 70,41', '#ef8f86', '#c66d67', 2) +
      rect(36, 50, 16, 17, 2, '#9d7b5c') +
      line(80, 65, 80, 47, '#9d7b5c', 3) + ell(88, 47, 10, 6, '#f7f2e6', '#a9b8c6', 1.5),

    /* People and actions */
    boy: () =>
      circ(60, 36, 13, '#f2c9a0', '#c99b73', 2) +
      path('M 47 34 Q 48 18 60 18 Q 72 18 73 34', '#5b4636') +
      eyes(55, 65, 36) + smile(56, 41, 64, 41, 60, 45) +
      path('M 44 79 Q 44 54 60 54 Q 76 54 76 79', '#7cc8e8', '#4d9fc1', 2) +
      line(47, 63, 33, 72, '#f2c9a0', 5) + line(73, 63, 87, 72, '#f2c9a0', 5),
    girl: () =>
      circ(60, 36, 13, '#f2c9a0', '#c99b73', 2) +
      path('M 45 37 Q 44 17 60 17 Q 76 17 75 37 Q 72 52 60 51 Q 48 52 45 37', '#8d6bff') +
      eyes(55, 65, 36) + smile(56, 41, 64, 41, 60, 45) +
      path('M 44 79 Q 44 54 60 54 Q 76 54 76 79', '#f2aeb8', '#c97887', 2) +
      line(47, 63, 33, 72, '#f2c9a0', 5) + line(73, 63, 87, 72, '#f2c9a0', 5),
    doctor: () =>
      circ(60, 35, 12, '#f2c9a0', '#c99b73', 2) +
      path('M 48 34 Q 48 20 60 20 Q 72 20 72 34', '#4b5563') +
      eyes(55, 65, 35) + smile(56, 40, 64, 40, 60, 43) +
      path('M 42 80 Q 42 54 60 54 Q 78 54 78 80', '#f7f2e6', '#9b8d76', 2) +
      path('M 54 55 L 54 64 L 49 64 L 49 71 L 56 71 L 56 64 L 60 64 L 60 80', 'none', '#52b6a0', 3),
    dentist: () =>
      circ(60, 35, 12, '#f2c9a0', '#c99b73', 2) +
      path('M 48 34 Q 48 20 60 20 Q 72 20 72 34', '#6fa8c4') +
      eyes(55, 65, 35) + smile(56, 40, 64, 40, 60, 43) +
      path('M 42 80 Q 42 54 60 54 Q 78 54 78 80', '#f7f2e6', '#9b8d76', 2) +
      path('M 52 56 L 52 66 M 68 56 L 68 66 M 49 70 Q 60 76 71 70', 'none', '#52b6a0', 2),
    teacher: () =>
      circ(60, 35, 12, '#f2c9a0', '#c99b73', 2) +
      path('M 47 34 Q 47 18 60 18 Q 73 18 73 34 Q 68 48 60 47 Q 52 48 47 34', '#8d6bff') +
      eyes(55, 65, 35) + smile(56, 40, 64, 40, 60, 43) +
      path('M 42 80 Q 42 54 60 54 Q 78 54 78 80', '#f4d56b', '#c6a63e', 2) +
      rect(78, 58, 18, 15, 2, '#f7f2e6', '#9b8d76', 1.5) +
      path('M 82 63 L 91 63 M 82 68 L 89 68', 'none', '#8fa0ad', 1.5),
    driver: () =>
      circ(60, 35, 12, '#f2c9a0', '#c99b73', 2) +
      path('M 48 33 Q 48 19 60 19 Q 72 19 72 33', '#6b4b36') +
      eyes(55, 65, 35) + smile(56, 40, 64, 40, 60, 43) +
      path('M 43 80 Q 43 54 60 54 Q 77 54 77 80', '#8d6bff', '#6447c2', 2) +
      circ(60, 22, 4, '#8d6bff'),
    farmer: () =>
      circ(60, 35, 12, '#f2c9a0', '#c99b73', 2) +
      ell(60, 23, 25, 5, '#d5a66f', '#a77b4d', 2) +
      path('M 45 23 Q 47 12 60 12 Q 73 12 75 23', '#d5a66f', '#a77b4d', 2) +
      eyes(55, 65, 35) + smile(56, 40, 64, 40, 60, 43) +
      path('M 43 80 Q 43 54 60 54 Q 77 54 77 80', '#7dbf73', '#55985a', 2),
    acrobat: () =>
      circ(33, 36, 10, '#f2c9a0', '#c99b73', 2) +
      path('M 24 33 Q 24 20 33 20 Q 42 20 42 33', '#c66d67') +
      line(33, 46, 52, 62, '#ef8f86', 6) + line(52, 62, 74, 47, '#ef8f86', 6) +
      line(74, 47, 92, 62, '#ef8f86', 6) + circ(60, 62, 5, '#f2c9a0', '#c99b73', 2) +
      path('M 92 62 Q 100 70 90 76', 'none', '#ef8f86', 5),
    clown: () =>
      circ(60, 36, 13, '#f7f2e6', '#c99b73', 2) +
      circ(48, 32, 5, '#ef8f86') + circ(72, 32, 5, '#ef8f86') +
      circ(60, 41, 4, '#ef8f86') + eyes(55, 65, 35) +
      path('M 45 25 Q 60 15 75 25', 'none', '#8d6bff', 3) +
      path('M 43 80 Q 43 54 60 54 Q 77 54 77 80', '#f4d56b', '#c6a63e', 2),
    dancer: () =>
      circ(58, 31, 11, '#f2c9a0', '#c99b73', 2) +
      path('M 47 31 Q 47 17 58 17 Q 69 17 69 31 Q 64 42 58 41 Q 52 42 47 31', '#8d6bff') +
      eyes(54, 63, 31) + smile(55, 36, 62, 36, 58, 39) +
      path('M 44 79 Q 46 50 58 50 Q 70 50 77 79 L 66 79 L 58 62 L 51 79 Z', '#f2aeb8', '#c97887', 2) +
      line(47, 57, 30, 45, '#f2c9a0', 5) + line(70, 57, 88, 45, '#f2c9a0', 5),
    swim: () =>
      circ(42, 40, 10, '#f2c9a0', '#c99b73', 2) +
      path('M 32 39 Q 32 26 42 26 Q 52 26 52 39', '#5b4636') +
      line(52, 49, 78, 40, '#f2c9a0', 6) + line(54, 55, 79, 59, '#f2c9a0', 6) +
      path('M 15 68 Q 35 62 55 68 T 95 68 T 112 68', 'none', '#75bdd4', 4) +
      path('M 15 78 Q 35 72 55 78 T 95 78 T 112 78', 'none', '#bde3ef', 4),
    run: () =>
      circ(48, 31, 10, '#f2c9a0', '#c99b73', 2) +
      path('M 38 30 Q 38 18 48 18 Q 58 18 58 30', '#5b4636') +
      path('M 40 60 Q 43 43 50 43 Q 60 43 62 55', '#7cc8e8', '#4d9fc1', 2) +
      line(44, 59, 30, 69, '#4d9fc1', 5) + line(58, 58, 72, 50, '#4d9fc1', 5) +
      line(49, 68, 36, 82, '#4b5563', 5) + line(56, 66, 76, 76, '#4b5563', 5),
    jump: () =>
      circ(60, 29, 10, '#f2c9a0', '#c99b73', 2) +
      path('M 50 28 Q 50 16 60 16 Q 70 16 70 28', '#c66d67') +
      path('M 50 58 Q 51 42 60 42 Q 69 42 70 58', '#f4d56b', '#c6a63e', 2) +
      line(52, 50, 34, 38, '#f2c9a0', 5) + line(68, 50, 86, 38, '#f2c9a0', 5) +
      line(54, 64, 40, 79, '#4b5563', 5) + line(66, 64, 80, 79, '#4b5563', 5) +
      path('M 24 84 Q 60 78 96 84', 'none', '#a9b8c6', 2),
    sleep: () =>
      ell(60, 64, 30, 15, '#f7f2e6', '#9b8d76', 2) +
      circ(42, 56, 10, '#f2c9a0', '#c99b73', 2) +
      path('M 34 54 Q 36 44 44 44 Q 52 44 52 54', '#8d6bff') +
      path('M 40 57 Q 42 59 44 57 M 46 57 Q 48 59 50 57', 'none', '#5d7180', 1.5) +
      path('M 76 35 q 8 -5 0 -10 q -8 -5 0 -10', 'none', '#8d6bff', 2) +
      path('M 89 22 q 6 -4 0 -8 q -6 -4 0 -8', 'none', '#8d6bff', 2),
    read: () =>
      circ(48, 36, 11, '#f2c9a0', '#c99b73', 2) +
      path('M 37 35 Q 37 22 48 22 Q 59 22 59 35', '#5b4636') +
      eyes(44, 52, 36) + smile(45, 40, 51, 40, 48, 43) +
      path('M 35 80 L 35 53 Q 48 47 60 55 L 60 80 Q 48 74 35 80', '#f7f2e6', '#9b8d76', 2) +
      path('M 60 80 L 60 55 Q 72 47 86 53 L 86 80 Q 72 74 60 80', '#f7f2e6', '#9b8d76', 2) +
      line(60, 55, 60, 80, '#9b8d76', 1.5),
    draw: () =>
      circ(58, 34, 11, '#f2c9a0', '#c99b73', 2) +
      path('M 47 33 Q 47 20 58 20 Q 69 20 69 33', '#c66d67') +
      eyes(54, 62, 34) + smile(55, 39, 61, 39, 58, 42) +
      path('M 42 80 Q 42 54 58 54 Q 74 54 74 80', '#a9d6e8', '#4d9fc1', 2) +
      line(45, 62, 28, 52, '#f2c9a0', 5) +
      rect(76, 58, 24, 18, 2, '#f7f2e6', '#9b8d76', 1.5) +
      path('M 80 70 L 86 63 L 91 68 L 96 61', 'none', '#7cc8e8', 2),
    eat: () =>
      circ(60, 35, 11, '#f2c9a0', '#c99b73', 2) +
      path('M 49 34 Q 49 20 60 20 Q 71 20 71 34', '#8d6bff') +
      eyes(56, 64, 35) + circ(60, 42, 3, '#c99b73') +
      path('M 43 80 Q 43 54 60 54 Q 77 54 77 80', '#7cc8e8', '#4d9fc1', 2) +
      line(43, 61, 27, 52, '#f2c9a0', 5) + circ(24, 50, 7, '#ef8f86', '#c66d67', 1.5) +
      line(77, 61, 91, 52, '#f2c9a0', 5) + rect(87, 45, 8, 12, 2, '#d5a66f', '#a77b4d', 1.5),
    drink: () =>
      circ(58, 35, 11, '#f2c9a0', '#c99b73', 2) +
      path('M 47 34 Q 47 20 58 20 Q 69 20 69 34', '#4b5563') +
      eyes(54, 62, 35) + smile(55, 40, 61, 40, 58, 43) +
      path('M 42 80 Q 42 54 58 54 Q 74 54 74 80', '#f2aeb8', '#c97887', 2) +
      line(45, 62, 29, 55, '#f2c9a0', 5) +
      rect(24, 49, 12, 19, 3, '#eaf3f8', '#8fa9b8', 1.5) + rect(26, 52, 8, 12, 1, '#a9d6e8'),
    happy: () =>
      circ(60, 46, 26, '#f6cf69', '#d4a63c', 2) +
      path('M 45 40 Q 49 35 53 40 M 67 40 Q 71 35 75 40', 'none', '#5d7180', 2.5) +
      smile(45, 54, 75, 54, 60, 70) +
      circ(36, 60, 4, '#f2aeb8') + circ(84, 60, 4, '#f2aeb8'),
    sad: () =>
      circ(60, 46, 26, '#a9d6e8', '#4d9fc1', 2) +
      path('M 45 39 Q 49 44 53 39 M 67 39 Q 71 44 75 39', 'none', '#5d7180', 2.5) +
      path('M 47 66 Q 60 52 73 66', 'none', '#5d7180', 2.5) +
      path('M 60 50 L 60 61 M 56 58 L 60 61 L 64 58', 'none', '#6fa8c4', 2),
    'big-dog': () => g('translate(-4 -8) scale(1.15)', RAW.dog()),
    'small-cat': () => g('translate(28 16) scale(.62)', RAW.cat()),
    'happy-boy': () => RAW.boy() + circ(94, 30, 8, '#f6cf69', '#d4a63c', 1.5) + smile(91, 28, 97, 28, 94, 33),
    'sad-girl': () => RAW.girl() + path('M 92 27 L 92 36 M 88 33 L 92 37 L 96 33', 'none', '#6fa8c4', 2),
    'long-pencil': () => g('translate(-22 8) scale(1.3 1)', RAW.pencil()),
    'short-pencil': () => g('translate(34 26) scale(.6 .65)', RAW.pencil()),
    'hot-sun': () => RAW.sun() + path('M 25 78 Q 30 70 35 78 M 45 82 Q 50 74 55 82 M 65 78 Q 70 70 75 78 M 85 82 Q 90 74 95 82', 'none', '#ef8f86', 2),
    'clean-room': () => RAW.bedroom() + rect(78, 30, 10, 18, 2, '#dceaf2', '#8fa0ad', 1.5) + path('M 75 50 L 91 50', 'none', '#8fa0ad', 2),
    'dirty-room': () => RAW.bedroom() + ell(82, 75, 10, 5, '#a9b8c6') + path('M 72 82 L 92 69', 'none', '#a9b8c6', 2) + circ(88, 66, 3, '#f2aeb8'),
    'new-book': () => RAW.book() + poly('86,26 94,22 98,30 90,34', '#f6cf69', '#d4a63c', 1.5),
    'old-book': () => RAW.book() + path('M 30 72 Q 35 78 40 72 M 80 72 Q 85 78 90 72', 'none', '#9b8d76', 2),
    'fast-train': () => RAW.train() + path('M 14 42 L 28 42 M 10 50 L 24 50 M 14 58 L 28 58', 'none', '#8d6bff', 2.5),
    'slow-bike': () => RAW.bike() + path('M 88 33 L 100 33 M 91 40 L 103 40', 'none', '#8fa0ad', 2),
    'tall-boy': () => g('translate(-4 -14) scale(.9 1.22)', RAW.boy()),
    'young-boy': () => g('translate(20 18) scale(.7)', RAW.boy()),
    'brave-boy': () => RAW.boy() + poly('96,20 104,34 88,34', '#f6cf69', '#d4a63c', 1.5),
    'afraid-boy': () => RAW.boy() + path('M 92 22 l 8 0 M 96 18 l 0 8', 'none', '#6fa8c4', 2),
    'clever-dog': () => RAW.dog() + circ(98, 25, 8, '#f6cf69', '#d4a63c', 1.5) + path('M 94 25 l 3 3 l 5 -6', 'none', '#5d7180', 2),
    'busy-road': () =>
      rect(8, 58, 104, 24, 5, '#8fa0ad', '#5d7180', 2) +
      path('M 18 70 L 30 70 M 42 70 L 54 70 M 66 70 L 78 70 M 90 70 L 102 70', 'none', '#f7f2e6', 3) +
      g('translate(-40 0)', RAW.car()) + g('translate(34 -4) scale(.75)', RAW.bus()),
    'cat-on-box': () => RAW.box() + g('translate(-12 -22) scale(.72)', RAW.cat()),
    'cat-in-box': () => g('translate(12 10) scale(.6)', RAW.cat()) + RAW.box() + path('M 30 45 L 60 56 L 90 45', 'none', '#a77b4d', 2),
    'cat-under-box': () => g('translate(22 26) scale(.55)', RAW.cat()) + g('translate(0 -20)', RAW.box()),
    'bird-in-tree': () => RAW.tree() + g('translate(26 -8) scale(.48)', RAW.bird()),
    'dog-behind-car': () => g('translate(-12 -12) scale(.62)', RAW.dog()) + RAW.car(),
    'boy-on-bike': () => g('translate(20 -18) scale(.66)', RAW.boy()) + RAW.bike(),
    'girl-under-umbrella': () => g('translate(22 14) scale(.62)', RAW.girl()) + g('translate(0 -8) scale(1.05)', RAW.umbrella()),
    question: () => circ(60, 50, 25, '#e9e2ff', '#8d6bff', 2) + path('M 51 42 Q 52 32 61 32 Q 70 32 69 42 Q 68 48 61 51 L 61 58', 'none', '#6447c2', 3) + circ(61, 67, 2.6, '#6447c2')
  };

  const BACKGROUNDS = {
    water: '#e8f6fa', sky: '#eef4ff', warm: '#fff3e5', grass: '#eef8e9',
    cream: '#fbf7ed', lilac: '#f3efff', rose: '#fff0f2', slate: '#f0f4f7'
  };

  function backgroundFor(id) {
    if (/^(cat|dog|bird|fish|rabbit|duck|cow|pig|frog|bear|elephant|lion|snake|turtle|dolphin|dragon)/.test(id)) return BACKGROUNDS.grass;
    if (/^(apple|banana|orange|bread|milk|egg|cake|eat|drink)/.test(id)) return BACKGROUNDS.warm;
    if (/^(sun|moon|star|cloud|rain|umbrella|kite|rain)/.test(id)) return BACKGROUNDS.sky;
    if (/^(ball|bike|bus|car|train|plane|boat|phone|camera|guitar|drum|comic|clock)/.test(id)) return BACKGROUNDS.slate;
    if (/^(flower|tree|garden|park|beach|mountain|river|farm|house)/.test(id)) return BACKGROUNDS.grass;
    if (/^(boy|girl|doctor|driver|farmer|acrobat|clown|dancer|run|jump|sleep|read|happy|sad)/.test(id)) return BACKGROUNDS.lilac;
    if (/box|pencil|crayon|book|bag|hat|shoes|chair|table|bed|cup|kitchen|bedroom|cinema|bus-stop/.test(id)) return BACKGROUNDS.cream;
    return BACKGROUNDS.water;
  }

  const KID_PICTURES = {};
  Object.keys(RAW).forEach((id) => {
    KID_PICTURES[id] = () => {
      const bgColor = BACKGROUNDS[backgroundFor(id)] || backgroundFor(id);
      return `<rect x="3" y="3" width="114" height="90" rx="20" fill="${bgColor}"/>` + RAW[id]();
    };
  });

  function kidPictureSvg(id, label, className) {
    const drawing = KID_PICTURES[id] ? KID_PICTURES[id]() : KID_PICTURES.question();
    return `<svg class="kid-picture-svg ${esc(className || '')}" viewBox="0 0 120 96" role="img" aria-label="${esc(label || 'picture')}" focusable="false">${drawing}</svg>`;
  }

  global.KID_PICTURES = KID_PICTURES;
  global.kidPictureSvg = kidPictureSvg;
})(typeof window !== 'undefined' ? window : globalThis);
