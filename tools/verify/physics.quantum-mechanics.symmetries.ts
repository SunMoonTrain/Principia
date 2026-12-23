// 独立验算 physics.quantum-mechanics.symmetries 的 p1–p4（简单题、中等题）。
// 不套讲解的定理一步代入：
// p1 在单位球面上直接做数值积分，转过的状态按「新的值 = 转回去那一点的旧值」取；
// p2 在 l = 0–3 的矩阵和随机造的有对称的 H 上逐条找反例，势能的对称按坐标代；
// p3 把任意的厄米矩阵对四方的 16 个操作取平均，数本征值；再用六个点电荷的模型核「分得到这么多」；
// p4 直接把有限多条缝的振幅相加，数两束之间的峰，再由峰的位置求偏角。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.symmetries.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type V3 = [number, number, number];
type M3 = [V3, V3, V3];
type Mat = number[][];

let seed = 20261223;
const rnd = (): number => {
  seed = (seed * 48271) % 2147483647;
  return (2 * seed) / 2147483647 - 1;
};
const ap = (m: M3, v: V3): V3 => [0, 1, 2].map((i) => m[i]![0]! * v[0] + m[i]![1]! * v[1] + m[i]![2]! * v[2]) as V3;
const tr3 = (m: M3): M3 => [0, 1, 2].map((i) => [m[0]![i]!, m[1]![i]!, m[2]![i]!]) as unknown as M3;
const mm = (a: Mat, b: Mat): Mat => a.map((r) => b[0]!.map((_x, j) => r.reduce((s, x, k) => s + x * b[k]![j]!, 0)));
const tp = (a: Mat): Mat => a[0]!.map((_x, j) => a.map((r) => r[j]!));
const dist = (a: Mat, b: Mat): number => Math.max(...a.flatMap((r, i) => r.map((x, j) => Math.abs(x - b[i]![j]!))));
const rotZ = (t: number): M3 => [[Math.cos(t), -Math.sin(t), 0], [Math.sin(t), Math.cos(t), 0], [0, 0, 1]];
const rotX = (t: number): M3 => [[1, 0, 0], [0, Math.cos(t), -Math.sin(t)], [0, Math.sin(t), Math.cos(t)]];
const rotY = (t: number): M3 => [[Math.cos(t), 0, Math.sin(t)], [0, 1, 0], [-Math.sin(t), 0, Math.cos(t)]];

/** 实对称矩阵的本征值（雅可比法），从小到大。 */
function eig(m: Mat): number[] {
  const a = m.map((r) => [...r]);
  const n = a.length;
  for (let sweep = 0; sweep < 80; sweep++)
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(a[p]![q]!) < 1e-15) continue;
        const t = 0.5 * Math.atan2(2 * a[p]![q]!, a[q]![q]! - a[p]![p]!);
        const [c, s] = [Math.cos(t), Math.sin(t)];
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[k]![p]!, a[k]![q]!];
          a[k]![p] = c * x - s * y;
          a[k]![q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[p]![k]!, a[q]![k]!];
          a[p]![k] = c * x - s * y;
          a[q]![k] = s * x + c * y;
        }
      }
  return a.map((r, i) => r[i]!).sort((x, y) => x - y);
}
/** 本征值的重数，从低到高。 */
function mult(e: number[]): number[] {
  const out: number[] = [];
  e.forEach((x, i) => (i > 0 && x - e[i - 1]! < 1e-7 ? (out[out.length - 1]! += 1) : out.push(1)));
  return out;
}

