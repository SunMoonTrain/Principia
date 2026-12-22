// 独立验算 physics.thermal-physics.paramagnetism 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.paramagnetism.ts
// 磁化、内能、熵一律由各能级的概率直接加出来，热容用数值差分，温度用二分法反解；不套讲解的 tanh、cosh 式子，也不用「B/T 不变」。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 各个微观态的概率；energies 和 T 用同一个单位（开）。 */
function probs(energies: number[], T: number): number[] {
  const low = Math.min(...energies);
  const w = energies.map((e) => Math.exp(-(e - low) / T));
  const z = w.reduce((s, x) => s + x, 0);
  return w.map((x) => x / z);
}

const mean = (e: number[], T: number): number => probs(e, T).reduce((s, p, i) => s + p * e[i], 0);
/** 吉布斯熵，以 k_B 为单位。 */
const entropy = (e: number[], T: number): number =>
  -probs(e, T).reduce((s, p) => s + (p > 0 ? p * Math.log(p) : 0), 0);
/** 磁场不变时的热容，以 k_B 为单位。 */
const heat = (e: number[], T: number): number => {
  const h = 1e-4 * T;
  return (mean(e, T + h) - mean(e, T - h)) / (2 * h);
};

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

/** 两能级的磁矩：分量 ±m，磁场 B；m·B 以开为单位。 */
const pair = (mB: number): number[] => [-mB, mB];
/** 顺着的比逆着的多出的比例。 */
const excess = (mB: number, T: number): number => {
  const [up, down] = probs(pair(mB), T);
  return up - down;
};
const near = (a: number, b: number, rel: number): boolean => Math.abs(a - b) <= rel * Math.abs(b);

export const verification: Verification = {
  lesson: 'physics.thermal-physics.paramagnetism',
  notes: {
    p1: '两个能级的概率之差乘上磁矩密度；常量用题面的值。',
    p2:
      '检验的例子：磁矩 0.4、0.6717、1.3 K/T，磁场 0.5、1、4 T，温度 0.3、1、4 K。' +
      'A：减半磁场，由熵不变反解末温，比前后的热容（数值差分）；B：磁场为 0，温度降到 10⁻⁶ K，看差额；' +
      'C：两种磁矩相差 2 倍，300 K、0.1 T，比磁化；D：300 K 和 600 K 的热容之比；E：温度升到 10⁶ K，看平均能量离哪里近。',
    p3: '4.2 K 的差额乘 150，再对温度二分；居里定律那一问由「磁化和温度成反比」直接换算。',
    p4:
      '钆离子取 8 个等距能级（−7/2 到 7/2，g = 2），由熵不变对 b 二分；另取 2 个、4 个能级和不等距的能级各算一次，' +
      '确认 b 不依赖能级的个数；第二问同样由熵不变反解末温。',
  },
  compute() {
    // p1
    const muB = 9.27e-24;
    const kB = 1.38e-23;
    const p1 = (3.0e27 * muB * excess((muB * 1.0) / kB, 4.2)) / 1e3;

    // p2
    const mus = [0.4, 0.6717, 1.3];
    const fields = [0.5, 1, 4];
    const temps = [0.3, 1, 4];
    const all = (f: (m: number, B: number, T: number) => boolean): boolean =>
      mus.every((m) => fields.every((B) => temps.every((T) => f(m, B, T))));
    const optA = all((m, B, T) => {
      const s1 = entropy(pair(m * B), T);
      // 熵太接近 0 时反解不准，跳过
      if (s1 < 1e-6) return true;
      const T2 = bisect((t) => entropy(pair((m * B) / 2), t) - s1, T * 0.05, T * 1.5);
      return near(heat(pair((m * B) / 2), T2), heat(pair(m * B), T), 1e-4);
    });
    const optB = mus.every((m) => excess(m * 0, 1e-6) > 0.5);
    const ratioC = excess(2 * 0.6717 * 0.1, 300) * 2 / excess(0.6717 * 0.1, 300);
    const optC = near(ratioC, 4, 1e-3);
    const ratioD = heat(pair(0.6717), 600) / heat(pair(0.6717), 300);
    const optD = near(ratioD, 0.5, 0.1);
    check(near(ratioD, 0.25, 1e-3), 'p2 D 实际变为四分之一');
    const optE = all((m, B) => mean(pair(m * B), 1e6) > 0.5 * m * B);
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const mB3 = 0.6717 * 0.02;
    const reading = 150 * excess(mB3, 4.2);
    const p3a = bisect((t) => excess(mB3, t) - reading, 1e-3, 1) * 1000;
    const p3b = (4.2 / 150) * 1000;

    // p4：levels 是各能级的能量除以有效磁场（开每特斯拉）
    const solve = (levels: number[]): [number, number] => {
      const s = (Beff: number, T: number): number => entropy(levels.map((l) => l * Beff), T);
      const start = (b: number): number => s(Math.hypot(0.8, b), 1.5);
      const b = bisect((x) => s(x, 0.25) - start(x), 1e-3, 0.7);
      const b2 = b / 5;
      const T2 = bisect((t) => s(b2, t) - start(b2), 1e-3, 1.4);
      return [b, T2 * 1000];
    };
    const gd = Array.from({ length: 8 }, (_, i) => 2 * 0.6717 * (i - 3.5));
    const p4 = solve(gd);
    for (const other of [[-0.6717, 0.6717], [-2, -0.6, 0.6, 2], [-1.5, 0.2, 1.3]]) {
      const o = solve(other);
      check(near(o[0], p4[0], 1e-6) && near(o[1], p4[1], 1e-6), 'p4 不依赖能级的个数');
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [p3a, p3b] },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
