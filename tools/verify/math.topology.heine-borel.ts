// 独立验算 math.topology.heine-borel 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.heine-borel.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Pt = [number, number];

/**
 * 判断 ℝ² 的一个子集紧致不紧致（海涅-博雷尔定理：有界并且是闭集）。
 * - 不紧致：给一个见证。unbounded 给一列属于集合、模长趋于无穷的点；notClosed 给一列属于集合、收敛到集合外一点的点。
 * - 紧致：closedReason 写明它是连续函数的「≤」「=」定出的集合的有限交、有限并（所以是闭集）；
 *   bound 是声称的界 R（集合在 |p| ≤ R 里），脚本在大方框的格点和远处各方向上抽查没有越界的点。
 */
interface SetCase {
  name: string;
  has: (p: Pt) => boolean;
  unbounded?: (n: number) => Pt;
  notClosed?: { seq: (n: number) => Pt; limit: Pt };
  closedReason?: string;
  bound?: number;
}

function norm(p: Pt): number {
  return Math.hypot(p[0], p[1]);
}

/** 判一个集合；返回是否紧致，见证不成立就抛错。 */
function judge(c: SetCase, tag: string): boolean {
  if (c.unbounded) {
    for (const n of [1, 10, 100, 1000, 1e4]) {
      const p = c.unbounded(n);
      if (!c.has(p)) throw new Error(`${tag}：无界的见证点 ${p} 不在集合里`);
      if (norm(p) < n / 2) throw new Error(`${tag}：无界的见证点 ${p} 不够远`);
    }
    return false;
  }
  if (c.notClosed) {
    const { seq, limit } = c.notClosed;
    if (c.has(limit)) throw new Error(`${tag}：极限 ${limit} 在集合里，不能当不闭的见证`);
    for (const n of [1, 2, 10, 100, 1000, 1e5]) {
      const p = seq(n);
      if (!c.has(p)) throw new Error(`${tag}：第 ${n} 项 ${p} 不在集合里`);
    }
    const far = seq(1e7);
    if (Math.hypot(far[0] - limit[0], far[1] - limit[1]) > 1e-5) throw new Error(`${tag}：点列不收敛到 ${limit}`);
    return false;
  }
  if (!c.closedReason || c.bound === undefined) throw new Error(`${tag}：没有给出闭的理由或界`);
  // 有界的抽查：[−500, 500]² 上步长 0.25 的格点，属于集合的都在 |p| ≤ R 里；再在 360 个方向上查半径 10^k 的点
  let members = 0;
  for (let i = -2000; i <= 2000; i++)
    for (let j = -2000; j <= 2000; j++) {
      const p: Pt = [i / 4, j / 4];
      if (c.has(p)) {
        members++;
        if (norm(p) > c.bound + 1e-9) throw new Error(`${tag}：格点 ${p} 超出声称的界 ${c.bound}`);
      }
    }
  for (let a = 0; a < 360; a++)
    for (let k = 0; k <= 9; k++) {
      const r = Math.max(c.bound * 1.01, 10 ** k);
      const t = (a * Math.PI) / 180;
      const p: Pt = [r * Math.cos(t), r * Math.sin(t)];
      if (c.has(p)) throw new Error(`${tag}：远处的点 ${p} 在集合里`);
    }
  if (members === 0) throw new Error(`${tag}：格点上一个点也没有，抽查无效`);
  return true;
}

