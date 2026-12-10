// Chapter 1: the engineering student, by the river in Dhaka.
import { writeFileSync } from "node:fs";
import { INK, PAPER, GREEN, SOFT, seed, R, rr, raw, spline, fill, brush, line, shape, ring, rect, hatch, clouds, stars, moon, document } from "./pen.mjs";
import { cog, boards, wheel, tube, bicycle, palm, tower, crate, screen, neuralNet, stream } from "./scenery.mjs";
seed(91);
fill(rect(0, 0, 1200, 470), INK); stars(60, [10, 10, 1190, 260], 0.16);

/* a gear for a sun */
const C = [318, 128], gear = cog(...C, 76, 14, 14);
fill(gear, PAPER); hatch(gear, { a: 0, gap: 5, w: 1.6, len: [30, 110], tone: (x, y) => Math.max(0, (y - 112) / 90), skip: 0 });
brush(ring(...C, 63, 63, 150, 400), 1.8, { taper: 0.3 }); fill(ring(...C, 32), INK); fill(ring(...C, 27), PAPER); fill(ring(...C, 12), INK);
for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * Math.PI; fill(ring(C[0] + 47 * Math.cos(a), C[1] + 47 * Math.sin(a), 7.5), INK); }

clouds([[-20, 344], [110, 312], [250, 338], [390, 372], [540, 388], [700, 380], [850, 352], [980, 318], [1090, 300], [1220, 326]], 450, { scale: 0.85, rows: 2 });

/* the far bank: a domed palace, palms */
palm(392, 428, 118, -14, 0.8); palm(884, 430, 150, 22, 0.95); palm(962, 430, 112, -16, 0.8); palm(1120, 430, 138, 18, 0.9);
shape(rect(66, 350, 268, 78), { w: 3, smooth: false }); shape(rect(160, 318, 80, 110), { w: 3, smooth: false });
hatch(rect(204, 320, 36, 106), { a: 66, gap: 4.6, w: 1.4, len: [12, 40] }); hatch(rect(292, 352, 42, 76), { a: 66, gap: 4.6, w: 1.4, len: [12, 36] });
for (let x = 80; x < 322; x += 27) if (x < 150 || x > 238) fill([...ring(x + 8, 388, 8, 10, 180, 360), [x + 16, 426], [x, 426]], INK);
for (const x of [172, 194, 216]) fill([...ring(x + 6, 352, 6.5, 9, 180, 360), [x + 12, 384], [x, 384]], INK);
fill([...ring(200, 406, 15, 14, 180, 360), [215, 428], [185, 428]], INK);
line(62, 350, 338, 350, 4); line(156, 318, 244, 318, 4);
const dome = spline([[166, 316], [158, 290], [170, 262], [200, 242], [230, 262], [242, 290], [234, 316]]); fill(dome, PAPER); brush(dome, 3); hatch(spline([[206, 246], [230, 262], [242, 290], [234, 314], [210, 314]], true), { a: 74, gap: 4.4, w: 1.5, len: [14, 40] }); line(200, 242, 200, 220, 3, { c: PAPER }); fill(ring(200, 216, 5), PAPER);
fill(rect(-5, 426, 1210, 8), INK);

/* river and country boats */
stream(-10, 1210, 434, 548);
function boat(x, y, k) {
  raw(`<g transform="translate(${x} ${y}) scale(${k})">`);
  const pole = [[86, -74], [112, 34]]; brush(pole, 3.4, { taper: 0.05 });
  fill(spline([[66, -6], [66, -34], [72, -54], [82, -56], [86, -36], [92, -8]], true), INK); fill(ring(78, -64, 8), INK); brush([[76, -48], [92, -50], [96, -34]], 5, { taper: 0.1 });
  const top = spline([[-54, -2], [-48, -34], [-10, -48], [28, -38], [38, -2]]); fill(top, PAPER); brush(top, 3); hatch(top, { a: 88, gap: 6, w: 1.6, len: [20, 50] }); hatch(top, { a: 8, gap: 8, w: 1.1, len: [14, 40] });
  const hull = spline([[-132, -34], [-92, -8], [0, 4], [92, -8], [132, -40], [108, 10], [60, 24], [-60, 24], [-108, 12]], true); fill(hull, INK); brush(spline([[-124, -30], [-88, -6], [0, 8], [90, -5], [124, -34]]), 2, { c: PAPER, taper: 0.3 });
  raw("</g>");
  for (let i = 0; i < 4; i++) line(x - 90 * k + i * 30, y + (30 + i * 4) * k, x + (30 + i * 18) * k, y + (30 + i * 4) * k, 1.8, { taper: 0.45 });
}
boat(404, 464, 0.5); boat(720, 486, 0.82);

boards(548, [600, 430]);

/* rickshaw */
hatch(spline([[800, 640], [960, 632], [1150, 638], [1140, 652], [960, 656], [810, 652]], true), { a: 3, gap: 4, w: 1.8, len: [20, 80] });
const ra = [884, 586], rf = [1096, 586];
wheel(...ra, 54); wheel(...rf, 54);
for (const [a, b] of [[[950, 556], [1010, 590]], [[1010, 590], [1058, 512]], [[946, 522], [1056, 514]], [[988, 500], [1010, 590]], [[1056, 500], rf]]) tube(a, b, 6);
brush(ring(1010, 590, 14), 3.4, { taper: 0 }); line(1010, 590, 1026, 610, 4.4); line(890, 590, 1006, 602, 1.6);
fill(spline([[964, 494], [988, 488], [1012, 492], [1006, 500], [984, 502], [968, 501]], true), INK); brush(spline([[1056, 504], [1052, 482], [1034, 472], [1018, 476]]), 5, { taper: 0 });
const tub = [[826, 486], [838, 560], [928, 568], [962, 548], [954, 516], [908, 512], [892, 486]]; const tq = spline(tub, true); fill(tq, GREEN); brush(tq, 3.8, { taper: 0.02 });
for (let x = 848; x < 944; x += 22) fill([[x, 536], [x + 8, 528], [x + 16, 536], [x + 8, 544]], PAPER);
const hood = spline([[824, 492], [806, 436], [828, 392], [878, 376], [928, 390], [944, 418], [912, 424], [890, 448], [880, 490]]); fill(hood, PAPER); brush(hood, 4); for (const f of [[[812, 428], [852, 434], [884, 462]], [[826, 398], [872, 408], [898, 436]], [[866, 380], [900, 396], [914, 422]]]) brush(spline(f), 2.6); hatch(hood, { a: 62, gap: 5.6, w: 1.7, len: [12, 34], tone: (x, y) => (900 - x) / 80 });
for (let x = 832; x < 890; x += 9) brush([[x, 492], [x + 2, 506]], 2.6, { taper: 0.3, c: PAPER });
brush(ring(884, 586, 64, 64, 196, 330), 5, { taper: 0.05 });


writeFileSync(process.argv[2], document());
