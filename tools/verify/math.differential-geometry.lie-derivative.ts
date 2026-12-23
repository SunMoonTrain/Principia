// 独立验算 math.differential-geometry.lie-derivative 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.lie-derivative.ts
//
// 不用李导数的分量公式、基灵方程、克莱罗关系，全从「跟着流走」直接算。
// p1 让三根标杆按速度场走，看标杆之间两个箭头的长度平方和点积每年变多少。
// p2 把每小块水倒着追回去读温度，得到稍后的水温图，再对位置、时间求差商。
// p3 滑块的加速度总垂直于曲面，在三维空间里一步步积分，二分出射角，再直接找离轴最近的距离。
// p4 沿流搬动一点和两个短箭头，看它们的内积变不变；流不全有定义时只走很短一段。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type V = number[];
type Field = (p: V) => V;

function rk4(f: Field, s0: V, T: number, N: number): V {
  const h = T / N;
  let s = s0;
  const go = (k: V, c: number) => s.map((y, i) => y + c * k[i]);
  for (let m = 0; m < N; m++) {
    const k1 = f(s), k2 = f(go(k1, h / 2)), k3 = f(go(k2, h / 2)), k4 = f(go(k3, h));
    s = s.map((y, i) => y + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
  }
  return s;
}
const dot = (a: V, b: V) => a.reduce((s, x, i) => s + x * b[i], 0);
const sub = (a: V, b: V) => a.map((x, i) => x - b[i]);
const round = (x: number, k: number) => Math.round(x * 10 ** k) / 10 ** k;

/** 沙漏面上的滑块：位置 (x,y,z)。加速度 = λ n，λ 由「一直在面上」定出。F = x²+y²−cosh²z。 */
function slide(psi: number, dt = 1e-3): { through: boolean; rMin: number } {
  const z0 = -Math.acosh(3);
  // 经线方向（z 增大、朝细腰）和纬线方向的单位向量
  const m = [Math.sinh(z0), 0, 1].map((x) => x / Math.hypot(Math.sinh(z0), 1));
  const v0 = m.map((x, i) => Math.cos(psi) * x + Math.sin(psi) * [0, 1, 0][i]);
  const f: Field = ([x, y, z, vx, vy, vz]) => {
    const n = [2 * x, 2 * y, -Math.sinh(2 * z)];
    // d²F/dt² = n·a + 2vx²+2vy²−2cosh(2z)vz² = 0
    const l = -(2 * vx * vx + 2 * vy * vy - 2 * Math.cosh(2 * z) * vz * vz) / dot(n, n);
    return [vx, vy, vz, l * n[0], l * n[1], l * n[2]];
  };
  let s = [3, 0, z0, ...v0];
  let rMin = 3;
  for (let i = 0; i < 40000; i++) {
    s = rk4(f, s, dt, 1);
    rMin = Math.min(rMin, Math.hypot(s[0], s[1]));
    if (s[2] > 0) return { through: true, rMin };
    if (s[2] < z0 - 0.01) return { through: false, rMin };
  }
  return { through: false, rMin };
}

/** 流保不保持度规：几个点、几对箭头，差商推出去，比内积。 */
function preserves(X: Field, g: (p: V) => number[][], pts: V[], T: number): boolean {
  const inner = (p: V, a: V, b: V) => g(p).reduce((s, r, i) => s + a[i] * dot(r, b), 0);
  const e = 1e-4;
  const flow = (p: V) => rk4(X, p, T, 200);
  return pts.every((p) => {
    const push = (a: V) => sub(flow(p.map((x, i) => x + e * a[i])), flow(p.map((x, i) => x - e * a[i]))).map((x) => x / (2 * e));
    const q = flow(p);
    return [[1, 0], [0, 1], [1, 1]].every((a) =>
      [[1, 0], [0, 1]].every((b) => Math.abs(inner(q, push(a), push(b)) - inner(p, a, b)) < 1e-6));
  });
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.lie-derivative',
  notes: {
    p1: '标杆之间的两个箭头跟着冰走，长度平方、点积对时间求差商。',
    p2: '倒着追水块得到稍后的水温图，再求差商。',
    p3: '三维空间里直接积分；临界角二分得 19.4712…°，三位有效数字 19.5。',
    p4: '沿流推箭头，比内积。E 的流转一圈仍一致（场的分量是常数）。',
  },
  compute() {
    // ---- p1 ----
    const poles = [[0, 0], [100, 0], [0, 100]];
    const move = [[30, 4], [32, 7], [31, 3]];
    const ice: Field = ([x, y]) => move[0].map((v, i) => v + (x / 100) * (move[1][i] - v) + (y / 100) * (move[2][i] - v));
    const gram = (t: number) => {
      const [o, a, b] = poles.map((p) => rk4(ice, p, t, 4));
      const [u, w] = [sub(a, o), sub(b, o)].map((v) => v.map((x) => x / 100));
      return [dot(u, u), dot(u, w), dot(w, w)];
    };
    const p1 = sub(gram(1e-3), gram(-1e-3)).map((x) => round(x / 2e-3, 6));

    // ---- p2 ----
    const water: Field = ([x, y]) => [0.5 * x, 0.2 * x - 0.5 * y];
    const later = (t: number, p: V) => {
      const [x, y] = rk4(water, p, -t, 4); // 这块水 t 天以前在哪里
      return 18 + 0.5 * x * x - 2 * y;
    };
    const e = 1e-3;
    const grad = (t: number) => [
      (later(t, [1 + e, 3]) - later(t, [1 - e, 3])) / (2 * e),
      (later(t, [1, 3 + e]) - later(t, [1, 3 - e])) / (2 * e),
    ];
    const p2 = sub(grad(e), grad(-e)).map((x) => round(x / (2 * e), 4));

    // ---- p3 ----
    let [lo, hi] = [0.05, 1.2];
    for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (slide(m, 5e-3).through) lo = m; else hi = m; }
    const crit = ((lo + hi) / 2) * (180 / Math.PI);
    const near = slide(Math.PI / 6);
    if (near.through) throw new Error('p3：30° 不该穿过');

    // ---- p4 ----
    const flat = () => [[1, 0], [0, 1]];
    const hyp = ([, y]: V) => [[1 / y ** 2, 0], [0, 1 / y ** 2]];
    const pts = [[0.3, 1.1], [-0.7, 0.6], [1.2, 2]];
    const fields: [Field, (p: V) => number[][]][] = [
      [([x, y]) => [x, -y], flat],
      [([x, y]) => [2 - y, x - 1], flat],
      [([x, y]) => [x * x - y * y, 2 * x * y], hyp],
      [() => [0, 1], hyp],
      [() => [1, 2], flat],
    ];
    const p4 = fields.flatMap(([X, g], i) => (preserves(X, g, pts, 0.2) ? [i + 1] : []));

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: [Number(crit.toPrecision(10)), round(near.rMin, 6)] },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  if (process.argv.includes('--raw')) console.log(verification.compute());
  else process.exitCode = runVerification(verification) ? 0 : 1;
}
