// A small pen-and-ink kit that writes SVG: brush lines that swell and taper,
// hatching clipped to a shape, engraved cumulus. Canvas is 1200 x 675.
export const INK = "#181510", PAPER = "#fdfbf7", GREEN = "#1a6b47", SOFT = "#63b98e", MID = "#e9e4da";

let s = 11;
export const seed = (n) => { s = n; };
export const R = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
export const rr = (a, b) => a + (b - a) * R();
const hash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
export const noise = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return (hash(i) * (1 - u) + hash(i + 1) * u) * 2 - 1; };

export const out = [];
export const raw = (t) => out.push(t);
const P = (pts) => "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L");

/** Smooth curve through points. */
export function spline(pts, closed = false, n = 12) {
  const m = pts.length, at = (i) => (closed ? pts[(i + m) % m] : pts[Math.min(m - 1, Math.max(0, i))]);
  const o = [];
  for (let i = 0; i < (closed ? m : m - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)));
    }
  }
  o.push(closed ? o[0] : pts[m - 1]);
  return o;
}
export function dense(pts, step = 3) {
  const o = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0), k = Math.max(1, Math.round(d / step));
    for (let j = 1; j <= k; j++) o.push([x0 + ((x1 - x0) * j) / k, y0 + ((y1 - y0) * j) / k]);
  }
  return o;
}
export const fill = (pts, c = PAPER, extra = "") => raw(`<path d="${P(pts)}Z" fill="${c}" ${extra}/>`);

/** One pen stroke: swells, tapers at the ends, trembles slightly. */
export function brush(pts, w = 3, { taper = 0.16, vary = 0.32, wob = 0.55, c = INK, o = 1 } = {}) {
  const q = dense(pts), n = q.length; if (n < 2) return;
  const ph = rr(0, 900), L = [], K = [];
  for (let i = 0; i < n; i++) {
    const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    const nx = -dy / l, ny = dx / l, t = i / (n - 1);
    const tp = taper ? Math.min(1, Math.min(t, 1 - t) / taper) ** 0.65 : 1;
    const hw = (w / 2) * (1 + vary * noise(ph + i * 0.055)) * Math.max(0.1, tp), off = wob * noise(ph + 400 + i * 0.07);
    L.push([q[i][0] + nx * (hw + off), q[i][1] + ny * (hw + off)]);
    K.push([q[i][0] - nx * (hw - off), q[i][1] - ny * (hw - off)]);
  }
  raw(`<path d="${P(L.concat(K.reverse()))}Z" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`);
}
export const line = (x0, y0, x1, y1, w = 2.4, opt) => brush([[x0, y0], [x1, y1]], w, { taper: 0.08, ...opt });
/** Filled shape with an inked outline. */
export function shape(pts, { c = PAPER, w = 3, smooth = true, closed = true, ...opt } = {}) {
  const q = smooth ? spline(pts, closed) : closed ? [...pts, pts[0]] : pts;
  if (c) fill(q, c);
  if (w) brush(q, w, { taper: 0.02, ...opt });
  return q;
}
export const ring = (cx, cy, rx, ry = rx, a0 = 0, a1 = 360) => { const o = [], k = Math.max(16, Math.round(Math.abs(a1 - a0) / 5)); for (let i = 0; i <= k; i++) { const a = ((a0 + ((a1 - a0) * i) / k) * Math.PI) / 180; o.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return o; };
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** Pen hatching inside a polygon. tone(x,y) 0..1 thins strokes out. */
export function hatch(poly, { a = 45, gap = 6, w = 1.5, len = [26, 80], tone, c = INK, skip = 0.06, o = 1 } = {}) {
  const r = (-a * Math.PI) / 180, co = Math.cos(r), si = Math.sin(r);
  const rot = ([x, y]) => [x * co - y * si, x * si + y * co], un = ([x, y]) => [x * co + y * si, -x * si + y * co];
  const q = poly.map(rot), ys = q.map((p) => p[1]), y1 = Math.max(...ys);
  for (let y = Math.min(...ys) + gap * 0.5; y < y1; y += gap * rr(0.8, 1.2)) {
    const xs = [];
    for (let i = 0; i < q.length; i++) { const [ax, ay] = q[i], [bx, by] = q[(i + 1) % q.length]; if (ay > y !== by > y) xs.push(ax + ((y - ay) / (by - ay)) * (bx - ax)); }
    xs.sort((m, n) => m - n);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      let x = xs[i];
      while (x < xs[i + 1] - 2) {
        const e = Math.min(xs[i + 1], x + rr(len[0], len[1])), mid = un([(x + e) / 2, y]), t = tone ? tone(mid[0], mid[1]) : 1;
        if (R() > skip && R() < t * 1.15) brush([un([x, y]), un([e, y + rr(-0.6, 0.6)])], w * (0.55 + 0.55 * Math.min(1, t)), { taper: 0.35, wob: 0.35, c, o });
        x = e + rr(1, 6);
      }
    }
  }
}

