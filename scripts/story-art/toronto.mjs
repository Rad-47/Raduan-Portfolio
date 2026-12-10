// Chapter 3: Toronto in winter. MBA by day, code by night.
import { writeFileSync } from "node:fs";
import { INK, PAPER, GREEN, SOFT, seed, R, rr, raw, spline, fill, brush, line, shape, ring, rect, hatch, clouds, stars, moon, document } from "./pen.mjs";
import { bot } from "./robot.mjs";
import { cog, boards, wheel, tube, bicycle, palm, tower, crate, screen, neuralNet, stream } from "./scenery.mjs";
seed(42);
fill(rect(0, 0, 1200, 450), INK); stars(40, [10, 10, 1190, 250], 0.1);
clouds([[-20, 300], [90, 270], [210, 288], [330, 322], [450, 342], [560, 350], [680, 344], [800, 326], [900, 298], [1010, 274], [1110, 258], [1220, 276]], 440, { scale: 0.85, rows: 2 });
for (const [x, w, y, d] of [[12, 46, 322, 0], [52, 60, 290, 1], [108, 40, 340, 0], [150, 66, 302, 1], [214, 38, 268, 0], [250, 56, 330, 1], [318, 44, 296, 0], [360, 58, 324, 1], [420, 40, 284, 0], [462, 52, 334, 1], [556, 40, 344, 0], [690, 46, 330, 1], [738, 40, 292, 0], [780, 60, 322, 1], [842, 44, 284, 0], [888, 62, 330, 1], [952, 44, 296, 0], [1000, 66, 318, 1], [1068, 42, 280, 0], [1112, 88, 332, 1]]) tower(x, w, y, 428, d, true);
// the CN Tower
const T = 806;
shape([[T - 24, 430], [T - 14, 380], [T - 9, 300], [T - 6, 190], [T + 6, 190], [T + 9, 300], [T + 14, 380], [T + 24, 430]], { w: 2.6, smooth: false });
hatch([[T + 1, 192], [T + 6, 192], [T + 9, 300], [T + 14, 380], [T + 24, 430], [T + 5, 430]], { a: 88, gap: 3, w: 1.3, len: [20, 60] });
shape([[T - 11, 190], [T - 33, 181], [T - 37, 169], [T - 31, 159], [T + 31, 159], [T + 37, 169], [T + 33, 181], [T + 11, 190]], { w: 2.6 }); fill(rect(T - 36, 165, 72, 8), GREEN); hatch([[T + 8, 161], [T + 32, 161], [T + 34, 181], [T + 8, 189]], { a: 90, gap: 3.4, w: 1.2, len: [10, 30] });
shape([[T - 8, 159], [T - 5, 116], [T + 5, 116], [T + 8, 159]], { w: 2, smooth: false }); shape(rect(T - 10, 108, 20, 9), { w: 1.8, smooth: false }); fill([[T - 2.6, 108], [T - 1, 26], [T + 1, 26], [T + 2.6, 108]], PAPER);
/* streetcar going by */
brush([[-10, 352], [430, 352]], 1.6, { taper: 0 }); brush([[196, 376], [226, 352]], 2.4, { taper: 0 });
shape([[62, 424], [62, 384], [74, 374], [352, 374], [370, 388], [374, 424]], { w: 3, smooth: false }); for (let x = 78; x < 340; x += 34) { fill(rect(x, 382, 26, 18), INK); line(x + 6, 396, x + 16, 385, 1.4, { c: PAPER }); } fill(rect(64, 406, 309, 9), GREEN); raw(`<rect x="346" y="382" width="18" height="18" fill="${INK}"/>`); for (const x of [110, 150, 290, 330]) fill(ring(x, 425, 8), INK);
/* snow */
for (let i = 0; i < 190; i++) raw(`<circle cx="${rr(0, 1200).toFixed(0)}" cy="${rr(0, 424).toFixed(0)}" r="${rr(0.9, 3).toFixed(1)}" fill="${PAPER}"/>`);

