// 独立验算 physics.thermal-physics.bose-einstein-condensation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.bose-einstein-condensation.ts
// 不套 2.612、0.941 和两条比例的式子：第 1、2 题对硬墙箱、谐振子阱的能级逐个状态求和，按总数定化学势；
// 第 3 题对阱的能级数值积分，用逐级求和核对；第 4 题对动量做数值积分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 一组能级：[从最低的状态算起的能量 / k_BT, 状态数]，第一项是最低的状态。 */
type Levels = [number, number][];

const total = (levels: Levels, d: number): number => levels.reduce((s, [x, g]) => s + g / Math.expm1(x + d), 0);
/** 激发态各自装到上限（化学势等于最低的能级）时的总数。 */
const capacity = (levels: Levels): number => total(levels.slice(1), 0);

/** 由总数 N 定 (ε₀ − μ)/k_BT，返回最低的状态平均占的个数。 */
function ground(levels: Levels, N: number): { n0: number; d: number } {
  let [lo, hi] = [1e-9, 60];
  for (let i = 0; i < 44; i++) {
    const c = Math.sqrt(lo * hi);
    if (total(levels, c) > N) lo = c;
    else hi = c;
  }
  return { n0: 1 / Math.expm1(lo), d: lo };
}

const CUT = 32;

const counts = new Map<number, Float64Array>();
/** Σn² = s 的编号组数，dim 个编号都从 1 起；留着最大的一张表反复用。 */
function squares(dim: number, top: number): Float64Array {
  const cached = counts.get(dim);
  if (cached && cached.length > top) return cached;
  let count = new Float64Array(top + 1);
  count[0] = 1;
  for (let k = 0; k < dim; k++) {
    const next = new Float64Array(top + 1);
    for (let s = 0; s <= top; s++) {
      if (count[s] === 0) continue;
      for (let n = 1; s + n * n <= top; n++) next[s + n * n] += count[s];
    }
    count = next;
  }
  counts.set(dim, count);
  return count;
}

/** 硬墙的 dim 维等边箱，边长是热波长的 R 倍：ε/k_BT = (π/4)(Σn²)/R²，n 从 1 起。 */
function box(dim: 2 | 3, R: number): Levels {
  const a = Math.PI / 4 / (R * R);
  const top = Math.floor(CUT / a) + dim;
  const count = squares(dim, top);
  const levels: Levels = [];
  for (let s = dim; s <= top; s++) if (count[s] > 0) levels.push([a * (s - dim), count[s]]);
  return levels;
}