function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- p1 ----
const P1: SetCase[] = [
  {
    name: 'B 上半圆周去掉两端',
    // (cos t, sin t)，0 < t < π：在单位圆上、y > 0
    has: ([x, y]) => Math.abs(x * x + y * y - 1) < 1e-9 && y > 0,
    notClosed: { seq: (n) => [Math.cos(1 / n), Math.sin(1 / n)], limit: [1, 0] },
  },
  {
    name: 'A 圆周并上 (2, 0)',
    has: ([x, y]) => Math.abs(x * x + y * y - 1) < 1e-9 || (x === 2 && y === 0),
    closedReason: '圆周是 x²+y²−1 = 0（两个 ≤），并上单点 (x−2)²+y² ≤ 0，有限并',
    bound: 2,
  },
  {
    name: 'C y ≥ x²',
    has: ([x, y]) => y >= x * x,
    unbounded: (n) => [0, n],
  },
  {
    name: 'D 抛物线弧',
    has: ([x, y]) => Math.abs(y - x * x) < 1e-9 && x >= -1 && x <= 1,
    closedReason: 'y − x² = 0 与 x² ≤ 1 的交',
    bound: Math.SQRT2,
  },
  {
    name: 'E x² ≤ y < 1',
    has: ([x, y]) => x * x <= y && y < 1,
    notClosed: { seq: (n) => [0, 1 - 1 / (n + 1)], limit: [0, 1] },
  },
];

// ---- p3 ----
const P3: SetCase[] = [
  {
    name: 'A eˣ + eʸ ≤ 3',
    has: ([x, y]) => Math.exp(x) + Math.exp(y) <= 3,
    unbounded: (n) => [-n, 0], // e^(−n) + 1 ≤ 3
  },
  {
    name: 'B x²y² ≤ 1, |x| ≤ 5',
    has: ([x, y]) => x * x * y * y <= 1 && Math.abs(x) <= 5,
    unbounded: (n) => [0, n],
  },
  {
    name: 'C x⁴ + y⁴ ≤ 1',
    has: ([x, y]) => x ** 4 + y ** 4 <= 1,
    closedReason: 'x⁴ + y⁴ ≤ 1',
    bound: Math.SQRT2, // |x|, |y| ≤ 1
  },
  {
    name: 'D 开圆盘并上半圆周',
    has: ([x, y]) => x * x + y * y < 1 || (Math.abs(x * x + y * y - 1) < 1e-9 && y >= 0),
    notClosed: { seq: (n) => [0, -1 + 1 / (n + 1)], limit: [0, -1] },
  },
  {
    name: 'E x² − y² ≤ 1, x² + y² ≤ 9',
    has: ([x, y]) => x * x - y * y <= 1 && x * x + y * y <= 9,
    closedReason: '两个 ≤ 的交',
    bound: 3,
  },
];

// ---- p4（复核时按改过的题面重写）：甲 S₁ = [0, 360) × [0, 90]，乙 S₂ = [0, 360] × [0, 90]；(α, β) 是法线的方位角（从正北起）、仰角 ----
const S1: SetCase = {
  name: 'S₁ = [0, 360) × [0, 90]',
  has: ([a, b]) => a >= 0 && a < 360 && b >= 0 && b <= 90,
  notClosed: { seq: (n) => [360 - 1 / n, 0], limit: [360, 0] },
};
const S2: SetCase = {
  name: 'S₂ = [0, 360] × [0, 90]',
  has: ([a, b]) => a >= 0 && a <= 360 && b >= 0 && b <= 90,
  closedReason: '四个 ≤ 的交',
  bound: Math.hypot(360, 90),
};
const DEG = Math.PI / 180;
/** 法线方向的单位向量（东、北、上）：方位角从正北起算，仰角从水平面起算。 */
function normal(a: number, b: number): [number, number, number] {
  return [Math.cos(b * DEG) * Math.sin(a * DEG), Math.cos(b * DEG) * Math.cos(a * DEG), Math.sin(b * DEG)];
}
function sameDir(p: [number, number, number], q: [number, number, number]): boolean {
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1e-12;
}
/** 方位角、仰角的检验网格：步长 0.5°，两端都取到。 */
function grid(alphaMax: number, alphaClosed: boolean): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= 720; i++) {
    const a = i / 2;
    if (a > alphaMax || (!alphaClosed && a === alphaMax)) continue;
    for (let j = 0; j <= 180; j++) pts.push([a, j / 2]);
  }
  return pts;
}
function judgeP4(): boolean[] {
  const A = judge(S1, 'p4 选项 B（S₁）');
  const B = judge(S2, 'p4 选项 A（S₂）');
  // C：S₂ 里 β = 90 的点代表的朝向都一样（都朝正上方）
  const top = normal(0, 90);
  let C = true;
  for (let i = 0; i <= 720; i++) if (!sameDir(normal(i / 2, 90), top)) C = false;
  // D：S₂ 里不同的点代表不同的朝向？在网格上找两个不同的点同一个朝向
  const seen = new Map<string, Pt>();
  let D = true;
  let witness = '';
  for (const p of grid(360, true)) {
    const v = normal(p[0], p[1]).map((t) => Math.round(t * 1e9) / 1e9).join(',');
    const q = seen.get(v);
    if (q && (q[0] !== p[0] || q[1] !== p[1])) {
      D = false;
      if (!witness) witness = `(${q[0]}, ${q[1]}) 与 (${p[0]}, ${p[1]})`;
    } else seen.set(v, p);
  }
  console.log(`    p4 选项 D 的反例（网格上找到的第一对）：${witness}`);
  // E：两种支架能转到的朝向一样（S₂ 多出的 α = 360 的点，朝向和 α = 0 的相同），而 A、B 一真一假
  let sameImage = true;
  for (let j = 0; j <= 180; j++) if (!sameDir(normal(360, j / 2), normal(0, j / 2))) sameImage = false;
  const E = sameImage && A !== B;
  return [B, A, C, D, E]; // 并回后选项 A、B 对调过：现在 A 是 S₂，B 是 S₁
}

