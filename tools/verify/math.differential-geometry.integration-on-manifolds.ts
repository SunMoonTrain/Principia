// 独立验算 math.differential-geometry.integration-on-manifolds 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.integration-on-manifolds.ts
//
// p1 不用经纬度的 √g：把球面沿纬线切成许多窄圈，每圈当作圆台的侧面，水量、面积各自累加。
// p2 每一类拿具体的流形去试：转移行列式用差商算，沿重叠处的各片核对能不能给各张卡配上一致的正负号；
//    曲面则让法向量沿闭合曲线连续地走一圈，看回来时有没有反向。
// p3 不用「平均宽度」的公式：长方形放在随便取的位置和朝向，逐个方向量投影、逐条射线截弦。
// p4 不用给出的度量：把三维球面放进 R⁴，用差商求三条边，体积取格拉姆行列式的平方根，再逐层加。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type V3 = [number, number, number];
const cross = (a: number[], b: number[]): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);

/** 平面映射在一点的雅可比行列式（中心差商）。 */
function jacobian(F: (x: number, y: number) => number[], x: number, y: number): number {
  const h = 1e-5;
  const a = F(x + h, y).map((v, i) => (v - F(x - h, y)[i]) / (2 * h));
  const b = F(x, y + h).map((v, i) => (v - F(x, y - h)[i]) / (2 * h));
  return a[0] * b[1] - a[1] * b[0];
}

/** 两张连成一片的卡、重叠处若干片：能不能给第二张卡配一个正负号，使各片上都为正。 */
function twoChartsOrientable(F: (x: number, y: number) => number[], pieces: number[][][]): boolean {
  const signs = pieces.map((pts) => pts.map(([x, y]) => Math.sign(jacobian(F, x, y))));
  return [1, -1].some((e) => signs.every((piece) => piece.every((s) => s * e > 0)));
}

