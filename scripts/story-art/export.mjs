// Chapter 2: manufacturing and exports. The dock at night.
import { writeFileSync } from "node:fs";
import { INK, PAPER, GREEN, SOFT, seed, R, rr, raw, spline, fill, brush, line, shape, ring, rect, hatch, clouds, stars, moon, document } from "./pen.mjs";
import { cog, boards, wheel, tube, bicycle, palm, tower, crate, screen, neuralNet, stream } from "./scenery.mjs";
seed(57);
fill(rect(0, 0, 1200, 520), INK); stars(60, [10, 10, 1190, 220], 0.16); moon(1096, 204, 36);
clouds([[-20, 320], [110, 286], [230, 312], [350, 366], [470, 398], [640, 404], [800, 388], [910, 344], [1030, 296], [1130, 270], [1220, 290]], 530, { scale: 0.95, rows: 3 });

/* gantry crane, swinging a container out to the ship */
const white = (x0, y0, x1, y1, w = 3) => line(x0, y0, x1, y1, w, { c: PAPER, taper: 0 }), dark = (x0, y0, x1, y1, w = 3) => line(x0, y0, x1, y1, w, { taper: 0 });
for (const x of [884, 944]) { fill(rect(x, 112, 9, 380), PAPER); dark(x, 112, x, 492, 2.4); dark(x + 9, 112, x + 9, 492, 2.4); }
for (let y = 130; y < 480; y += 44) { white(892, y, 946, y + 44, 4); dark(892, y, 946, y + 44, 1.6); white(946, y, 892, y + 44, 4); dark(946, y, 892, y + 44, 1.6); }
white(548, 112, 1120, 112, 5); white(548, 134, 1120, 134, 5); for (let x = 548; x < 1110; x += 26) { white(x, 134, x + 13, 112, 2); white(x + 13, 112, x + 26, 134, 2); }
white(919, 62, 560, 112, 2.2); white(919, 62, 1110, 112, 2.2); white(919, 62, 919, 112, 4);
raw(`<g transform="translate(112 -8)">`); white(667, 142, 606, 214, 2); white(667, 142, 728, 214, 2); fill(rect(653, 132, 28, 14), PAPER);
shape(rect(598, 214, 138, 58), { c: GREEN, w: 0, smooth: false }); brush([[598, 214], [736, 214], [736, 272], [598, 272], [598, 214]], 2.6, { c: PAPER, taper: 0 }); for (let x = 608; x < 734; x += 9) line(x, 219, x, 267, 1.4, { taper: 0.1 });
fill(rect(609, 231, 116, 24), PAPER); raw(`<text x="667" y="249" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="15" letter-spacing="2" fill="${INK}">BICYCLES</text></g>`);

/* chimneys, smoking */
for (const [x, y] of [[164, 322], [252, 350]]) {
  for (const [dx, dy, r] of [[96, -70, 36], [64, -58, 34], [30, -44, 30], [8, -22, 22], [0, -4, 15]]) {
    const pts = []; for (let i = 0; i <= 60; i++) { const a = (i / 60) * 2 * Math.PI; pts.push([x + dx + r * (1 + 0.09 * Math.sin(a * 7 + dx)) * Math.cos(a), y + dy + r * 0.85 * (1 + 0.09 * Math.sin(a * 7 + dx)) * Math.sin(a)]); }
    fill(pts, PAPER); brush(pts.slice(4, 34), 1.7, { taper: 0.3 }); for (let j = 0; j < 5; j++) brush(ring(x + dx, y + dy, r * (0.82 - j * 0.13), r * (0.7 - j * 0.11), -40, 70 - j * 8), 1.2, { taper: 0.5 });
  }
  const st = [[x - 17, 420], [x - 12, y], [x + 12, y], [x + 17, 420]];
  shape(st, { c: PAPER, w: 3, smooth: false }); hatch([[x + 2, y], [x + 12, y], [x + 17, 420], [x + 3, 420]], { a: 86, gap: 3.4, w: 1.5, len: [16, 50] });
  for (const b of [14, 24]) line(x - 13, y + b, x + 13, y + b, 3.4);
  fill([[x - 13, y + 36], [x + 13, y + 36], [x + 13.6, y + 52], [x - 13.6, y + 52]], GREEN);
}
/* factory: saw-tooth roof, lit windows */
for (let i = 3; i >= 0; i--) {
  const x = -30 + i * 118, w = 118, top = 366;
  const tooth = [[x, 430], [x, top], [x + w, 426], [x + w, 430]];
  shape(tooth, { c: PAPER, w: 3.2, smooth: false });
  hatch(tooth, { a: 22, gap: 5.4, w: 1.4, len: [22, 70], tone: (a) => 0.4 + 0.6 * ((a - x) / w) });
  fill([[x + 2, top + 8], [x + 10, top + 10], [x + 10, 428], [x + 2, 428]], INK);
}
fill(rect(-10, 428, 455, 100), INK);
for (let x = 14; x < 420; x += 58) { fill(rect(x, 448, 40, 34), PAPER); line(x + 20, 448, x + 20, 482, 2.4); line(x, 465, x + 40, 465, 2.4); if (R() < 0.4) hatch(rect(x, 448, 40, 34), { a: 50, gap: 5, w: 1.2, len: [8, 24] }); }
line(445, 426, 445, 528, 3); line(-5, 428, 446, 428, 4, { c: PAPER });


stream(445, 1210, 486, 550);
const hull = [[812, 456], [1230, 456], [1230, 520], [850, 520], [826, 492]];
fill(hull, INK); brush([[812, 456], [826, 492], [850, 520]], 2.4, { c: PAPER, taper: 0.1 }); line(822, 500, 1230, 500, 2, { c: PAPER }); line(812, 454, 1230, 454, 3);
raw(`<text x="890" y="486" font-family="Georgia" font-weight="700" font-size="20" letter-spacing="6" fill="${PAPER}">BANGLADESH</text>`);
const cargo = [GREEN, PAPER, INK, PAPER, GREEN];
for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { if (r === 3 && (c < 1 || c > 3)) continue; const x = 846 + c * 56, y = 428 - r * 28, col = cargo[(r * 2 + c) % 5]; shape(rect(x, y, 54, 26), { c: col, w: 2.2, smooth: false }); for (let k = 8; k < 52; k += 7) line(x + k, y + 4, x + k, y + 22, 1.2, { c: col === INK ? PAPER : INK, taper: 0.2 }); }
shape(rect(1134, 336, 62, 120), { c: PAPER, w: 3, smooth: false }); hatch(rect(1168, 338, 28, 118), { a: 64, gap: 4, w: 1.4, len: [12, 40] }); for (const y of [350, 374]) for (let x = 1142; x < 1186; x += 15) fill(rect(x, y, 9, 11), INK);


boards(538, [600, 470]);
crate(176, 520, 128, 100, "EXPORT"); crate(30, 530, 124, 108, "EXPORT"); crate(92, 430, 122, 92);
hatch(spline([[640, 650], [720, 638], [880, 640], [910, 652], [780, 662], [660, 662]], true), { a: 3, gap: 4, w: 1.8, len: [20, 80] });
bicycle(716, 592);

writeFileSync(process.argv[2], document());