// ---- p2：椭圆 x²/4 + y² ≤ 1 在 d₁ 下的直径（任意两点 d₁ 的最大值） ----
function d1(p: Pt, q: Pt): number {
  return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]);
}
function d2(p: Pt, q: Pt): number {
  return Math.hypot(p[0] - q[0], p[1] - q[1]);
}
function onEllipse(t: number): Pt {
  return [2 * Math.cos(t), Math.sin(t)];
}

/** 两点都在边界上取（d₁、d₂ 都是凸函数，最大值在凸集的边界上取到）；先粗扫全部点对，再在最好的一对附近细扫。 */
function diameter(d: (p: Pt, q: Pt) => number): { value: number; s: number; t: number } {
  const N = 3000;
  let best = { value: -1, s: 0, t: 0 };
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const s = (2 * Math.PI * i) / N;
      const t = (2 * Math.PI * j) / N;
      const v = d(onEllipse(s), onEllipse(t));
      if (v > best.value) best = { value: v, s, t };
    }
  let h = (2 * Math.PI) / N;
  for (let round = 0; round < 30; round++) {
    const c = best;
    for (let i = -10; i <= 10; i++)
      for (let j = -10; j <= 10; j++) {
        const s = c.s + (i * h) / 10;
        const t = c.t + (j * h) / 10;
        const v = d(onEllipse(s), onEllipse(t));
        if (v > best.value) best = { value: v, s, t };
      }
    h /= 5;
  }
  return best;
}

/** 内部的点也抽查一遍：随机取椭圆里的点对，d₁ 都不超过算出的直径。 */
function interiorCheck(dia: number): void {
  let seed = 12345;
  const rnd = (): number => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const sample = (): Pt => {
    for (;;) {
      const p: Pt = [4 * rnd() - 2, 2 * rnd() - 1];
      if (p[0] ** 2 / 4 + p[1] ** 2 <= 1) return p;
    }
  };
  for (let k = 0; k < 200_000; k++) {
    if (d1(sample(), sample()) > dia + 1e-12) throw new Error('p2：内部点对超过了边界上算出的最大值');
  }
}

