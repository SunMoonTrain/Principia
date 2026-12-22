// 独立验算 physics.thermal-physics.partition-function 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.partition-function.ts
// 自由能一律由概率算 U − TS（S 用吉布斯熵），不套 F = −k_B T ln Z；内能、热容由概率和数值差分算，不套讲解的导数公式。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const R = 8.314;

/** 各个微观态的概率：energies 以 k_B 为单位（开），T 以开为单位。 */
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
/** U − TS，以 k_B 为单位（开）。 */
const free = (e: number[], T: number): number => mean(e, T) - T * entropy(e, T);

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
  lesson: 'physics.thermal-physics.partition-function',
  notes: {
    p1:
      '造一个配分函数恰好是 109 的刚性转子（能级 J(J+1)θ、2J+1 重，θ 用二分法定），由概率算 U − TS；' +
      '另用一氧化碳的实际转动常数 1.9225 cm⁻¹ 核对 300 K 的 Z 约是 109。',
    p2:
      '检验的系统：能量（开）[0, 100, 250]、[−300, 0, 50, 50, 400]、[0, 200 重复 6 个]，体积按 E ∝ V^(−2/3) 变，温度 1 到 10⁵ K。' +
      'A：每个微观态换成 3 个，比 U 和 p（概率平均的 −dE/dV）；B：T = 1 K、0.1 K 的 U − TS 和最低能量比；C：添两个 2000 开的微观态；' +
      'D：[−300, 0, 50, 50, 400] 和 [0, 100, 250] 在 100 K；E：逐个温度比吉布斯熵和 ln Ω。',
    p3: '三个微观态归一化，对能量差二分到反式占 75%，再直接算 400 K 的概率和两个温度的平均能量之差。',
    p4: '一个格点两个微观态，概率直接归一化；热容用平均能量在 1200 K 附近的中心差分。',
  },
  compute() {
    // p1
    const rotor = (theta: number): number[] => {
      const e: number[] = [];
      for (let J = 0; J < 90; J++) for (let m = -J; m <= J; m++) e.push(J * (J + 1) * theta);
      return e;
    };
    const zOf = (e: number[], T: number): number => e.reduce((s, x) => s + Math.exp(-x / T), 0);
    check(zOf(rotor(1.9225 * 1.438777), 300).toFixed(0) === '109', 'p1 一氧化碳 300 K 的 Z 约 109');
    const theta = bisect((th) => zOf(rotor(th), 300) - 109, 1, 6);
    const p1 = (R * free(rotor(theta), 300)) / 1000;

    // p2
    const s1 = [0, 100, 250];
    const s2 = [-300, 0, 50, 50, 400];
    const s3 = [0, ...Array.from({ length: 6 }, () => 200)];
    const systems = [s1, s2, s3];
    const temps = [1, 10, 50, 100, 300, 1000, 1e5];
    const close = (a: number, b: number): boolean => Math.abs(a - b) < 1e-6 * (1 + Math.abs(a));
    // V = 1，E ∝ V^(−2/3)，微观态的压强是 −dE/dV = 2E/3
    const pressure = (e: number[], T: number): number =>
      probs(e, T).reduce((s, p, i) => s + (p * 2 * e[i]) / 3, 0);
    const optA = systems.every((s) =>
      temps.every((T) => {
        const t = s.flatMap((x) => [x, x, x]);
        return close(mean(s, T), mean(t, T)) && close(pressure(s, T), pressure(t, T));
      }),
    );
    const optB = systems.every(
      (s) => Math.abs(free(s, 1) - Math.min(...s)) < 1e-6 && Math.abs(free(s, 0.1) - Math.min(...s)) < 1e-6,
    );
    const optC = systems.some((s) => temps.some((T) => free([...s, 2000, 2000], T) > free(s, T) + 1e-9));
    check(zOf(s2, 100) > zOf(s1, 100), 'p2 选项 D 的例子满足前提');
    const optD = entropy(s2, 100) > entropy(s1, 100);
    const optE = systems.every((s) => temps.every((T) => entropy(s, T) <= Math.log(s.length) + 1e-12));
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const gap = bisect((d) => probs([0, d, d], 300)[0] - 0.75, 1, 5000);
    const mol = [0, gap, gap];
    const p3a = probs(mol, 400)[0];
    const p3b = (R * (mean(mol, 400) - mean(mol, 300))) / 1000;

    // p4
    const site = [0, 1 / 8.617e-5];
    const p4a = probs(site, 1200)[1] * 1e5;
    const p4b = (R * (mean(site, 1200.05) - mean(site, 1199.95))) / 0.1;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [p3a, p3b] },
      p4: { type: 'tuple', value: [p4a, p4b] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
