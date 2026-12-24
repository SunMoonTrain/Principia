// 独立验算 math.topology.contraction-mapping 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.contraction-mapping.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为真的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- p1：ℝ 的子集到自己的压缩映射 ----
// 压缩映射：f 把集合映进自己，且有 0 ≤ α < 1 使 |f(x) − f(y)| ≤ α|x − y| 对集合里的任意 x、y 成立。
// 两样分开查：
//   映进自己：在区间上取样（无界区间取到很大），每个像都要落在区间里；有一个落在外面就不是。
//   压缩：取样算差商 |f(x) − f(y)|/|x − y| 的最大值 R（只是 Lipschitz 常数的下界），
//         另给一个手算的上界 bound（由中值定理，sup|f'|），核对 R ≤ bound；bound < 1 才算压缩，
//         R ≥ 1 时不是（找到了差商 ≥ 1 的一对点）。两样都判不出就报错。

interface P1Option {
  label: string;
  f: (x: number) => number;
  lo: number;
  hi: number; // 无界时取一个很大的数做取样
  inSet: (y: number) => boolean;
  /** 手算的 Lipschitz 常数上界（sup|f'|），用来判「是压缩」；判不出时写 Infinity。 */
  bound: number;
}

function sampleGrid(lo: number, hi: number, K: number): number[] {
  const pts: number[] = [];
  for (let i = 0; i <= K; i++) pts.push(lo + ((hi - lo) * i) / K);
  return pts;
}

function judgeP1(o: P1Option): boolean {
  // 取样点：均匀格点，无界区间再加几个指数增长的点
  const pts = sampleGrid(o.lo, o.hi, 4000);
  if (o.hi >= 1e3) for (let k = 0; k <= 12; k++) pts.push(10 ** k);
  if (o.lo <= -1e3) for (let k = 0; k <= 12; k++) pts.push(-(10 ** k));
  const maps = pts.every((x) => o.inSet(o.f(x)));
  // 差商：相邻格点（局部的斜率）加一组随机点对，取在原点附近长 50 的一段里（有界区间就是整个区间），免得大数相减丢精度
  let R = 0;
  const wLo = Math.max(o.lo, -25);
  const wHi = Math.min(o.hi, wLo + 50);
  const grid = sampleGrid(wLo, wHi, 20_000);
  for (let i = 1; i < grid.length; i++) {
    const [x, y] = [grid[i - 1], grid[i]];
    R = Math.max(R, Math.abs(o.f(x) - o.f(y)) / Math.abs(x - y));
  }
  let seed = 12345;
  const rand = (): number => {
    seed = (seed * 1103515245 + 12345) % 2 ** 31;
    return seed / 2 ** 31;
  };
  for (let k = 0; k < 100_000; k++) {
    const x = wLo + (wHi - wLo) * rand();
    const y = wLo + (wHi - wLo) * rand();
    if (x !== y) R = Math.max(R, Math.abs(o.f(x) - o.f(y)) / Math.abs(x - y));
  }
  if (R > o.bound + 1e-9) throw new Error(`p1 ${o.label}：取样的差商 ${R} 比手算的上界 ${o.bound} 还大`);
  const contraction = o.bound < 1;
  if (!contraction && R < 1) throw new Error(`p1 ${o.label}：判不出是不是压缩（取样的差商 ${R}）`);
  return maps && contraction;
}

function p1(): number[] {
  const options: P1Option[] = [
    // A：x/2 + 3/4 在 [0,1] 上，斜率 1/2，可 f(1) = 5/4 不在 [0,1] 里
    { label: 'A', f: (x) => x / 2 + 3 / 4, lo: 0, hi: 1, inSet: (y) => y >= 0 && y <= 1, bound: 1 / 2 },
    // B：x² 在 [0,1] 上，映进自己，可 x、y 靠近 1 时差商 x + y 接近 2
    { label: 'B', f: (x) => x * x, lo: 0, hi: 1, inSet: (y) => y >= 0 && y <= 1, bound: Infinity },
    // C：x² 在 [0,1/3] 上，像在 [0,1/9] 里，差商 x + y ≤ 2/3
    { label: 'C', f: (x) => x * x, lo: 0, hi: 1 / 3, inSet: (y) => y >= 0 && y <= 1 / 3, bound: 2 / 3 },
    // D：√(x+2) 在 [0,+∞) 上，像 ≥ √2，导数 1/(2√(x+2)) ≤ 1/(2√2)
    { label: 'D', f: (x) => Math.sqrt(x + 2), lo: 0, hi: 1e6, inSet: (y) => y >= 0, bound: 1 / (2 * Math.SQRT2) },
    // E：x/3 + sin(x)/2 在 ℝ 上，导数 1/3 + cos(x)/2 在 [−1/6, 5/6] 里
    { label: 'E', f: (x) => x / 3 + Math.sin(x) / 2, lo: -1e6, hi: 1e6, inSet: () => true, bound: 5 / 6 },
  ];
  // B 的反例单独核对：x = 1、y = 0.99 时差商 1.99 ≥ 1
  if (!(Math.abs(1 - 0.99 ** 2) / 0.01 >= 1)) throw new Error('p1 B：反例不对');
  // E 的导数范围在一个周期上核对
  for (const x of sampleGrid(0, 2 * Math.PI, 10_000)) {
    const d = 1 / 3 + Math.cos(x) / 2;
    if (d < -1 / 6 - 1e-12 || d > 5 / 6 + 1e-12) throw new Error('p1 E：导数超出 [−1/6, 5/6]');
  }
  // E 的差商取样区间是 [−25, 25]，含好几个周期；f(x + 2π) − f(x) = 2π/3，差商只和 x − y 及周期内的位置有关
  return trueOptions(options.map(judgeP1));
}