export const verification: Verification = {
  lesson: 'math.topology.heine-borel',
  notes: {
    p1:
      '逐项按「有界并且是闭集」判，不紧致的给见证并由脚本核对：B 在单位圆上取 (cos(1/n), sin(1/n)) → (1, 0)，极限的 y = 0 不在集合里；' +
      'C 取 (0, n)，无界；E 取 (0, 1 − 1/(n+1)) → (0, 1)，y < 1 取不到。紧致的 A（圆周与单点，界 2）、D（y = x²、|x| ≤ 1，界 √2）由「=」「≤」定出，是闭集；' +
      '界在 [−500, 500]² 步长 0.25 的格点和 360 个方向上半径 1 到 10⁹ 的点上抽查。',
    p2:
      '在椭圆边界 (2cos s, sin s)、(2cos t, sin t) 上取 3000 × 3000 个点对求 d₁ 的最大值，再在最好的一对附近逐轮细扫；' +
      '另取 20 万对内部的随机点，都不超过它。得 4.472136，在 s ≈ 0.4636（= arctan ½）与它的对径点取到，即 ±(4/√5, 1/√5)，和支撑函数的手算 2·√(2² + 1²) = 2√5 一致。' +
      '对照：d₂ 下的最大值是长轴 4（脚本同样算出），所以按 d₂ 算会得 4。照题面保留三位小数填 4.472，和 2√5 差 1.4 × 10⁻⁴。',
    p3:
      'A 取 (−n, 0)：e^(−n) + 1 ≤ 3，无界；B 取 (0, n)：x = 0 时 y 任意，无界；D 取 (0, −1 + 1/(n+1)) → (0, −1)，下半圆周不在集合里，不闭。' +
      'C（x⁴ + y⁴ ≤ 1，|x|、|y| ≤ 1）、E（两个 ≤，在半径 3 的圆盘里）是闭集、有界，界同 p1 那样抽查。',
    p4:
      '（复核时按改过的题面重写；并回后选项 A、B 对调过）B：S₁ 里 (360 − 1/n, 0) → (360, 0)，不在 S₁ 里，不闭，不紧致；A：S₂ 是闭长方体，有界闭，紧致（界同 p1 那样抽查）。' +
      '朝向按法线单位向量 (cos β sin α, cos β cos α, sin β)（东、北、上，方位角从正北起）算：C 在 α 步长 0.5° 上逐个核 β = 90 的点都是 (0, 0, 1)，对；' +
      'D 在 S₂ 的 0.5° 网格上找到同一朝向的两个不同点（脚本先碰到的是 (0, 90) 与 (0.5, 90)；(0, β) 与 (360, β) 也是），不对；E 核 α = 360 与 α = 0 的朝向逐个相同（两种支架朝向一样），且 A、B 一真一假，对。',
  },
  compute() {
    // 并回后第 1 题的选项 A、B 对调过：题面的次序是 P1[1]、P1[0]、P1[2]……
    const p1 = trueOptions([P1[1], P1[0], ...P1.slice(2)].map((c, i) => judge(c, `p1 ${'ABCDE'[i]}（${c.name}）`)));
    const p3 = trueOptions(P3.map((c, i) => judge(c, `p3 ${'ABCDE'[i]}（${c.name}）`)));
    const p4 = trueOptions(judgeP4());

    const best1 = diameter(d1);
    const best2 = diameter(d2);
    interiorCheck(best1.value);
    if (Math.abs(best1.value - 2 * Math.sqrt(5)) > 1e-9) throw new Error(`p2：数值最大值 ${best1.value} 和 2√5 对不上`);
    if (Math.abs(best2.value - 4) > 1e-9) throw new Error(`p2：d₂ 下的最大值 ${best2.value} 不是 4`);
    console.log(`    p2：d₁ 下最大 ${best1.value.toFixed(9)}（s = ${best1.s.toFixed(4)}，t = ${best1.t.toFixed(4)}）；d₂ 下最大 ${best2.value.toFixed(9)}`);
    // 照题面保留三位小数，按判题规则 |x − a| ≤ max(abs, rel·|a|) 试填（abs 取 5e-4，rel 取默认 1e-3）
    const typed = Math.round(best1.value * 1000) / 1000;
    const tol = Math.max(5e-4, 1e-3 * best1.value);
    console.log(`    p2：照题面填 ${typed}，差 ${Math.abs(typed - best1.value).toExponential(2)}，容差 ${tol.toExponential(2)}，${Math.abs(typed - best1.value) <= tol ? '判对' : '判错'}`);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: best1.value },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