/* the room: window frame, wall, floor */
for (const x of [486, 944]) { fill(rect(x - 170 * (x === 486), 0, 15, 430), PAPER); const q = x - 170 * (x === 486); line(q, 0, q, 430, 2.6); line(q + 15, 0, q + 15, 430, 2.6); hatch(rect(q + 9, 0, 6, 430), { a: 60, gap: 5, w: 1.1, len: [8, 20] }); }
fill(rect(0, 424, 1200, 24), PAPER); line(-5, 424, 1205, 424, 3.4); line(-5, 448, 1205, 448, 2.8); hatch(rect(0, 436, 1200, 12), { a: 0, gap: 3.6, w: 1.1, len: [60, 200] });
const sill = spline([[-10, 426], [80, 418], [220, 424], [300, 416], [316, 426]]); fill(sill, PAPER); brush(sill, 1.8);
fill(rect(0, 449, 1200, 180), PAPER);
const lit = (x, y) => Math.min(1, Math.max(0.12, (Math.hypot(x - 760, (y - 470) * 1.5) - 130) / 300));
hatch(rect(0, 450, 1200, 178), { a: 58, gap: 4.6, w: 1.9, len: [18, 54], tone: lit, skip: 0.02 }); hatch(rect(0, 450, 1200, 178), { a: -52, gap: 6.6, w: 1.5, len: [14, 40], tone: (x, y) => lit(x, y) - 0.42 });
boards(626, [600, 420], 150);

/* bookcase */
shape(rect(38, 470, 322, 158), { w: 3.6, smooth: false }); for (const y of [546]) { fill(rect(38, y, 322, 8), PAPER); line(38, y, 360, y, 2.6); line(38, y + 8, 360, y + 8, 2.6); }
for (const base of [546, 626]) for (let x = 46; x < 346; ) { const w = rr(9, 20), h = rr(42, 66), c = [INK, INK, PAPER, GREEN, PAPER][Math.floor(R() * 5)]; if (R() < 0.93) { shape(rect(x, base - h, w, h), { c, w: 2, smooth: false }); line(x + 3, base - h + 9, x + w - 3, base - h + 9, 1.6, { c: c === PAPER ? INK : PAPER }); } x += w + 1; }

/* desk */
shape(rect(640, 486, 12, 142), { w: 2.8, smooth: false }); shape(rect(912, 486, 168, 142), { w: 3, smooth: false }); hatch(rect(1010, 488, 70, 138), { a: 66, gap: 5, w: 1.6, len: [16, 46] }); for (const y of [532, 578]) line(912, y, 1080, y, 2.4); for (const y of [508, 554, 602]) line(980, y, 1012, y, 4);
shape(rect(616, 470, 486, 17), { w: 3.6, smooth: false }); hatch(rect(618, 478, 482, 8), { a: 0, gap: 2.8, w: 1.1, len: [40, 140] });
fill(rect(652, 463, 76, 7), INK);
/* monitor, cap */
fill([[784, 430], [800, 430], [806, 470], [778, 470]], INK); fill(rect(756, 464, 72, 7), INK);
screen([[724, 288], [880, 266], [880, 444], [724, 426]], 10, { skew: -8, w: 128, y0: 18 });
/* lamp, mug, books, robot */
fill(ring(1066, 470, 30, 7), INK); brush([[1066, 468], [1088, 396], [1030, 344]], 5, { taper: 0, vary: 0.1 }); brush([[1066, 468], [1088, 396], [1030, 344]], 1.6, { taper: 0, c: PAPER }); fill([[1040, 336], [1018, 330], [972, 372], [1012, 398], [1048, 360]], INK); shape([[972, 372], [1012, 398], [1002, 404], [968, 384]], { w: 2 });
for (let k = 0; k < 7; k++) line(980 + k * 2, 396 + k, 930 + k * 12, 456, 1.5, { taper: 0.5 });
shape([[902, 436], [905, 470], [933, 470], [936, 436]], { w: 2.8, smooth: false }); brush(ring(938, 452, 9, 10, -80, 90), 3.4, { taper: 0.1 }); for (const d of [-6, 6]) brush(spline([[919 + d, 428], [912 + d, 414], [924 + d, 400], [915 + d, 384]]), 1.8, { taper: 0.5 });
bot(978, 462, 0.62);
/* diploma */
shape(rect(1104, 496, 78, 58), { w: 4, smooth: false }); raw(`<text x="1143" y="526" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="19" letter-spacing="2" fill="${INK}">MBA</text>`); line(1118, 536, 1150, 536, 1.6); fill(ring(1164, 540, 6), GREEN);


writeFileSync(process.argv[2], document());
