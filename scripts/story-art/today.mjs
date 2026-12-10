// Chapter 4: today. Developer and AI specialist, at the office.
import { writeFileSync } from "node:fs";
import { INK, PAPER, GREEN, SOFT, seed, R, rr, raw, spline, fill, brush, line, shape, ring, rect, hatch, clouds, stars, moon, document } from "./pen.mjs";
import { bot } from "./robot.mjs";
import { cog, boards, wheel, tube, bicycle, palm, tower, crate, screen, neuralNet, stream } from "./scenery.mjs";
seed(23);
fill(rect(0, 0, 1200, 470), INK); stars(90, [10, 10, 1190, 330], 0.16); moon(1010, 96, 42);
raw(`<g transform="translate(-42 -62)">`); neuralNet(); raw("</g>");
clouds([[-20, 356], [110, 330], [240, 352], [380, 384], [520, 400], [660, 402], [800, 388], [930, 356], [1060, 332], [1220, 352]], 460, { scale: 0.8, rows: 2 });
for (const [x, w, y, d] of [[4, 50, 366, 1], [56, 40, 336, 0], [98, 56, 380, 1], [156, 42, 350, 0], [330, 48, 384, 1], [380, 36, 360, 0], [932, 50, 372, 1], [984, 38, 346, 0], [1024, 60, 378, 1], [1088, 40, 352, 0], [1130, 72, 384, 1]]) tower(x, w, y, 448, d);

/* floor-to-ceiling glass, floor */
for (const x of [304, 886]) { fill(rect(x, 0, 12, 448), PAPER); line(x, 0, x, 448, 2.6); line(x + 12, 0, x + 12, 448, 2.6); hatch(rect(x + 7, 0, 5, 448), { a: 60, gap: 5, w: 1.1, len: [8, 20] }); }
fill(rect(0, 440, 1200, 20), PAPER); line(-5, 440, 1205, 440, 3.4); boards(458, [600, 300], 130);
hatch(rect(0, 462, 1200, 40), { a: 3, gap: 4.4, w: 1.4, len: [30, 120], tone: (x, y) => (508 - y) / 46 });

/* server rack */
shape(rect(52, 300, 150, 344), { c: INK, w: 3, smooth: false }); brush([[52, 300], [202, 300], [202, 644], [52, 644], [52, 300]], 3, { c: PAPER, taper: 0 }); for (let y = 314; y < 626; y += 31) { fill(rect(64, y, 126, 23), PAPER); fill(rect(67, y + 3, 120, 17), INK); for (let x = 74; x < 138; x += 9) raw(`<circle cx="${x}" cy="${y + 11.5}" r="2.5" fill="${R() < 0.5 ? SOFT : PAPER}" opacity="${R() < 0.25 ? 0.4 : 1}"/>`); for (let x = 148; x < 184; x += 6) line(x, y + 6, x, y + 17, 1.6, { c: PAPER }); }
/* plant */
shape([[244, 592], [300, 592], [293, 648], [251, 648]], { w: 3, smooth: false }); hatch([[276, 594], [299, 594], [292, 646], [276, 646]], { a: 72, gap: 4, w: 1.6, len: [14, 40] });
for (const [dx, dy] of [[-56, -86], [-34, -130], [-6, -154], [26, -136], [52, -96], [64, -46], [-66, -40]]) { const tip = [272 + dx, 592 + dy], m = [272 + dx * 0.42 - dy * 0.12, 592 + dy * 0.55 + dx * 0.12], n = [272 + dx * 0.5 + dy * 0.13, 592 + dy * 0.45 - dx * 0.13], q = spline([[272, 594], m, tip, n], true); fill(q, GREEN); brush(q, 2.6, { taper: 0.05 }); line(272, 592, tip[0], tip[1], 1.6, { taper: 0.3 }); }

/* whiteboard: the way he works */
for (const x of [1000, 1156]) line(x, 520, x, 640, 5, { taper: 0 }); shape(rect(972, 396, 212, 132), { w: 4.4, smooth: false });
[["IDEA", 1010], ["BUILD", 1078], ["SHIP", 1146]].forEach(([t, x], i) => { const c = i === 2 ? GREEN : PAPER; shape(rect(x - 27, 418, 54, 28), { c, w: 2.4, smooth: false }); raw(`<text x="${x}" y="437" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="13" letter-spacing="1" fill="${i === 2 ? PAPER : INK}">${t}</text>`); if (i < 2) { line(x + 28, 432, x + 39, 432, 2.2); brush([[x + 35, 428], [x + 40, 432], [x + 35, 436]], 2); } });
brush(spline([[1146, 450], [1130, 486], [1078, 494], [1026, 486], [1010, 452]]), 2.2, { c: GREEN }); brush([[1003, 460], [1010, 450], [1019, 458]], 2.2, { c: GREEN }); for (const [x, w] of [[992, 60], [992, 44]]) line(x, 508 + (w === 44 ? 8 : 0), x + w, 508 + (w === 44 ? 8 : 0), 1.6);

/* standing desk and screens */
for (const x of [664, 890]) { fill(rect(x, 466, 14, 172), PAPER); line(x, 466, x, 638, 2.6); line(x + 14, 466, x + 14, 638, 2.6); hatch(rect(x + 8, 468, 6, 168), { a: 80, gap: 3, w: 1.2, len: [12, 36] }); shape(rect(x - 34, 636, 82, 10), { w: 2.8, smooth: false }); }
for (const x of [778, 892]) { fill([[x - 8, 424], [x + 8, 424], [x + 12, 452], [x - 12, 452]], INK); fill(rect(x - 30, 447, 60, 6), INK); }
screen([[842, 324], [944, 334], [944, 428], [842, 420]], 0, { skew: 5, chart: () => { [18, 34, 26, 48, 42, 64].forEach((h, k) => raw(`<rect x="${12 + k * 14}" y="${84 - h}" width="9" height="${h}" fill="${k % 2 ? SOFT : PAPER}"/>`)); } });
screen([[716, 318], [834, 302], [834, 430], [716, 420]], 8, { skew: -7.6, w: 94, y0: 14 });
shape(rect(620, 452, 320, 15), { w: 3.6, smooth: false }); hatch(rect(622, 459, 316, 8), { a: 0, gap: 2.8, w: 1.1, len: [40, 140] }); fill(rect(636, 446, 62, 6), INK);

bot(800, 648, 1.7);

writeFileSync(process.argv[2], document());
