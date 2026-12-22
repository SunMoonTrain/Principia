// 独立验算 physics.thermal-physics.ising-model 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.ising-model.ts
// p1 在一块真的蜂窝格子上逐对加能量；p2–p4 只用一个自旋在有效场里的两个玻尔兹曼因子和「给定 m 时的自由能」的数值最小化，
// 不套讲解的 k_B·T_c = zJ、双曲正切、平方根近似和居里-外斯公式，临界温度由「0 是不是谷底」二分出来。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}
const near = (a: number, b: number, rel: number): boolean => Math.abs(a - b) <= rel * Math.abs(b);

/** 单调函数 f 在 [a, b] 上的零点。 */
function bisect(f: (x: number) => number, a: number, b: number): number {
  let [lo, hi] = [a, b];
  const sign = Math.sign(f(lo));
  check(sign !== Math.sign(f(hi)), '二分法两端异号');
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (Math.sign(f(m)) === sign) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/** 蜂窝格子（L×L 个原胞，每胞两个格点，周期边界）的每一对邻居。 */
function honeycombPairs(L: number): [number, number][] {
  const id = (x: number, y: number, k: number): number => 2 * (((x + L) % L) * L + ((y + L) % L)) + k;
  const pairs: [number, number][] = [];
  for (let x = 0; x < L; x++)
    for (let y = 0; y < L; y++)
      for (const [dx, dy] of [[0, 0], [-1, 0], [0, -1]]) pairs.push([id(x, y, 0), id(x + dx, y + dy, 1)]);
  return pairs;
}
const isingEnergy = (pairs: [number, number][], s: number[], J: number): number =>
  pairs.reduce((e, [i, j]) => e - J * s[i] * s[j], 0);

/** 一个自旋在有效场 h 里的平均值；h、T 同一单位（J/k_B = 1）。 */
const spinMean = (h: number, T: number): number => {
  const up = Math.exp(h / T);
  const down = Math.exp(-h / T);
  return (up - down) / (up + down);
};
const xlogx = (p: number): number => (p > 0 ? p * Math.log(p) : 0);
/** 每个自旋的熵（k_B）。 */
const entropy = (m: number): number => -xlogx((1 + m) / 2) - xlogx((1 - m) / 2);
/** 给定平均自旋 m 时每个自旋的平均场自由能，J = k_B = 1。 */
const freeEnergy = (m: number, z: number, b: number, T: number): number => (-z * m * m) / 2 - b * m - T * entropy(m);

/** 在 [a, b] 上先粗扫、再三分，求自由能最小处。 */
function minimum(z: number, b: number, T: number, lo = -1, hi = 1): number {
  const n = 4000;
  let best = 0;
  let value = Infinity;
  for (let i = 0; i <= n; i++) {
    const m = lo + ((hi - lo) * i) / n;
    const f = freeEnergy(m, z, b, T);
    if (f < value) [best, value] = [m, f];
  }
  let [l, r] = [Math.max(lo, best - (hi - lo) / n), Math.min(hi, best + (hi - lo) / n)];
  for (let i = 0; i < 100; i++) {
    const [p, q] = [l + (r - l) / 3, r - (r - l) / 3];
    if (freeEnergy(p, z, b, T) < freeEnergy(q, z, b, T)) r = q;
    else l = p;
  }
  return (l + r) / 2;
}
/** 临界温度：0 由坡顶变成谷底的那个温度（比 F(±d) 和 F(0)）。 */
const critical = (z: number): number =>
  bisect((T) => freeEnergy(1e-3, z, 0, T) - freeEnergy(0, z, 0, T), 0.1 * z, 3 * z);
/** 自洽：平均值反复代回去，从 start 出发走到不动为止。 */
function settle(z: number, b: number, T: number, start: number): number {
  let m = start;
  for (let i = 0; i < 200000; i++) {
    const next = spinMean(z * m + b, T);
    if (Math.abs(next - m) < 1e-15) return next;
    m = next;
  }
  return m;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.ising-model',
  notes: {
    p1: '在 6×6 个原胞的周期蜂窝格子上，把每一对邻居的能量加起来，逐个翻一个自旋，比较玻尔兹曼因子。',
    p2:
      '检验的例子：z = 3、4、6、8、12。A：由 0 是不是谷底二分出临界温度，比 z = 12 和 8；' +
      'B：在 0.3、0.6、0.9 T_c 看 m = 0 是不是自由能的谷；C：z = 12 和 8 各取自己 T_c 的 0.6 倍（另看 0.3、0.9），比自由能谷底的 m；D：1.2 T_c 和 2 T_c 的熵；' +
      'E：0.5、0.8 T_c 加 −0.01 zJ 的场，从正的 m₀ 出发自洽迭代，看停在哪一边，再看两边是不是都有谷。',
    p3: '对温度二分，使自由能最小处的 m 等于 0.8，温度以临界温度为单位，再乘 627。',
    p4: '对临界温度二分：在 10⁻⁷ T_c 的弱场里自洽迭代出两个温度的 m，使两者之比是 2；再和 z = 0 的自旋比。',
  },
  compute() {
    // p1
    const L = 6;
    const pairs = honeycombPairs(L);
    const up = Array.from({ length: 2 * L * L }, () => 1);
    const e0 = isingEnergy(pairs, up, 30);
    const ratios = up.map((_, k) => {
      const s = up.map((v, i) => (i === k ? -v : v));
      return Math.exp(-(isingEnergy(pairs, s, 30) - e0) / 30);
    });
    check(ratios.every((r) => near(r, ratios[0], 1e-12)), 'p1 翻哪一个都一样');
    const p1 = ratios[0] * 1e3;

    // p2
    const zs = [3, 4, 6, 8, 12];
    const optA = near(critical(12) / critical(8), 1.5, 1e-4);
    // 三种状态各占三分之一，至少要三处都是谷
    const optB = zs.every((z) =>
      [0.3, 0.6, 0.9].every((t) => {
        const T = t * critical(z);
        return freeEnergy(0, z, 0, T) <= Math.min(freeEnergy(1e-2, z, 0, T), freeEnergy(-1e-2, z, 0, T));
      }),
    );
    // 没有外场，z = 12 和 z = 8 各取自己临界温度的 t 倍，比正的一边谷底的 m；题面是 0.6，另两处看是不是碰巧
    const spontaneous = (z: number, t: number): number => {
      const T = t * critical(z);
      const m = minimum(z, 0, T, 0, 1);
      check(near(m, settle(z, 0, T, 1), 1e-5), 'p2 C 谷底满足自洽方程');
      return m;
    };
    const larger = [0.6, 0.3, 0.9].map((t) => spontaneous(12, t) > spontaneous(8, t) * (1 + 1e-4));
    check(larger.every((v) => v === larger[0]), 'p2 C 在三处结论相同');
    const optC = larger[0];
    const optD = zs.every((z) => {
      const Tc = critical(z);
      const s = [1.2, 2].map((t) => entropy(minimum(z, 0, t * Tc)));
      return Math.abs(s[0] - s[1]) < 1e-9;
    });
    const optE = zs.every((z) =>
      [0.5, 0.8].every((t) => {
        const T = t * critical(z);
        const b = -0.01 * z;
        const m0 = settle(z, 0, T, 1);
        const m = settle(z, b, T, m0);
        const valley = minimum(z, b, T, 0.1, 1);
        // 停在正的一边，那里是谷，只是比负的一边浅
        return m > 0.1 && near(m, valley, 1e-5) && freeEnergy(m, z, b, T) > freeEnergy(minimum(z, b, T), z, b, T);
      }),
    );
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const z3 = 12;
    const Tc3 = critical(z3);
    const t3 = bisect((t) => minimum(z3, 0, t * Tc3, 0, 1) - 0.8, 0.3, 0.99);
    check(near(settle(z3, 0, t3 * Tc3, 1), 0.8, 1e-5), 'p3 自洽迭代给出同一个 m');
    const p3 = 627 * t3;

    // p4：以 J/k_B = Tc/z 开为单位
    const z4 = 8;
    const c4 = bisect((T) => settle(z4, 0, T, 1e-3) - 5e-4, 0.9 * z4, 1.1 * z4);
    const response = (T: number, Tc: number, z: number): number => {
      const b = 1e-7 * z4;
      return settle(z, b, (T / Tc) * z4, 0) / b;
    };
    check(near(c4, z4, 1e-3), 'p4 临界温度的单位');
    const Tc = bisect((x) => response(360, x, z4) / response(420, x, z4) - 2, 100, 355);
    const gain = response(360, Tc, z4) / response(360, Tc, 0);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [Tc, gain] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
