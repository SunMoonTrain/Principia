// 独立验算 physics.quantum-mechanics.band-structure 的 p1–p4（简单题、中等题）。
// 不套讲解的克勒尼希-彭尼式子，也不套「每带 2N 个」：
// p1、p2 把一圈几格的晶体切成格点，动能用差分，整个哈密顿矩阵用雅可比法对角化，再去数、去填、去测；
// p3 把 δ 坑当成宽 w、面积不变的方坑，一段常数势一段常数势地把 (ψ, ψ′) 传过一格，
//    看传一格的矩阵的迹的一半在不在 [−1, 1] 里，找出带边，再让 w 减半外推到 0；
// p4 由两个温度下的电阻比，对能隙二分。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.band-structure.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 实对称矩阵的全部本征值、本征矢（循环雅可比法），按本征值升序。vecs[i] 是第 i 个本征矢。 */
function eigen(input: number[][]): { vals: number[]; vecs: number[][] } {
  const n = input.length;
  const A = input.map((r) => Float64Array.from(r));
  const V = A.map((_, i) => Float64Array.from({ length: n }, (_x, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 30; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += A[p]![q]! ** 2;
    if (off < 1e-18) break;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const apq = A[p]![q]!;
        if (Math.abs(apq) < 1e-15) continue;
        const th = (A[q]![q]! - A[p]![p]!) / (2 * apq);
        const t = Math.sign(th || 1) / (Math.abs(th) + Math.hypot(th, 1));
        const c = 1 / Math.hypot(t, 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const [x, y] = [A[k]![p]!, A[k]![q]!];
          A[k]![p] = c * x - s * y;
          A[k]![q] = s * x + c * y;
        }
        const [Ap, Aq, Vp, Vq] = [A[p]!, A[q]!, V[p]!, V[q]!];
        for (let k = 0; k < n; k++) {
          const [x, y] = [Ap[k]!, Aq[k]!];
          Ap[k] = c * x - s * y;
          Aq[k] = s * x + c * y;
          const [u, v] = [Vp[k]!, Vq[k]!];
          Vp[k] = c * u - s * v;
          Vq[k] = s * u + c * v;
        }
      }
  }
  const order = Array.from({ length: n }, (_, i) => i).sort((i, j) => A[i]![i]! - A[j]![j]!);
  return { vals: order.map((i) => A[i]![i]!), vecs: order.map((i) => Array.from(V[i]!)) };
}

/** 一圈 cells 格，每格 M 个格点、长 a，势能 V（一格里各点的值，单位取 ħ²/2m=1）。返回能量和状态。 */
function ring(cells: number, a: number, V: number[]): { vals: number[]; vecs: number[][] } {
  const M = V.length;
  const n = cells * M;
  const h2 = (a / M) ** 2;
  const H = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (let i = 0; i < n; i++) {
    H[i]![i] = 2 / h2 + V[i % M]!;
    H[i]![(i + 1) % n]! -= 1 / h2;
    H[(i + 1) % n]![i]! -= 1 / h2;
  }
  return eigen(H);
}

/** 最低的 upTo 个间隔里，最宽的空当以下有几个状态；并要求它比第二宽的明显宽。 */
function belowWidestGap(vals: number[], upTo: number): number {
  const steps = Array.from({ length: upTo }, (_, i) => ({ below: i + 1, step: vals[i + 1]! - vals[i]! })).sort((x, y) => y.step - x.step);
  check(steps[0]!.step > 1.5 * steps[1]!.step, '最宽的空当分得清');
  return steps[0]!.below;
}

// ---------- p3 用：一段常数势里传 (ψ, ψ′) ----------
type M2 = [number, number, number, number];
/** ψ″ = cψ 走一段 d 的传递矩阵。 */
function segment(c: number, d: number): M2 {
  const s = Math.sqrt(Math.abs(c));
  if (s * d < 1e-9) return [1, d, c * d, 1];
  return c > 0
    ? [Math.cosh(s * d), Math.sinh(s * d) / s, s * Math.sinh(s * d), Math.cosh(s * d)]
    : [Math.cos(s * d), Math.sin(s * d) / s, -s * Math.sin(s * d), Math.cos(s * d)];
}
const mul = (A: M2, B: M2): M2 => [
  A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3],
];
/** 一格：宽 w、面积 area（以 ħ²/2m 为 1）的方坑或方墙，加上其余的空处。返回迹的一半。 */
const halfTrace = (eps: number, a: number, area: number, w: number): number => {
  const m = mul(segment(-eps, a - w), segment(area / w - eps, w));
  return (m[0] + m[3]) / 2;
};
function bisect(f: (x: number) => number, lo: number, hi: number): number {
  const up = f(hi) > 0;
  for (let i = 0; i < 100; i++) {
    const m = (lo + hi) / 2;
    if (f(m) > 0 === up) hi = m;
    else lo = m;
  }
  return (lo + hi) / 2;
}
/** 从 from 起往上扫，允许与不许交替的各个边界。 */
function edges(f: (e: number) => number, from: number, to: number, steps: number): number[] {
  const out: number[] = [];
  const g = (e: number): number => 1 - Math.abs(f(e));
  for (let i = 0; i < steps; i++) {
    const [x, y] = [from + ((to - from) * i) / steps, from + ((to - from) * (i + 1)) / steps];
    if (g(x) > 0 !== g(y) > 0) out.push(bisect(g, x, y));
  }
  return out;
}
/** 误差按 w 的幂展开，三次减半外推。 */
function limit(f: (w: number) => number, w: number): number {
  let row = [0, 1, 2, 3, 4].map((i) => f(w / 2 ** i));
  for (let k = 1; row.length > 1; k++) row = row.slice(1).map((r, i) => (2 ** k * r - row[i]!) / (2 ** k - 1));
  return row[0]!;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.band-structure',
  notes: {
    p1: '链切成格点整个对角化：等距 12 个离子，最低一带 12 个状态；两两靠拢、6 对，最低一带只有 6 个状态。乘 2（自旋）再按 1 cm 放大。填 3.47、50、100 判对；漏自旋、把每格当 0.285 或 0.265、后两个填反都判错。',
    p2: 'A 挪一格得到的矢量和原来平行；B 6 格一圈，由布洛赫态的离散傅里叶分量看，读数两两相差 6 步（h/a）的整数倍，差 3 步的没有；C 30 个电子填进对角化的能级，第三带 12 个位置空 6 个；D 直接比相位；E 取有起伏的势能，|ψ|² 起伏很大。',
    p3: '方坑宽 w 减半外推到 0，第一带顶、第二带底相差 4.51 eV。填 4.51 判对；拿自由电子的 π 到 2π、把坑当墙、只算到零点、漏掉「第一带有 E<0 的一段」都判错。',
    p4: '对能隙二分得 0.328 eV。填 0.328 判对；指数漏掉 2（得一半）、用摄氏温度、用常用对数都判错。',
  },
  compute() {
    const ok = (x: number, v: number, abs: number, rel = 1e-3): boolean => Math.abs(x - v) <= Math.max(abs, rel * Math.abs(v));

    // ---------- p1 ----------
    // 单位取 nm，ħ²/2m = 1；每个离子处放一个吸引的坑。等距时 12 个离子，靠拢时 6 对。
    const well = (M: number, a: number, centres: number[]): number[] =>
      Array.from({ length: M }, (_, i) => {
        const x = ((i + 0.5) * a) / M;
        return -centres.reduce((s, c) => s + 1200 * Math.exp(-(((x - c) / 0.05) ** 2)), 0);
      });
    const hot = belowWidestGap(ring(12, 0.285, well(12, 0.285, [0.1425])).vals, 14);
    const cold = belowWidestGap(ring(6, 0.577, well(24, 0.577, [0.156, 0.421])).vals, 10);
    check(hot === 12 && cold === 6, 'p1：等距时每个离子一个状态，两两靠拢后每对一个状态');
    const length = 1e7; // 1.00 cm，单位 nm
    const seatsCold = (2 * (cold / 6) * length) / (0.265 + 0.312);
    const hotShare = (100 * 12) / (2 * hot);
    const coldShare = (100 * 12) / (2 * cold);
    const p1 = [seatsCold / 1e7, hotShare, coldShare];
    check(ok(3.47, p1[0]!, 0.005, 5e-3), 'p1：照三位有效数字填');
    check(![p1[0]! / 2, 2 / 0.285, 2 / 0.265, 2 / 0.312].some((x) => ok(x, p1[0]!, 0.005, 5e-3)), 'p1：常见的错判错');

    // ---------- p2 ----------
    const N = 6;
    const M = 24;
    const wall = Array.from({ length: M }, (_, i) => (i === 0 ? 4 * M : 0)); // 一格长 1，面积 4，P = 2
    const { vals, vecs } = ring(N, 1, wall);
    const n = N * M;
    // 造标号 k = 2πj/N 的布洛赫态：取一个本征态，挪格、配相位、相加
    const bloch = (level: number, j: number): [number[], number[]] => {
      const re = new Array<number>(n).fill(0);
      const im = new Array<number>(n).fill(0);
      for (let s = 0; s < N; s++) {
        const ph = (-2 * Math.PI * j * s) / N;
        for (let i = 0; i < n; i++) {
          const v = vecs[level]![(i + s * M) % n]!;
          re[i]! += (v * Math.cos(ph)) / N;
          im[i]! += (v * Math.sin(ph)) / N;
        }
      }
      const len = Math.sqrt(re.reduce((s, x, i) => s + x * x + im[i]! ** 2, 0));
      return len < 1e-8 ? [[], []] : [re.map((x) => x / len), im.map((x) => x / len)];
    };
    const states: { j: number; re: number[]; im: number[] }[] = [];
    for (let level = 0; level < 3 * N; level++)
      for (let j = 0; j < N; j++) {
        const [re, im] = bloch(level, j);
        if (re.length) states.push({ j, re, im });
      }
    check(new Set(states.map((s) => s.j)).size === N, 'p2：六种标号都造出来了');
    // A：挪一格以后，和原状态的内积的大小
    const overlap = (s: (typeof states)[number]): number => {
      let [x, y] = [0, 0];
      for (let i = 0; i < n; i++) {
        const t = (i + M) % n;
        x += s.re[i]! * s.re[t]! + s.im[i]! * s.im[t]!;
        y += s.re[i]! * s.im[t]! - s.im[i]! * s.re[t]!;
      }
      return Math.hypot(x, y);
    };
    const A = states.some((s) => s.j !== 0 && Math.abs(overlap(s) - 1) > 1e-8);
    // B：读数是 h/(Na) 的 m 倍；h/(2a) 就是差 N/2 = 3 步
    const readings = (s: (typeof states)[number]): number[] => {
      const got: number[] = [];
      for (let m = -20; m <= 20; m++) {
        let [x, y] = [0, 0];
        for (let i = 0; i < n; i++) {
          const ph = (-2 * Math.PI * m * i) / n;
          x += s.re[i]! * Math.cos(ph) - s.im[i]! * Math.sin(ph);
          y += s.re[i]! * Math.sin(ph) + s.im[i]! * Math.cos(ph);
        }
        if ((x * x + y * y) / n > 1e-12) got.push(m);
      }
      return got;
    };
    check(states.every((s) => readings(s).length > 1), 'p2 B：一个布洛赫态里动量有好几个读数');
    const B = states.some((s) => {
      const r = readings(s);
      return r.some((x) => r.includes(x + N / 2));
    });
    // C：5N 个电子从低往高填，每个空间状态两个
    const count = (from: number, to: number): number => vals.filter((e) => e > from && e < to).length;
    const gaps = [N, 2 * N, 3 * N].map((i) => vals[i]! - vals[i - 1]!);
    check(gaps.every((g) => g > 1), 'p2 C：每 N 个状态以后都有空当');
    let left = 5 * N;
    const used = vals.map(() => {
      const put = Math.min(2, left);
      left -= put;
      return put;
    });
    const top = Math.floor((used.filter((u) => u > 0).length - 1) / N);
    const inTop = used.slice(top * N, (top + 1) * N).reduce((s, x) => s + x, 0);
    check(count(vals[N - 1]! + 1e-6, vals[2 * N]! - 1e-6) === N, 'p2 C：第二带有 N 个状态');
    const C = inTop === N; // 2N 个位置，正好空一半
    // D
    const phase = (k: number): [number, number] => [Math.cos(k), Math.sin(k)];
    const [d1, d2] = [phase(-Math.PI / 3), phase((5 * Math.PI) / 3)];
    const D = Math.hypot(d1[0] - d2[0], d1[1] - d2[1]) < 1e-12;
    // E
    const spread = (s: (typeof states)[number]): number => {
      const rho = s.re.map((x, i) => x * x + s.im[i]! ** 2);
      return Math.max(...rho) / Math.max(Math.min(...rho), 1e-300);
    };
    const E = states.every((s) => spread(s) < 1 + 1e-6);

    // ---------- p3 ----------
    const K = 0.0381;
    const a = 0.25;
    // mαa/ħ² = π/2，势能除以 ħ²/2m 后，一个坑的面积是 −2·(π/2)/a
    const area = -Math.PI / a;
    const edgesAt = (w: number): number[] => edges((e) => halfTrace(e, a, area, w), -300, 700, 20000);
    const e0 = edgesAt(0.001);
    check(e0.length >= 4 && e0[0]! < 0 && e0[1]! > 0, 'p3：第一带从 E<0 到 E>0，再是能隙、第二带');
    const top1 = K * limit((w) => edgesAt(w)[1]!, 0.004);
    const bottom2 = K * limit((w) => edgesAt(w)[2]!, 0.004);
    const bottom1 = K * limit((w) => edgesAt(w)[0]!, 0.004);
    const gap = bottom2 - top1;
    check(Math.abs(halfTrace(e0[1]!, a, area, 0.001) + 1) < 1e-6 && Math.abs(halfTrace(e0[2]!, a, area, 0.001) + 1) < 1e-6, 'p3：带顶、带底在同一个标号，中间没有别的带');
    const unit = (K * Math.PI ** 2) / a ** 2;
    const wallTop = edges((e) => halfTrace(e, a, -area, 1e-5), 1, 700, 20000);
    const wrong3 = [3 * unit, unit, bottom2, top1, bottom2 - bottom1, K * (wallTop[2]! - wallTop[1]!), unit / 4];
    check(ok(4.51, gap, 0.005, 5e-3), 'p3：照三位有效数字填');
    check(!wrong3.some((x) => ok(x, gap, 0.005, 5e-3)), 'p3：常见的错判错');

    // ---------- p4 ----------
    const kB = 8.62e-5;
    const ratio = (Eg: number): number => Math.exp(Eg / (2 * kB * 293)) / Math.exp(Eg / (2 * kB * 313));
    const Eg = bisect((x) => ratio(x) - 100 / 66, 0, 5);
    check(ok(0.328, Eg, 0.0005, 5e-3), 'p4：照三位有效数字填');
    const L = Math.log(100 / 66);
    check(![Eg / 2, (2 * kB * L) / (1 / 20 - 1 / 40), (2 * kB * Math.log10(100 / 66)) / (1 / 293 - 1 / 313)].some((x) => ok(x, Eg, 0.0005, 5e-3)), 'p4：常见的错判错');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'number', value: gap },
      p4: { type: 'number', value: Eg },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
