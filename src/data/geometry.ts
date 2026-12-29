type Box = { x: number; y: number; w: number; h: number };
type Size = { w: number; h: number };
const pct = (v: number, of: number) => `${+((v / of) * 100).toFixed(3)}%`;

/** Position and size as a share of the composition, one set of custom properties per layout. */
export const boxStyle = (sets: Record<string, [Box, Size]>) =>
  Object.entries(sets)
    .map(([k, [b, of]]) => `--x-${k}:${pct(b.x, of.w)};--y-${k}:${pct(b.y, of.h)};--w-${k}:${pct(b.w, of.w)};--h-${k}:${pct(b.h, of.h)};`)
    .join('');

/** The scale line: it winds across four rows, marked from 0 at the start to 100 at the end. */
export function valueLine(W: number, pitch: number, r: number, label: boolean) {
  const e = 8, L = e, R = W - e, q = Math.PI / 2;
  type Seg = { len: number; at: (t: number) => [number, number, number] };
  const seg: Seg[] = [];
  const line = (x1: number, y1: number, x2: number, y2: number) =>
    seg.push({ len: Math.hypot(x2 - x1, y2 - y1), at: (t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, Math.atan2(y2 - y1, x2 - x1)] });
  const arc = (cx: number, cy: number, a0: number, a1: number) =>
    seg.push({ len: Math.abs(a1 - a0) * r, at: (t) => { const a = a0 + (a1 - a0) * t; return [cx + r * Math.cos(a), cy + r * Math.sin(a), a + (a1 > a0 ? 1 : -1) * q]; } });
  for (let i = 0; i < 4; i++) {
    const y = e + i * pitch, right = i % 2 === 0;
    line(i === 0 ? 0 : right ? L + r : R - r, y, i === 3 ? 0 : right ? R - r : L + r, y);
    if (i === 3) break;
    if (right) { arc(R - r, y + r, -q, 0); line(R, y + r, R, y + pitch - r); arc(R - r, y + pitch - r, 0, q); }
    else { arc(L + r, y + r, -q, -2 * q); line(L, y + r, L, y + pitch - r); arc(L + r, y + pitch - r, 2 * q, q); }
  }
  const total = seg.reduce((a, s) => a + s.len, 0);
  const at = (d: number) => {
    for (const s of seg) { if (d <= s.len + 0.01) return s.at(Math.min(1, d / s.len)); d -= s.len; }
    return seg[seg.length - 1].at(1);
  };
  const f = (v: number) => v.toFixed(1);
  let path = '', fine = '', tens = '';
  const n = Math.round(total / 6);
  for (let i = 0; i <= n; i++) { const a = at((total * i) / n); path += `${i ? 'L' : 'M'}${f(a[0])} ${f(a[1])}`; }
  const marks: { n: number; x: number; y: number }[] = [];
  for (let i = 0; i <= 100; i++) {
    const a = at((total * i) / 100), ten = i % 10 === 0, k = ten ? 7 : 3.5;
    const x = -Math.sin(a[2]) * k, y = Math.cos(a[2]) * k;
    const s = `M${f(a[0] - x)} ${f(a[1] - y)}L${f(a[0] + x)} ${f(a[1] + y)}`;
    if (ten) tens += s; else fine += s;
    if (label && ten && i > 0 && i < 100) {
      const flat = Math.abs(Math.cos(a[2])) > 0.7;
      marks.push({ n: i, x: flat ? a[0] : a[0] > W / 2 ? a[0] - 25 : a[0] + 25, y: flat ? a[1] + 23 : a[1] + 4.5 });
    }
  }
  return { path, fine, tens, marks, height: 3 * pitch + 2 * e };
}
