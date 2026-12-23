// 独立验算 math.differential-geometry.stokes-on-manifolds 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.stokes-on-manifolds.ts
//
// p1 不用斯托克斯定理：造一块凹凸不平的石头和一个偏在一边的空洞，体积调成题面的数，直接在内外两张面上积分。
// p2 逐项找例子：A、D 查定义里的条件，B、C、E 给出反例，都用数值看出来。
// p3 不用行列式：在每个三角形上用求积公式直接积 2 形式，面的次序照题面来，朝外由和对面顶点比出来。
// p4 不用环量：由涡度的极坐标式得到风速满足的常微分方程，从 50 千米一步步解到 300 千米。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type V3 = [number, number, number];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const round = (x: number, d = 7) => Math.round(x * 10 ** d) / 10 ** d;

/** 从中心 c 看出去半径是 R(θ,φ) 的闭曲面：照背着中心的法向，算 F 的通量和围住的体积。 */
function blob(R: (th: number, ph: number) => number, c: V3, F: (p: V3) => V3) {
  const [N, M] = [600, 1200];
  const at = (th: number, ph: number): V3 => {
    const r = R(th, ph);
    return [
      c[0] + r * Math.sin(th) * Math.cos(ph),
      c[1] + r * Math.sin(th) * Math.sin(ph),
      c[2] + r * Math.cos(th),
    ];
  };
  let [flux, volume] = [0, 0];
  const h = 1e-5;
  for (let i = 0; i < N; i++)
    for (let j = 0; j < M; j++) {
      const th = ((i + 0.5) * Math.PI) / N;
      const ph = ((j + 0.5) * 2 * Math.PI) / M;
      const dA = (Math.PI / N) * ((2 * Math.PI) / M);
      const a = sub(at(th + h, ph), at(th - h, ph)).map((v) => v / (2 * h)) as V3;
      const b = sub(at(th, ph + h), at(th, ph - h)).map((v) => v / (2 * h)) as V3;
      flux += dot(F(at(th, ph)), cross(a, b)) * dA;
      volume += (R(th, ph) ** 3 / 3) * Math.sin(th) * dA;
    }
  return { flux, volume };
}

function p1Value(): number[] {
  const F = ([x, y, z]: V3): V3 => [2 * x, -y, 4 * z];
  const zero = (): V3 => [0, 0, 0];
  const outerShape = (th: number, ph: number) =>
    1 + 0.12 * Math.sin(th) ** 2 * Math.cos(2 * ph) + 0.1 * Math.cos(th) + 0.05 * Math.sin(th) ** 3 * Math.sin(3 * ph);
  const innerShape = (th: number, ph: number) => 1 + 0.2 * Math.cos(th) ** 2 + 0.1 * Math.sin(th) * Math.cos(ph);
  // 排开的水 = 石头加空洞；称出的质量只管石头
  const whole = 120;
  const hole = whole - 270 / 2.7;
  const k = Math.cbrt(whole / blob(outerShape, [0, 0, 0], zero).volume);
  const q = Math.cbrt(hole / blob(innerShape, [0, 0, 0], zero).volume);
  const outer = blob((t, p) => k * outerShape(t, p), [0, 0, 0], F);
  const inner = blob((t, p) => q * innerShape(t, p), [0.6, -0.4, 0.5], F);
  // 空洞内壁上，从石头里往外走是走进空洞，和 blob 用的方向相反
  return [outer.flux - inner.flux, -inner.flux].map((v) => {
    if (Math.abs(v - Math.round(v)) > 1e-2) throw new Error(`p1：${v} 不靠近整数`);
    return Math.round(v);
  });
}

/** 用步长 h 的小方格数一数：单位球里满足 inside 的格点去掉原点附近以后分成几片。 */
function pieces(inside: (p: V3) => boolean): number {
  const N = 14;
  const key = (i: number, j: number, k: number) => (i + N) * 1000000 + (j + N) * 1000 + (k + N);
  const cells = new Set<number>();
  for (let i = -N; i <= N; i++)
    for (let j = -N; j <= N; j++)
      for (let k = -N; k <= N; k++) {
        const p: V3 = [i / N, j / N, k / N];
        if (dot(p, p) <= 1 && i * i + j * j + k * k > 2 && inside(p)) cells.add(key(i, j, k));
      }
  let count = 0;
  while (cells.size > 0) {
    count++;
    const first = cells.values().next().value as number;
    const stack = [first];
    cells.delete(first);
    while (stack.length > 0) {
      const c = stack.pop() as number;
      for (const s of [1000000, 1000, 1])
        for (const n of [c + s, c - s])
          if (cells.delete(n)) stack.push(n);
    }
  }
  return count;
}

