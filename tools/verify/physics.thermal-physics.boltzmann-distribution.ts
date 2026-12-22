// 独立验算 physics.thermal-physics.boltzmann-distribution 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.boltzmann-distribution.ts
// 第 1 题不直接用玻尔兹曼因子：把一个分子和许多同样的振子放在一起，数热库剩下的分法；第 3、4 题把微观态逐个（或逐能级）归一化后用二分法找温度。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 各个微观态的概率：energies 以 k_B 为单位（开），T 以开为单位。 */
function probs(energies: number[], T: number): number[] {
  const low = Math.min(...energies);
  const w = energies.map((e) => Math.exp(-(e - low) / T));
  const z = w.reduce((s, x) => s + x, 0);
  return w.map((x) => x / z);
}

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

export const verification: Verification = {
  lesson: 'physics.thermal-physics.boltzmann-distribution',
  notes: {
    p1:
      '热库取 N 个和弯曲振动一份能量相同的振子（N = 10⁵、10⁶、10⁷），共 q 份，q 由平均份数定，使热库的温度是 300 K；' +
      '系统多拿一份时热库的分法数之比是 q/(q+N−1)，再把两种振动里恰有一份的微观态逐个数出来。N 增大时三位有效数字不变。',
    p2:
      '检验的系统：能量（开）[0, 100, 100, 100]、[0, 100, 100, 1000 重复 50 个]、[−50, 0, 20, 20, 300]，温度 10 到 10⁷ K。' +
      'A：第一个系统 300 K；B：两种不同的热库（振子固体，每份能量不同，温度相同）数分法比较；C：逐个比；D：最高温度时各概率和 1/n 之差；E：第二个系统里能量居中的微观态，温度升高时概率先升后降。',
    p3: '前三级的微观态逐个列出（1、3、5 个），归一化后对 T 二分，使第二级和最低级的总概率之比为 1.50，再算第三级和最低级之比。',
    p4: '展开的总概率在对数里算（45·ln10 − E/RT），对 T 二分到两边各占一半；另用 300 K、400 K 核对低温折叠、高温展开。',
  },
  compute() {
    // p1
    const quantum = 0.0827;
    const kT = 8.617e-5 * 300;
    const mean = 1 / (Math.exp(quantum / kT) - 1);
    const ratios = [1e5, 1e6, 1e7].map((N) => {
      const q = Math.round(N * mean);
      const perState = q / (q + N - 1); // Ω(q−1)/Ω(q)
      let count = 0;
      for (let a = 0; a <= 1; a++) for (let b = 0; b <= 1; b++) if (a + b === 1) count++;
      return count * perState;
    });
    check(ratios.every((r) => r.toPrecision(3) === ratios[2].toPrecision(3)), 'p1 和热库多大无关');
    const p1 = 2 * Math.exp(-quantum / kT);
    check(Math.abs(p1 / ratios[2] - 1) < 1e-4, 'p1 数分法和指数式一致');

    // p2
    const sysA = [0, 100, 100, 100];
    const sysE = [0, 100, 100, ...Array.from({ length: 50 }, () => 1000)];
    const sysC = [-50, 0, 20, 20, 300];
    const a300 = probs(sysA, 300);
    const optA = a300[0] > a300[1] + a300[2] + a300[3];
    // B：两种热库，每份能量 ε1、ε2（开），温度都是 T，系统多拿 100 开（ε1 的 2 份、ε2 的 5 份）
    const loss = (eps: number, T: number, N: number, k: number): number => {
      const q = Math.round(N / (Math.exp(eps / T) - 1));
      let r = 1;
      for (let j = 0; j < k; j++) r *= (q - j) / (q - j + N - 1);
      return r;
    };
    const optB = Math.abs(loss(50, 300, 1e7, 2) / loss(20, 300, 1e7, 5) - 1) > 1e-4;
    const temps = [10, 100, 300, 1000, 1e4, 1e7];
    const optC = [sysA, sysE, sysC].every((s) =>
      temps.every((T) => {
        const p = probs(s, T);
        return s.every((e, i) => s.every((f, j) => e !== f || p[i] === p[j]));
      }),
    );
    const optD = [sysA, sysE, sysC].every((s) => probs(s, 1e7).every((x) => Math.abs(x * s.length - 1) < 1e-3));
    const mid = [50, 100, 200, 300, 500, 1000, 1e4].map((T) => probs(sysE, T)[1]);
    const optE = mid.every((x, i) => i === 0 || x > mid[i - 1]);
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const co = [0, ...Array.from({ length: 3 }, () => 5.53), ...Array.from({ length: 5 }, () => 16.59)];
    const level = (T: number, from: number, to: number): number =>
      probs(co, T).slice(from, to).reduce((s, x) => s + x, 0);
    const T3 = bisect((T) => level(T, 1, 4) / level(T, 0, 1) - 1.5, 1, 100);
    const r3 = level(T3, 4, 9) / level(T3, 0, 1);

    // p4
    const lnOdds = (T: number): number => 45 * Math.log(10) - 300e3 / (8.314 * T);
    check(lnOdds(300) < 0 && lnOdds(400) > 0, 'p4 低温折叠、高温展开');
    const p4 = bisect((T) => 1 / (1 + Math.exp(-lnOdds(T))) - 0.5, 200, 600);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [T3, r3] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(verification.compute());
  process.exitCode = runVerification(verification) ? 0 : 1;
}
