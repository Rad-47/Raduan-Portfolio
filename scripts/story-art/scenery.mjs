// Scenery used in more than one chapter.
import { INK, PAPER, GREEN, SOFT, R, rr, raw, spline, fill, brush, line, shape, ring, rect, hatch } from "./pen.mjs";

export const cog = (cx, cy, r, n, depth) => { const o = []; for (let i = 0; i < n; i++) for (const [u, k] of [[0.06, 0], [0.16, 1], [0.44, 1], [0.54, 0]]) { const a = ((i + u) / n) * 2 * Math.PI - 0.1; o.push([cx + (r + k * depth) * Math.cos(a), cy + (r + k * depth) * Math.sin(a)]); } return o; };

/** A floor of boards running to a vanishing point, y0 down to the frame. */
export function boards(y0, vp, gap = 120) {
  fill(rect(-10, y0, 1220, 690 - y0), PAPER); line(-5, y0, 1205, y0, 4.4); hatch(rect(0, y0 + 2, 1200, 12), { a: 0, gap: 3.4, w: 1.6, len: [40, 160] });
  const t = (y0 + 7 - vp[1]) / (690 - vp[1]);
  for (let x = -1300; x <= 2500; x += gap) line(vp[0] + (x - vp[0]) * t, y0 + 7, x, 690, 1.8, { taper: 0.05 });
  for (let y = y0 + 24, k = 1; y < 676; y += 18 + k++ * 7) for (let x = rr(-60, 0); x < 1200; ) { const L = rr(50, 180); if (R() < 0.7) line(x, y + rr(-1, 1), x + L, y + rr(-1, 1), 1.4, { taper: 0.4 }); x += L + rr(8, 50); }
}
export function wheel(x, y, r) {
  for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * Math.PI; line(x, y, x + (r - 5) * Math.cos(a), y + (r - 5) * Math.sin(a), 1.2, { taper: 0 }); }
  brush(ring(x, y, r), 6, { taper: 0, vary: 0.1 }); brush(ring(x, y, r - 6), 1.6, { taper: 0 }); fill(ring(x, y, 6), INK);
}
export const tube = (a, b, w = 5.6) => { line(...a, ...b, w + 4, { taper: 0, vary: 0.05 }); line(...a, ...b, w, { taper: 0, vary: 0.05, c: GREEN, wob: 0.2 }); };
export function bicycle(x, y) {
  const A = [x, y], B = [x + 144, y], seat = [x + 40, y - 78], head = [x + 112, y - 82], bb = [x + 62, y + 4];
  wheel(...A, 56); wheel(...B, 56);
  for (const [a, b] of [[A, seat], [A, bb], [seat, bb], [[seat[0] + 3, seat[1] + 10], head], [bb, [head[0] + 3, head[1] + 12]], [[head[0] - 2, head[1] - 12], B]]) tube(a, b);
  line(...seat, seat[0] - 4, seat[1] - 18, 5); fill(spline([[x + 12, y - 100], [x + 38, y - 106], [x + 62, y - 102], [x + 58, y - 94], [x + 36, y - 92], [x + 16, y - 93]], true), INK);
  brush(spline([[head[0] - 2, head[1] - 12], [head[0] - 6, head[1] - 32], [head[0] + 14, head[1] - 40], [head[0] + 32, head[1] - 34]]), 5, { taper: 0 });
  brush(ring(...bb, 15), 3.4, { taper: 0 }); line(...bb, bb[0] + 18, bb[1] + 20, 4.4); line(bb[0] + 11, bb[1] + 22, bb[0] + 27, bb[1] + 19, 4.4);
  line(x + 8, y - 4, bb[0] - 4, bb[1] + 12, 1.6); line(x + 8, y + 4, bb[0] - 4, bb[1] - 12, 1.6);
}
/** Coconut palm: leaflets get a paper halo so they read on sky and cloud. */
export function palm(x, y, h, lean = 20, k = 1) {
  const cx = x + lean, cy = y - h, trunk = spline([[x, y], [x + lean * 0.15, y - h * 0.45], [cx, cy]]);
  brush(trunk, 15 * k, { taper: 0, vary: 0.05 }); brush(trunk, 9 * k, { taper: 0, vary: 0.05, c: PAPER });
  for (let i = 4; i < trunk.length - 1; i += 2) { const [a, b] = trunk[i]; brush([[a - 5 * k, b + 2], [a + 5 * k, b - 1]], 1.6 * k, { taper: 0.3 }); }
  for (const deg of [-172, -148, -122, -92, -60, -34, -8, 14, 166]) {
    const a = (deg * Math.PI) / 180, L = 74 * k * rr(0.85, 1.1), spine = []; for (let i = 0; i <= 14; i++) { const t = i / 14; spine.push([cx + L * Math.cos(a) * t, cy + L * Math.sin(a) * t + L * 0.62 * t * t]); }
    const leaf = []; for (let i = 2; i <= 14; i++) { const [px, py] = spine[i], t = i / 14, l = (9 + 18 * Math.sin(Math.PI * Math.min(1, t * 0.95))) * k; for (const d of [-1, 1]) leaf.push([[px, py], [px + Math.cos(a) * l * 0.5 + d * Math.sin(a) * l * 0.5, py + l * 0.85]]); }
    brush(spine, 6 * k, { c: PAPER, taper: 0.3 }); leaf.forEach((q) => brush(q, 4.6 * k, { c: PAPER, taper: 0.4 })); brush(spine, 2.6 * k, { taper: 0.3 }); leaf.forEach((q) => brush(q, 2.1 * k, { taper: 0.45 }));
  }
  for (const [dx, dy] of [[-6, 6], [5, 7], [0, 11]]) fill(ring(cx + dx * k, cy + dy * k, 5 * k), INK);
}
export function tower(x, w, y, base, dark, snow) {
  const h = base - y;
  shape(rect(x, y, w, h), { c: dark ? INK : PAPER, w: 2.2, smooth: false });
  if (!dark) hatch(rect(x + w * 0.62, y + 2, w * 0.38, h), { a: 62, gap: 4.6, w: 1.3, len: [10, 30] });
  const cols = Math.max(2, Math.floor(w / 11));
  for (let r = y + 10; r < base - 6; r += 11) for (let c = 0; c < cols; c++) if (R() < (dark ? 0.5 : 0.62) && (dark || c < cols * 0.62)) raw(`<rect x="${(x + 5 + (c * (w - 8)) / cols).toFixed(1)}" y="${r.toFixed(1)}" width="4.6" height="5.4" fill="${dark ? PAPER : INK}"/>`);
  if (snow) { const q = spline([[x - 3, y + 3], [x + w * 0.2, y - 5], [x + w * 0.55, y - 3], [x + w * 0.8, y - 6], [x + w + 3, y + 3]]); fill(q, PAPER); brush(q, 1.8); }
}
export function crate(x, y, w, h, word) {
  const d = 26, f = rect(x, y, w, h), side = [[x + w, y], [x + w + d, y - 15], [x + w + d, y + h - 15], [x + w, y + h]], lid = [[x, y], [x + d, y - 15], [x + w + d, y - 15], [x + w, y]];
  shape(side, { w: 2.6, smooth: false }); hatch(side, { a: 72, gap: 3.4, w: 1.9, len: [20, 60], skip: 0 }); shape(lid, { w: 2.6, smooth: false }); shape(f, { w: 3.2, smooth: false });
  for (const k of [0.33, 0.67]) line(x + 2, y + h * k, x + w - 2, y + h * k, 1.6);
  for (const a of [x, x + w - 13]) { fill(rect(a, y, 13, h), PAPER); line(a, y, a, y + h, 2.4); line(a + 13, y, a + 13, y + h, 2.4); }
  hatch(f, { a: 4, gap: 9, w: 1, len: [10, 40], tone: () => 0.35 });
  if (word) { fill(rect(x + w / 2 - 44, y + h / 2 - 13, 88, 25), PAPER); raw(`<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="17" letter-spacing="1.5" fill="${INK}">${word}</text>`); }
}
/** A screen turned three-quarters to us, with code on it. */
export function screen(q, rows, { skew = -7, x0 = 12, y0 = 14, w = 110, chart } = {}) {
  shape(q.map(([x, y], k) => [x + [-6, 6, 6, -6][k], y + [-6, -6, 8, 8][k]]), { w: 3.2, smooth: false }); fill(q, INK);
  raw(`<g transform="translate(${q[0][0]} ${q[0][1]}) skewY(${skew})">`);
  if (chart) chart(); else for (let r = 0; r < rows; r++) { let a = x0 + [0, 10, 20, 30, 20, 10, 0][r % 7]; const e = x0 + w * rr(0.6, 1); while (a < e - 6) { const b = Math.min(rr(10, 32), e - a); raw(`<rect x="${a.toFixed(0)}" y="${y0 + r * 11.5}" width="${b.toFixed(0)}" height="4.4" rx="2" fill="${R() < 0.55 ? SOFT : PAPER}"/>`); a += b + 5; } }
  raw("</g>");
}
export function neuralNet() {
  const layers = [[[432, 186], [410, 250], [446, 300]], [[512, 148], [506, 222], [530, 288]], [[604, 168], [612, 240]], [[700, 146], [708, 218], [690, 286]], [[788, 182], [806, 246], [772, 300]]];
  for (let i = 0; i + 1 < layers.length; i++) for (const a of layers[i]) for (const b of layers[i + 1]) { const hot = R() < 0.34; raw(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${hot ? SOFT : PAPER}" stroke-width="${hot ? 2 : 1}" opacity="${hot ? 0.95 : 0.42}"/>`); }
  layers.forEach((L, i) => L.forEach(([x, y], j) => { const hot = (i + j) % 2 === 0; fill(ring(x, y, 13), INK); if (hot) raw(`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${SOFT}" stroke-width="1.4" opacity=".7"/>`); fill(ring(x, y, hot ? 7 : 5), hot ? SOFT : PAPER); if (hot) { line(x - 20, y, x + 20, y, 1.6, { c: SOFT, taper: 0.5 }); line(x, y - 20, x, y + 20, 1.6, { c: SOFT, taper: 0.5 }); } }));
}
export function stream(x0, x1, y0, y1, gap = 5) { fill(rect(x0, y0, x1 - x0, y1 - y0), PAPER); for (let y = y0 + 7; y < y1; y += gap) for (let x = x0 + rr(0, 40); x < x1; ) { const L = rr(14, 66); if (R() < 0.6) brush([[x, y], [x + L / 2, y - rr(0, 2)], [x + L, y]], rr(1, 2), { taper: 0.45 }); x += L + rr(6, 34); } }