/** 三个方向一样松紧的谐振子阱，间隔 / k_BT = a。 */
function trap(a: number): Levels {
  const levels: Levels = [];
  for (let n = 0; n * a < CUT + 10; n++) levels.push([n * a, ((n + 1) * (n + 2)) / 2]);
  return levels;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.bose-einstein-condensation',
  notes: {
    p1:
      '硬墙立方箱逐个状态求和，按总数定化学势：先调箱子边长（以热波长为单位），使 5.00×10⁶ 个里正好 40% 在基态，再放到 8.00×10⁶ 个重新定化学势。' +
      '有限箱的误差只来自第一次放入时化学势还差的一点，小于 10⁻³。',
    p2:
      'A：硬墙箱先调到三成在基态，体积乘 2，比较基态占的比例；箱取两种大小。B：谐振子阱逐级求和，激发态上限等于 N 的温度，N 和 8N 之比。' +
      'C：硬墙箱取 (N/V)λ³ = 1.05、1.2、1.5（热波长都超过间距），N 取 10⁵ 和 10⁶，基态的比例都在 10⁻⁴ 以下，N 越大越小，所以「只要超过」不成立。D：钠、铷同体积同温度，比较逐个求和的激发态上限。E：硬墙的方箱，Nλ²/L² = 2，N 由 10³ 到 10⁶，基态的比例一路降到 0。',
    p3: '谐振子阱：逐级的状态数在间隔趋于 0 时成了 x²/2，数值积分得容量，并用 a = 0.005、0.0025 的逐级求和外推核对；再由 80000 个激发态原子反解 k_BT。阱的三个频率只以几何平均进来，用各向同性的阱代替，另用 1∶1∶2.828 的阱核过同一个极限。',
    p4: '容量按动量积分：n = (4π/h³)∫p²dp/(e^{p²/2mk_BT} − 1)，数值积分后反解温度；第（2）问每个内部状态只有三分之一。',
  },
  compute() {
    // p1
    let [lo, hi] = [90, 125];
    for (let i = 0; i < 16; i++) {
      const R = (lo + hi) / 2;
      if (ground(box(3, R), 5e6).n0 > 0.4 * 5e6) lo = R;
      else hi = R;
    }
    const lv = box(3, lo);
    const start = ground(lv, 5e6);
    check(Math.abs(start.n0 / 5e6 - 0.4) < 1e-3, 'p1 起始的比例是 40%');
    const after = ground(lv, 8e6);
    const p1sum = after.n0 / 8e6;
    // 极限里激发态的个数不变
    const p1 = (0.4 * 5e6 + 3e6) / 8e6;
    check(Math.abs(p1sum - p1) < 1e-3, 'p1 逐个求和和极限一致');

    // p2
    const fractionsA = [30, 60].map((R) => {
      const before = box(3, R);
      const N = capacity(before) / 0.7;
      const doubled = box(3, R * Math.cbrt(2));
      return [ground(before, N).n0 / N, ground(doubled, N).n0 / N];
    });
    check(fractionsA.every(([a]) => Math.abs(a - 0.3) < 0.02), 'p2 A 原来约三成');
    const optA = fractionsA.every(([, b]) => b < 0.01) && fractionsA[1][1] < fractionsA[0][1];
    const critical = (N: number): number => {
      let [l, h] = [1e-4, 1];
      for (let i = 0; i < 60; i++) {
        const a = Math.sqrt(l * h);
        if (capacity(trap(a)) > N) l = a;
        else h = a;
      }
      return 1 / l;
    };
    const ratio = critical(8e8) / critical(1e8);
    const optB = Math.abs(ratio - 2) < 0.01;
    // 热波长超过间距，就是 (N/V)λ³ > 1；取刚超过到 1.5，看基态占的比例，原子数取两种
    const beyond = [1.05, 1.2, 1.5].map((x) => [1e5, 1e6].map((N) => ground(box(3, Math.cbrt(N / x)), N).n0 / N));
    check(beyond.every(([a, b]) => b < a / 4), 'p2 C 原子越多，基态占的比例越小');
    const optC = beyond.every(([, b]) => b > 0.01);
    const lambdaRatio = Math.sqrt(86.909 / 22.99); // 钠的热波长比铷长
    const optD = capacity(box(3, 60 / lambdaRatio)) > capacity(box(3, 60));
    const flat = [1e3, 1e4, 1e5, 1e6].map((N) => ground(box(2, Math.sqrt(N / 2)), N).n0 / N);
    check(flat.every((f, i) => i === 0 || f < flat[i - 1] / 4), 'p2 E 比例一路降');
    const optE = flat[3] > 1e-3;
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const h = 6.626e-34;
    const kB = 1.381e-23;
    const scaled = (a: number): number => capacity(trap(a)) * a ** 3;
    // 间隔趋于 0 的极限：∫ (x²/2)/(eˣ − 1) dx，中点法
    let c3 = 0;
    for (let i = 0; i < 40000; i++) {
      const x = (i + 0.5) * 1e-3;
      c3 += ((x * x) / 2 / Math.expm1(x)) * 1e-3;
    }
    // 逐级求和的误差和 a 成正比，两点外推消去它，和积分比
    check(Math.abs(2 * scaled(0.0025) - scaled(0.005) - c3) < 1e-3, 'p3 逐级求和趋于同一个极限');
    // 拉长的阱：1∶1∶2√2，几何平均是 √2
    const aniso = (a: number): number => {
      const c = 2 * Math.SQRT2;
      let s = 0;
      for (let k = 0; k * c * a < 40; k++)
        for (let n = k === 0 ? 1 : 0; (n + k * c) * a < 40; n++) s += (n + 1) / Math.expm1((n + k * c) * a);
      return s * (a * Math.SQRT2) ** 3;
    };
    check(Math.abs(2 * aniso(0.005) - aniso(0.01) - c3) < 2e-3, 'p3 拉长的阱同一个极限');
    const excited = 3e5 * (2 / 3) * 0.4;
    const p3 = ((h * 80) / kB) * Math.cbrt(excited / c3) * 1e9;

    // p4
    const me = 9.109e-31;
    const density = (T: number): number => {
      const p0 = Math.sqrt(2 * 2 * me * kB * T);
      const M = 7000;
      const du = 7 / M;
      let s = 0;
      for (let i = 0; i < M; i++) {
        const u = (i + 0.5) * du;
        s += ((u * u) / Math.expm1(u * u)) * du;
      }
      return ((4 * Math.PI) / h ** 3) * p0 ** 3 * s;
    };
    const invert = (n: number): number => {
      let [l, u] = [0.01, 1000];
      for (let i = 0; i < 80; i++) {
        const T = (l + u) / 2;
        if (density(T) > n) u = T;
        else l = T;
      }
      return l;
    };
    const p4 = [invert(1e24), invert(1e24 / 3)];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