/** One cumulus lobe: scalloped top line, shaded with arcs on its right. */
function puff(x, y, r, lw = 2.4, shade = 1, inner = false) {
  const m = Math.max(3, Math.round(r / 9)), a0 = rr(168, 190), a1 = rr(352, 378), top = [];
  for (let i = 0; i < m; i++) for (let k = 0; k <= 7; k++) {
    const u = k / 7, a = ((a0 + ((a1 - a0) * (i + u)) / m) * Math.PI) / 180, q = r * (1 + 0.12 * Math.sin(Math.PI * u) * (0.6 + 0.8 * hash(x + i)));
    top.push([x + q * Math.cos(a), y + q * 0.9 * Math.sin(a)]);
  }
  fill([...top, ...ring(x, y, r, r * 0.8, 10, 170)], PAPER);
  const cut = Math.round(top.length * rr(0.42, 0.62));
  if (inner) brush(top.slice(Math.round(top.length * 0.1), Math.round(top.length * 0.86)), lw * 0.62, { taper: 0.35 });
  else { brush(top.slice(0, cut), lw, { taper: 0.22 }); brush(top.slice(Math.max(0, cut - 4)), lw * 1.05, { taper: 0.22 }); }
  const k = Math.round(Math.max(2, r / (inner ? 7 : 5.4)) * shade);
  for (let j = 0; j < k; j++) {
    const q = r * (0.93 - (0.62 * j) / k), b0 = rr(-52, -30) + j * 3, b1 = b0 + rr(38, 78) * (1 - 0.45 * (j / k));
    brush(ring(x, y, q, q * 0.92, b0, b1), rr(0.8, 1.35), { taper: 0.5, wob: 0.4 });
  }
}
/** A bank of cloud: ridge is its skyline, solid paper down to `base`. */
export function clouds(ridge, base, { scale = 1, rows = 3, lw = 2.4, shade = 1 } = {}) {
  const top = dense(spline(ridge), 4), x0 = top[0][0], x1 = top.at(-1)[0];
  fill([...top, [x1, base], [x0, base]], PAPER);
  const all = [];
  const yAt = (x) => top.reduce((b, p) => (Math.abs(p[0] - x) < Math.abs(b[0] - x) ? p : b))[1];
  for (let row = 0; row < rows; row++) {
    for (let x = x0 - 10; x < x1 + 10; ) {
      const r = rr(30, 62) * scale * (1 + row * 0.22), y = yAt(x) + r * 0.62 + row * 62 * scale + rr(-12, 12);
      if (y - r < base && (row === 0 || R() < 0.72)) {
        all.push([x, y, r, row]);
        if (row < 1) for (let k = 0; k < (row ? 2 : 3); k++) { const a = (rr(-165, -15) * Math.PI) / 180, q = r * rr(0.32, 0.58); all.push([x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.78, q, row]); }
      }
      x += r * (row ? 1.5 : 1.02);
    }
  }
  all.sort((p, q) => p[1] + p[2] * 0.25 - (q[1] + q[2] * 0.25));
  for (const [x, y, r, row] of all) puff(x, y, r, lw * (0.65 + r / 130), shade, row > 0);
}
export const stars = (n, box, bright = 0.2) => { for (let i = 0; i < n; i++) { const x = rr(box[0], box[2]), y = rr(box[1], box[3]); if (R() < bright) { const q = rr(4, 7); line(x - q, y, x + q, y, 1.5, { c: PAPER, taper: 0.5 }); line(x, y - q, x, y + q, 1.5, { c: PAPER, taper: 0.5 }); } else raw(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr(0.6, 1.4).toFixed(1)}" fill="${PAPER}"/>`); } };
export function moon(x, y, r) {
  shape(ring(x, y, r), { c: PAPER, w: 0 });
  for (const [dx, dy, q] of [[-0.3, -0.35, 0.2], [0.34, 0.1, 0.15], [-0.12, 0.38, 0.12], [0.1, -0.5, 0.09], [-0.52, 0.15, 0.1]]) brush(ring(x + dx * r, y + dy * r, q * r, q * r * 0.85, 120, 420), 1.6);
  for (let j = 0; j < 9; j++) brush(ring(x, y, r * (0.96 - j * 0.06), r * (0.96 - j * 0.06), -10 + j * 4, 78 - j * 4), 1.3, { taper: 0.45 });
}
export const document = (body = out) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="2400" height="1350"><rect width="1200" height="675" fill="${PAPER}"/>${body.join("")}</svg>`;