function p2Value(): number[] {
  // A：在去掉原点的平面里是闭集（极限点只多出原点，不在这个平面里）；f = 1 − r²，圆周上 df ≠ 0，别处 f > 0。
  const grad = [0, 1, 2, 3, 4, 5].map((t) => Math.hypot(-2 * Math.cos(t), -2 * Math.sin(t)));
  const A = grad.every((g) => g > 1);
  // B：莫比乌斯带的边界是一条闭曲线（一维，可定向）。法向量沿中线走一圈变成相反的，带子自己不可定向。
  const normal = (u: number): V3 => {
    const along: V3 = [-Math.sin(u), Math.cos(u), 0];
    const rung: V3 = [Math.cos(u / 2) * Math.cos(u), Math.cos(u / 2) * Math.sin(u), Math.sin(u / 2)];
    return cross(along, rung);
  };
  const B = dot(normal(0), normal(2 * Math.PI)) > 0;
  // C：三维带边流形的一点，附近去掉它以后仍连成一片。双圆锥去掉顶点分成上下两片；拿半空间对照。
  if (pieces(([, , z]) => z >= 0) !== 1) throw new Error('p2：半空间去掉一点应当连成一片');
  const C = pieces(([x, y, z]) => x * x + y * y <= z * z) === 1;
  // D：若 M∖∂M 紧致，它在 M 里就是闭集，∂M 就是开集。可边界点附近总有内部点，矛盾。对每个维数看半空间里的点列。
  const D = [1, 2, 3, 4].every((n) => {
    const seq = [1, 2, 3, 4, 5, 6].map((k) => [...Array<number>(n - 1).fill(0), 10 ** -k]);
    return seq.every((p) => p[n - 1] > 0) && seq[5][n - 1] < 1e-5;
  });
  // E：平面区域在 (1,0) 处，朝外 (1,0)，沿边 (0,s)。照两种定向各挑使行列式为正的 s。
  const pick = (orient: number) => [1, -1].find((s) => orient * (1 * s - 0 * 0) > 0);
  const E = pick(1) === pick(-1);
  return [A, B, C, D, E].flatMap((v, i) => (v ? [i + 1] : []));
}

function p3Value(): number {
  const P: Record<string, V3> = { A: [1, 1, 0], B: [3, 1, 0], C: [1, 4, 0], D: [1, 1, 5] };
  const omega = ([x, y, z]: V3, v: V3, w: V3) => {
    const c = cross(v, w);
    return (x * c[0] + y * c[1] + z * c[2]) / 3;
  };
  let total = 0;
  for (const apex of ['A', 'B', 'C', 'D']) {
    let face = ['A', 'B', 'C', 'D'].filter((k) => k !== apex);
    const n = cross(sub(P[face[1]], P[face[0]]), sub(P[face[2]], P[face[0]]));
    const outward = dot(n, sub(P[face[0]], P[apex])) > 0;
    if (!outward) face = [face[0], face[2], face[1]];
    if (apex === 'A') face = [face[0], face[2], face[1]]; // BCD 这一面存反了
    const [a, b, c] = face.map((k) => P[k]);
    const [e, f] = [sub(b, a), sub(c, a)];
    // 参数三角形 s,t ≥ 0、s+t ≤ 1，切成小方格，用中点；斜边上的格子只算一半
    const N = 200;
    for (let i = 0; i < N; i++)
      for (let j = 0; i + j < N; j++) {
        const half = i + j === N - 1;
        const [s, t] = half ? [(i + 1 / 3) / N, (j + 1 / 3) / N] : [(i + 0.5) / N, (j + 0.5) / N];
        const p = a.map((x, m) => x + s * e[m] + t * f[m]) as V3;
        total += (omega(p, e, f) * (half ? 0.5 : 1)) / (N * N);
      }
  }
  return total;
}

function p4Value(): number {
  // 涡度 = v' + v/r，单位换成米、秒
  const zeta = 2.0e-5;
  const slope = (r: number, v: number) => zeta - v / r;
  const steps = 20000;
  const h = (300e3 - 50e3) / steps;
  let [r, v] = [50e3, 40];
  for (let k = 0; k < steps; k++) {
    const a = slope(r, v);
    const b = slope(r + h / 2, v + (h / 2) * a);
    const c = slope(r + h / 2, v + (h / 2) * b);
    const d = slope(r + h, v + h * c);
    v += (h / 6) * (a + 2 * b + 2 * c + d);
    r += h;
  }
  return v;
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.stokes-on-manifolds',
  notes: {
    p1: '外表面、空洞都取成凹凸不平的星形面，体积调成 120 和 20，空洞偏在一边。直接在两张面上积分，内壁的方向取成指进空洞。漏掉空洞（600）、内壁不变号（700、100）都判错。',
    p2: 'B 的反例是莫比乌斯带，C 的反例看顶点去掉以后分成两片，E 在平面区域上看。A、D 照定义查条件。',
    p3: '每个三角形上直接积 2 形式。四面都对时是 5.00，存反一面差两倍那一面的份。填 5、-4.17（漏算那一面）、13.33、-13.3 都判错。',
    p4: '由 v′+v/r=ζ 用四阶龙格-库塔解。把涡度从中心算起（9.67）、只算角动量守恒（6.67）、忘记减内圈的面积都判错。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1Value() },
      p2: { type: 'choice', value: p2Value() },
      p3: { type: 'number', value: round(p3Value()) },
      p4: { type: 'number', value: round(p4Value()) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