// ---------- 球面上的点（余弦取高斯点，方位角等分） ----------
const N = 12;
const GX: number[] = [];
const GW: number[] = [];
for (let i = 0; i < N; i++) {
  let x = Math.cos((Math.PI * (i + 0.75)) / (N + 0.5));
  let dp = 0;
  for (let it = 0; it < 60; it++) {
    let [p0, p1] = [1, x];
    for (let k = 2; k <= N; k++) [p0, p1] = [p1, ((2 * k - 1) * x * p1 - (k - 1) * p0) / k];
    dp = (N * (x * p1 - p0)) / (x * x - 1);
    x -= p1 / dp;
  }
  GX.push(x);
  GW.push(2 / ((1 - x * x) * dp * dp));
}
const pts: { v: V3; w: number }[] = GX.flatMap((z, i) =>
  Array.from({ length: 24 }, (_x, k) => {
    const [r, a] = [Math.sqrt(1 - z * z), (2 * Math.PI * k) / 24];
    return { v: [r * Math.cos(a), r * Math.sin(a), z] as V3, w: (GW[i]! * 2 * Math.PI) / 24 };
  }),
);
type F = (v: V3) => number;
const ip = (f: F, g: F): number => pts.reduce((s, p) => s + p.w * f(p.v) * g(p.v), 0);
const unit = (f: F): F => {
  const n = Math.sqrt(ip(f, f));
  return (v) => f(v) / n;
};
const S3 = Math.sqrt(3);
const raw: F[][] = [
  [() => 1],
  [(v) => v[0], (v) => v[1], (v) => v[2]],
  [(v) => v[0] ** 2 - v[1] ** 2, (v) => 2 * v[0] * v[1], (v) => 2 * v[0] * v[2], (v) => 2 * v[1] * v[2], (v) => (3 * v[2] ** 2 - 1) / S3],
];
const basis: F[][] = raw.map((b) => b.map(unit));
/** 点的变换 R 对应的矩阵：(U f)(r) = f(R⁻¹ r)。 */
const rep = (l: number, R: M3): Mat => {
  const inv = tr3(R);
  return basis[l]!.map((a) => basis[l]!.map((b) => ip(a, (v) => b(ap(inv, v)))));
};

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.symmetries',
  notes: {
    p1: '球面上的数值积分，cosθ 取 12 个高斯点，对次数不到 24 的多项式准确；径向因子不变，不影响比值。',
    p2: 'A 用随机造的、和 U 对易的 H 和随机状态；B 按坐标代；C 用绕 x、y 轴的转动；D 对 l=1、2 逐个状态转；E 用 l=0 加 l=1。',
    p3: '对 16 个操作平均以后的一般厄米矩阵就是「有这种对称的任意 H」，数出的能级数是上界，点电荷模型证明取得到。',
    p4: '600 条缝、每三条堵一条，直接相加。',
  },
  compute() {
    // ---------- p1 ----------
    const psi = basis[2]![0]!;
    const turned: F = (v) => psi(ap(rotZ((-20 * Math.PI) / 180), v));
    check(Math.abs(ip(turned, turned) - 1) < 1e-12, 'p1：转过以后仍归一化');
    const at20: V3 = [Math.cos((20 * Math.PI) / 180), Math.sin((20 * Math.PI) / 180), 0];
    check(Math.abs(turned(at20) - psi([1, 0, 0])) < 1e-12, 'p1：花瓣确实转到了 +20° 的方向');
    const p1 = ip(psi, turned) ** 2;

    // ---------- p2 ----------
    // A：U = l=0、1、2 上的一个转动，H = 每个 l 一个能量再加对这个转动平均过的随机项；看能量分布
    let a = true;
    for (let trial = 0; trial < 20; trial++) {
      const R4 = rotZ(Math.PI / 2);
      const u = rep(2, R4);
      let h = Array.from({ length: 5 }, () => Array.from({ length: 5 }, rnd));
      h = h.map((r, i) => r.map((_x, j) => h[i]![j]! + h[j]![i]!));
      let [avg, w] = [h.map((r) => r.map(() => 0)), h];
      for (let k = 0; k < 4; k++) {
        avg = avg.map((r, i) => r.map((x, j) => x + w[i]![j]! / 4));
        w = mm(mm(u, w), tp(u));
      }
      check(dist(mm(u, avg), mm(avg, u)) < 1e-10, 'p2 A：H 和 U 对易');
      const x = Array.from({ length: 5 }, () => [rnd()]);
      // 能量分布由全部的矩 ⟨Hⁿ⟩（n ≤ 9）唯一决定
      let [l, r] = [x, mm(u, x)];
      const [x0, y0] = [x, r];
      for (let n = 0; n < 10; n++) {
        if (Math.abs(mm(tp(x0), l)[0]![0]! - mm(tp(y0), r)[0]![0]!) > 1e-6 * 10 ** n) a = false;
        [l, r] = [mm(avg, l), mm(avg, r)];
      }
    }
    // B：势能绕 z 轴转任意角、过原点取反都不变
    const pot = (v: V3): number => 0.5 * 1.7 * (v[0] ** 2 + v[1] ** 2) + 0.6 * v[2] ** 4;
    let b = true;
    for (let k = 0; k < 200; k++) {
      const v: V3 = [3 * rnd(), 3 * rnd(), 3 * rnd()];
      if (Math.abs(pot(ap(rotZ(4 * rnd()), v)) - pot(v)) > 1e-9) b = false;
      if (Math.abs(pot([-v[0], -v[1], -v[2]]) - pot(v)) > 1e-9) b = false;
    }
    // C：球对称的 H 在 l=1 里是一个数，两个转动都和它对易，彼此不交换
    const [ux, uy] = [rep(1, rotX(Math.PI / 2)), rep(1, rotY(Math.PI / 2))];
    const c = dist(mm(ux, uy), mm(uy, ux)) < 1e-9;
    // D：l=1、2 里每个状态总有一个转动把它变成另一个状态，能级就简并；剩下 l=0
    let d = true;
    for (const l of [1, 2])
      for (let k = 0; k < 50; k++) {
        const x = basis[l]!.map(() => [rnd()]);
        const n = mm(tp(x), x)[0]![0]!;
        const same = [rotX(1), rotY(1), rotZ(1)].every((R) => Math.abs(Math.abs(mm(tp(x), mm(rep(l, R), x))[0]![0]!) - n) < 1e-6 * n);
        if (same) d = false;
      }
    check(dist(rep(0, rotX(1)), [[1]]) < 1e-12, 'p2 D：l=0 转了不变');
    // E：同样两个转动，加上 l=0 的一个能级：它不简并，A、B 照样和 H 对易而彼此不对易
    const levels = mult([0, 1, 1, 1]);
    check(!c, 'p2 E：两个转动彼此不对易');
    const e = levels.every((m) => m > 1);

    // ---------- p3 ----------
    const ops: M3[] = [];
    for (let k = 0; k < 4; k++)
      for (const flip of [0, 1])
        for (const s of [1, -1]) {
          const R = mm(rotZ((k * Math.PI) / 2), flip ? rotX(Math.PI) : rotX(0)).map((r) => r.map((x) => s * x));
          ops.push(R as unknown as M3);
        }
    const ions: V3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1.25], [0, 0, -1.25]];
    check(
      ops.every((R) => ions.every((p) => ions.some((q) => Math.hypot(...ap(R, p).map((x, i) => x - q[i]!)) < 1e-9))),
      'p3：16 个操作都把六个氧离子换到自己身上',
    );
    // 任意厄米矩阵 A + iB 写成 10 维实对称矩阵 [[A, −B], [B, A]]，本征值各出现两次
    const reps = ops.map((R) => rep(2, R));
    const average = (m: Mat): Mat => {
      const out = m.map((r) => r.map(() => 0));
      for (const u of reps) mm(mm(u, m), tp(u)).forEach((r, i) => r.forEach((x, j) => (out[i]![j]! += x / ops.length)));
      return out;
    };
    let count = 0;
    let deg = 0;
    for (let trial = 0; trial < 20; trial++) {
      const g = Array.from({ length: 5 }, () => Array.from({ length: 5 }, rnd));
      const A = average(g.map((r, i) => r.map((_x, j) => g[i]![j]! + g[j]![i]!)));
      const B = average(g.map((r, i) => r.map((_x, j) => g[i]![j]! - g[j]![i]!)));
      const big = [...A.map((r, i) => [...r, ...B[i]!.map((x) => -x)]), ...B.map((r, i) => [...r, ...A[i]!])];
      const m = mult(eig(big)).map((x) => x / 2);
      check(m.reduce((s, x) => s + x, 0) === 5, 'p3：一共五个状态');
      if (m.length > count) [count, deg] = [m.length, m.filter((x) => x > 1).length];
    }
    // 点电荷：电子离铜 0.4（铜到近处氧的距离为 1），六个负电荷
    const field: F = (v) => ions.reduce((s, q) => s + 1 / Math.hypot(0.4 * v[0] - q[0], 0.4 * v[1] - q[1], 0.4 * v[2] - q[2]), 0);
    const model = mult(eig(basis[2]!.map((f) => basis[2]!.map((g) => ip(f, (v) => field(v) * g(v))))));
    check(model.length === count && model.filter((x) => x > 1).length === deg, 'p3：点电荷模型取得到');

    // ---------- p4 ----------
    const lam = 6.626e-34 / (3.818e-26 * 1000);
    const pitch = 200e-9;
    // s = 相邻两缝的程差除以波长；把开着的缝的振幅加起来
    const amp2 = (s: number): number => {
      let [re, im, open] = [0, 0, 0];
      for (let n = 0; n < 600; n++) {
        if (n % 3 === 2) continue;
        re += Math.cos(2 * Math.PI * n * s);
        im += Math.sin(2 * Math.PI * n * s);
        open++;
      }
      return (re * re + im * im) / open ** 2;
    };
    const peaks: number[] = [];
    const step = 1 / 6000;
    for (let k = 30; k < 5970; k++) if (amp2(k * step) > 0.05 && amp2(k * step) >= amp2((k - 1) * step) && amp2(k * step) > amp2((k + 1) * step)) peaks.push(k * step);
    check(amp2(1) > 0.999, 'p4：好光栅上的那一束还在');
    const angle = Math.asin((peaks[0]! * lam) / pitch) * 1e6;

    // 照题面位数填的数要判对，常见的错答案要判错（容差照题目写的 rel 5e-3）
    const near = (want: number[], got: number[]): boolean => want.every((w, i) => Math.abs(got[i]! - w) <= 5e-3 * Math.abs(w));
    const deg1 = Math.PI / 180;
    check(near([p1], [0.587]), 'p1：照题面填判对');
    // 照两瓣算、忘了平方、转角加倍两次、换成正弦
    check(![Math.cos(20 * deg1) ** 2, Math.cos(40 * deg1), Math.cos(80 * deg1) ** 2, Math.sin(40 * deg1) ** 2].some((x) => near([p1], [x])), 'p1：错答案判错');
    const a4 = [peaks.length, angle];
    check(near(a4, [2, 28.9]), 'p4：照题面填判对');
    // 照好光栅算、把 h 写成 ħ、周期当作两条缝、把两头也数进去
    check(![[2, 86.8], [2, 4.6], [1, 43.4], [4, 28.9], [3, 28.9]].some((x) => near(a4, x)), 'p4：错答案判错');
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p3: { type: 'tuple', value: [count, deg] },
      p4: { type: 'tuple', value: [peaks.length, angle] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
