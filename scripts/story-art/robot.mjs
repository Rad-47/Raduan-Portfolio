import { INK, PAPER, GREEN, SOFT, raw, fill, brush, line, shape, ring, rect, hatch } from "./pen.mjs";

/** The robot, feet at (x,y), one hand up for a fist bump. */
export function bot(x, y, k = 1) {
  raw(`<g transform="translate(${x} ${y}) scale(${k})">`);
    line(0, -92, 0, -110, 2.6); shape(ring(0, -114, 6), { c: SOFT, w: 2 });
    shape([[-20, -46], [20, -46], [24, 0], [-24, 0]], { c: PAPER, w: 2.8, smooth: false });
    hatch([[8, -45], [20, -45], [24, -1], [10, -1]], { a: 70, gap: 3.6, w: 1.2, len: [10, 30] });
    shape([[-27, -92], [27, -92], [30, -88], [30, -52], [27, -48], [-27, -48], [-30, -52], [-30, -88]], { c: PAPER, w: 3, smooth: false });
    fill(rect(-22, -84, 44, 28), INK);
    for (const d of [-10, 10]) shape(ring(d, -71, 5), { c: SOFT, w: 0 });
    fill(rect(-9, -36, 18, 16), GREEN);
    brush([[-22, -40], [-42, -68], [-51, -98]], 4, { taper: 0 }); fill(ring(-52, -103, 6), INK); brush([[22, -38], [38, -24], [35, -8]], 4, { taper: 0 });
    for (const d of [-13, 13]) shape(rect(d - 9, -2, 18, 11), { c: PAPER, w: 2.6, smooth: false });
  raw("</g>");
}