// ---- p2：五个人、一只猴子和一堆椰子 ----
// 一个人动手：给猴子 1 个，剩下的平分成 5 份，拿走 1 份，堆里剩 f(x) = 4(x − 1)/5。五个人动过手，早上又正好平分成 5 份。
// 不动点：f(x) = (4/5)x − 4/5 是一次函数，由 f(0) 和斜率解出；再从几个起点迭代核对。
// 椰子数：办法一从 1 起逐个照故事模拟；办法二从早上的 5k 个往回倒推。五夜要 x + 4 是 3125 的倍数，早上那次再把间隔变成 15625。

function p2(): number[] {
  const f = (x: number): number => (4 / 5) * (x - 1);
  const slope = f(1) - f(0);
  const fixed = Math.round((f(0) / (1 - slope)) * 1e9) / 1e9;
  for (const x0 of [-1000, 0, 7, 1e6]) {
    let x = x0;
    for (let k = 0; k < 400; k++) x = f(x);
    if (Math.abs(x - fixed) > 1e-9) throw new Error(`p2：从 ${x0} 出发迭代没有靠近 ${fixed}`);
  }
  // 办法一：逐个模拟，全用整数
  const works = (n: number): boolean => {
    let pile = n;
    for (let man = 0; man < 5; man++) {
      pile -= 1; // 给猴子
      if (pile < 0 || pile % 5 !== 0) return false;
      pile -= pile / 5; // 藏起一份
    }
    return pile > 0 && pile % 5 === 0;
  };
  const found: number[] = [];
  for (let n = 1; found.length < 3; n++) if (works(n)) found.push(n);
  // 办法二：从早上的 5k 个倒推，前一堆 = 剩下的 × 5/4 + 1，每一步都要是整数，取最小的 k
  let back = 0;
  for (let k = 1; back === 0; k++) {
    let pile = 5 * k;
    let ok = true;
    for (let man = 0; man < 5 && ok; man++) {
      if (pile % 4 !== 0) ok = false;
      else pile = (pile / 4) * 5 + 1;
    }
    if (ok) back = pile;
  }
  if (back !== found[0]) throw new Error(`p2：模拟得 ${found[0]}，倒推得 ${back}`);
  if (found.some((n, i) => n !== fixed + 3125 + 15625 * i)) throw new Error('p2：解不是 −4 + 3125 + 15625i');
  return [fixed, found[0]];
}

// ---- p3：x = 2 + ln x 在 [2,4] 里的解 ----
// g(x) = 2 + ln x 把 [2,4] 映进 [2 + ln 2, 2 + ln 4] ⊂ [2,4]，|g'| = 1/x ≤ 1/2，是压缩。
// 从 x0 = 2、3、4 迭代到相邻两项差 < 10⁻¹⁴；再用牛顿法解 x − ln x − 2 = 0 核对；最后核对 [0,1] 里另有一个解。

function p3(): number {
  const g = (x: number): number => 2 + Math.log(x);
  if (!(g(2) >= 2 && g(4) <= 4)) throw new Error('p3：g 没把 [2,4] 映进自己');
  const limits = [2, 3, 4].map((x0) => {
    let x = x0;
    for (let k = 0; k < 200; k++) {
      const y = g(x);
      if (Math.abs(y - x) < 1e-14) return y;
      x = y;
    }
    throw new Error('p3：迭代没收敛');
  });
  let z = 3;
  for (let k = 0; k < 50; k++) z -= (z - Math.log(z) - 2) / (1 - 1 / z);
  for (const L of limits) if (Math.abs(L - z) > 1e-12) throw new Error('p3：迭代和牛顿法对不上');
  // 另一个解在 (0,1) 里：h(x) = x − ln x − 2 在 0⁺ 趋于 +∞，h(1) = −1 < 0
  const h = (x: number): number => x - Math.log(x) - 2;
  if (!(h(0.01) > 0 && h(1) < 0)) throw new Error('p3：(0,1) 里没有变号');
  return z;
}

// ---- p4：ℝ² 上 d∞ 下的仿射映射 ----
// f(p) = A p + b，A = [[1/2, 1/4], [1/4, −1/2]]，b = (3/2, 2)。d∞(f(p), f(q)) = ‖A(p − q)‖∞，
// 最小的 α 是 sup ‖Av‖∞/‖v‖∞ = 各行绝对值之和的最大值；在 ‖v‖∞ = 1 的正方形边上取样核对，并找到取到它的 v。
// 不动点解 (I − A)p = b（克拉默法则），再从原点迭代核对。