/** 参数曲面的法向量沿中线 v=0 走一整圈（u 从 0 到 2π）连续地变，回来时同向吗。 */
function normalReturns(r: (u: number, v: number) => number[]): boolean {
  const h = 1e-5;
  const normal = (u: number) => {
    const ru = r(u + h, 0).map((x, i) => x - r(u - h, 0)[i]);
    const rv = r(u, h).map((x, i) => x - r(u, -h)[i]);
    const n = cross(ru, rv);
    const L = Math.hypot(...n);
    return n.map((x) => x / L);
  };
  const start = normal(0);
  let n = start;
  const N = 2000;
  for (let k = 1; k <= N; k++) {
    let next = normal((2 * Math.PI * k) / N);
    if (dot(next, n) < 0) next = next.map((x) => -x); // 挑离刚才那支近的一支
    n = next;
  }
  return dot(n, start) > 0;
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.integration-on-manifolds',
  notes: {
    p1: '20 万个窄圈。未舍入 0.94。不按面积加权、直接对纬度平均得 0.75，容差分得开。',
    p2: 'A 的反例是莫比乌斯带（去掉边）；E 的反例是全体直线的两张卡，同一类里圆柱面可以。B 用球面的两张球极投影、C 用环面、D 用圆柱面的一片核对，真正的理由：B 只有一片时行列式不变号；C 有连续的单位法向量 ∇f/|∇f|；D 把卡限制下来。',
    p3: '长方形取两种位置和朝向，得到同样的数。未舍入 0.222817、2.692794。',
    p4: 'R⁴ 里的格拉姆行列式。未舍入 0.195501。漏掉 sin²χ、按 χ 平均得 0.333。',
  },
  compute() {
    // ---- p1 ----
    let [water, ground] = [0, 0];
    const N1 = 200000;
    for (let k = 0; k < N1; k++) {
      const a = -Math.PI / 2 + (Math.PI * k) / N1;
      const b = a + Math.PI / N1;
      const slant = Math.hypot(Math.cos(b) - Math.cos(a), Math.sin(b) - Math.sin(a));
      const area = Math.PI * (Math.cos(a) + Math.cos(b)) * slant;
      const c = Math.cos((a + b) / 2);
      water += area * (0.3 + 1.2 * c ** 4);
      ground += area;
    }

    // ---- p2 ----
    const mobius = (u: number, v: number) => [
      (2 + v * Math.cos(u / 2)) * Math.cos(u),
      (2 + v * Math.cos(u / 2)) * Math.sin(u),
      v * Math.sin(u / 2),
    ];
    const torus = (u: number, v: number) => [
      (2 + Math.cos(v)) * Math.cos(u),
      (2 + Math.cos(v)) * Math.sin(u),
      Math.sin(v),
    ];
    const cylinder = (u: number, v: number) => [Math.cos(u), Math.sin(u), v];
    const ring: number[][] = [];
    for (let k = 0; k < 24; k++)
      for (const r of [0.3, 1, 2.5]) ring.push([r * Math.cos((k * Math.PI) / 12 + 0.1), r * Math.sin((k * Math.PI) / 12 + 0.1)]);
    const inversion = (x: number, y: number) => [x / (x * x + y * y), y / (x * x + y * y)];
    const right = [0.2, 1, 3].flatMap((m) => [-2, 0, 1].map((b) => [m, b]));
    const left = right.map(([m, b]) => [-m, b]);
    const lines = (m: number, b: number) => [1 / m, -b / m];
    // 圆柱面：第一张卡转角 u 在 (0, 2π)，第二张在 (−π, π)；重叠处两片，换算是不变和减 2π
    const wrap = (u: number, z: number) => [u < Math.PI ? u : u - 2 * Math.PI, z];
    const cyl = [
      [[0.5, 0], [2, 1]],
      [[4, 0], [6, -1]],
    ];
    const p2: number[] = [];
    if (normalReturns(mobius)) p2.push(1);
    if (twoChartsOrientable(inversion, [ring])) p2.push(2);
    if (normalReturns(torus)) p2.push(3);
    if (normalReturns(cylinder)) p2.push(4);
    if (twoChartsOrientable(wrap, cyl) && twoChartsOrientable(lines, [right, left])) p2.push(5);

    // ---- p3 ----
    const scan = (cx: number, cy: number, tilt: number) => {
      const corners = [[1.5, 2], [-1.5, 2], [-1.5, -2], [1.5, -2]].map(([x, y]) => [
        cx + x * Math.cos(tilt) - y * Math.sin(tilt),
        cy + x * Math.sin(tilt) + y * Math.cos(tilt),
      ]);
      /** 直线 x cosθ + y sinθ = ρ 在长方形里的那一段有多长。 */
      const chord = (t: number, rho: number) => {
        // 换到长方形自己的坐标里截
        const r = rho - cx * Math.cos(t) - cy * Math.sin(t);
        const [c, s] = [Math.cos(t - tilt), Math.sin(t - tilt)];
        let [lo, hi] = [-Infinity, Infinity];
        for (const [p, d, half] of [[r * c, -s, 1.5], [r * s, c, 2]]) {
          const [a, b] = [(-half - p) / d, (half - p) / d];
          lo = Math.max(lo, Math.min(a, b));
          hi = Math.min(hi, Math.max(a, b));
        }
        return Math.max(0, hi - lo);
      };
      const N = 20000;
      let [hit, total] = [0, 0];
      for (let k = 0; k < N; k++) {
        const t = (Math.PI * (k + 0.5)) / N;
        const shadow = corners.map(([x, y]) => x * Math.cos(t) + y * Math.sin(t)).sort((a, b) => a - b);
        hit += shadow[3] - shadow[0];
        // 弦长在相邻两个角的投影之间是 ρ 的一次函数，梯形法准确
        for (let j = 0; j < 3; j++)
          total += ((chord(t, shadow[j]) + chord(t, shadow[j + 1])) / 2) * (shadow[j + 1] - shadow[j]);
      }
      return [hit / N / 20, total / hit];
    };
    const first = scan(2.3, -1.7, 0.41);
    const second = scan(-5, 3, 1.13);
    if (first.some((x, i) => Math.abs(x - second[i]) > 1e-6)) throw new Error('p3：换位置后结果变了');

    // ---- p4 ----
    const point = (c: number, t: number, p: number) => [
      Math.cos(c),
      Math.sin(c) * Math.cos(t),
      Math.sin(c) * Math.sin(t) * Math.cos(p),
      Math.sin(c) * Math.sin(t) * Math.sin(p),
    ];
    const density = (c: number, t: number) => {
      const h = 1e-4;
      const e = [
        point(c + h, t, 0.7).map((x, i) => (x - point(c - h, t, 0.7)[i]) / (2 * h)),
        point(c, t + h, 0.7).map((x, i) => (x - point(c, t - h, 0.7)[i]) / (2 * h)),
        point(c, t, 0.7 + h).map((x, i) => (x - point(c, t, 0.7 - h)[i]) / (2 * h)),
      ];
      const G = e.map((a) => e.map((b) => dot(a, b)));
      return Math.sqrt(Math.max(0, dot(G[0], cross(G[1], G[2]))));
    };
    const ball = (top: number) => {
      const N = 1200;
      let s = 0;
      for (let i = 0; i < N; i++)
        for (let j = 0; j < 60; j++) s += density((top * (i + 0.5)) / N, (Math.PI * (j + 0.5)) / 60);
      return (s * top) / N;
    };

    return {
      p1: { type: 'number', value: water / ground },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: first },
      p4: { type: 'number', value: ball(Math.PI / 3) / ball(Math.PI) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