function p4(): number[] {
  const A = [
    [1 / 2, 1 / 4],
    [1 / 4, -1 / 2],
  ];
  const b = [3 / 2, 2];
  const f = (p: number[]): number[] => [A[0][0] * p[0] + A[0][1] * p[1] + b[0], A[1][0] * p[0] + A[1][1] * p[1] + b[1]];
  const dInf = (p: number[], q: number[]): number => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]));
  const rowSum = Math.max(...A.map((r) => Math.abs(r[0]) + Math.abs(r[1])));
  // 取样：正方形 ‖v‖∞ = 1 的边上 8000 个点
  let best = 0;
  let arg: number[] = [];
  for (let i = 0; i <= 2000; i++) {
    const t = -1 + i / 1000;
    for (const v of [
      [1, t],
      [-1, t],
      [t, 1],
      [t, -1],
    ]) {
      const r = dInf(f(v), f([0, 0])) / dInf(v, [0, 0]);
      if (r > best) {
        best = r;
        arg = v;
      }
    }
  }
  if (Math.abs(best - rowSum) > 1e-12) throw new Error(`p4：取样的最大比值 ${best} 和行和 ${rowSum} 对不上`);
  // 随机点对核对没有超过它的
  let seed = 7;
  const rand = (): number => {
    seed = (seed * 1103515245 + 12345) % 2 ** 31;
    return (seed / 2 ** 31) * 20 - 10;
  };
  for (let k = 0; k < 100_000; k++) {
    const p = [rand(), rand()];
    const q = [rand(), rand()];
    const d = dInf(p, q);
    if (d > 0 && dInf(f(p), f(q)) > rowSum * d + 1e-12) throw new Error('p4：有点对的比值超过行和');
  }
  // 不动点：(I − A)p = b
  const M = [
    [1 - A[0][0], -A[0][1]],
    [-A[1][0], 1 - A[1][1]],
  ];
  const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
  const px = (b[0] * M[1][1] - M[0][1] * b[1]) / det;
  const py = (M[0][0] * b[1] - b[0] * M[1][0]) / det;
  let p = [0, 0];
  for (let k = 0; k < 200; k++) p = f(p);
  if (dInf(p, [px, py]) > 1e-12) throw new Error('p4：迭代和克拉默法则对不上');
  if (arg.length !== 2) throw new Error('p4：没找到取到最大比值的方向');
  return [rowSum, px, py];
}

export const verification: Verification = {
  lesson: 'math.topology.contraction-mapping',
  notes: {
    p1:
      '逐项查「映进自己」和「有 α < 1」：在区间上取 4001 个格点（无界的再加 ±10ᵏ）看像在不在集合里；差商取相邻格点和 10⁵ 对随机点算最大值，' +
      '和手算的 sup|f\'| 对照。A 斜率 1/2 但 f(1) = 5/4 出了 [0,1]；B 映进自己，x = 1、y = 0.99 时差商 1.99；C 像在 [0,1/9]、差商 ≤ 2/3；' +
      'D 像 ≥ √2、导数 ≤ 1/(2√2)；E 导数 1/3 + cos x/2 在 [−1/6, 5/6] 里。所以 C、D、E。',
    p2:
      '不动点由一次函数的斜率和截距解出，再从 −1000、0、7、10⁶ 各迭代 400 次，都靠近 −4。椰子数一是从 1 起逐个照故事模拟（全用整数），最小的是 3121；' +
      '一是从早上的 5k 个倒推，每一步乘 5/4 加 1 都要是整数，最小的 k 给出的也是 3121。前三个解是 3121、18746、34371，都是 −4 加 3125 的倍数（早上还要平分，所以间隔是 15625）。',
    p3:
      'g(x) = 2 + ln x 把 [2,4] 映进 [2 + ln 2, 2 + ln 4] ≈ [2.6931, 3.3863]，|g\'| = 1/x ≤ 1/2；从 x0 = 2、3、4 各迭代到相邻两项差 < 10⁻¹⁴，' +
      '都和牛顿法解 x − ln x − 2 = 0 得的 3.1461932206… 一致（题面要三位小数，即 3.146）。h(x) = x − ln x − 2 在 0⁺ 为正、h(1) = −1，(0,1) 里另有一个解，和题面一致。',
    p4:
      'f(p) = Ap + b，A = [[1/2, 1/4], [1/4, −1/2]]，d∞(f(p), f(q)) = ‖A(p − q)‖∞，最小的 α 是行和的最大值 3/4：' +
      '在 ‖v‖∞ = 1 的正方形边上取 8004 个点，最大比值就是 3/4（v = (1, 1) 时 Av = (3/4, −1/4)），再拿 10⁵ 对随机点核对没有超过的。' +
      '不动点由 (I − A)p = b 用克拉默法则解得 (4, 2)，再从原点迭代 200 次核对。',
  },
  compute() {
    return {
      p1: { type: 'choice', value: p1() },
      p2: { type: 'tuple', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
