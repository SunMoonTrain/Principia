// 独立验算 physics.thermal-physics.quantum-statistics 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.quantum-statistics.ts
// 不直接套两个分布的式子：第 1 题数粒子数固定的费米子有几种占法，第 2 题逐个占据数求和，第 3 题列出每种占法的份量，第 4 题对动量做数值积分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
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

/** 一个单粒子状态，x = (ε − μ)/k_BT，占据数从 0 到 max：各个占据数的概率。 */
function occupation(x: number, max: number): number[] {
  const w = Array.from({ length: max + 1 }, (_, n) => Math.exp(-n * x));
  const xi = w.reduce((s, v) => s + v, 0);
  return w.map((v) => v / xi);
}
const mean = (p: number[]): number => p.reduce((s, v, n) => s + n * v, 0);
const fermi = (x: number): number => mean(occupation(x, 1));
/** x > 0；截到余项小于 1e-17 量级。 */
const bose = (x: number): number => mean(occupation(x, Math.ceil(60 / x)));

/** 单位取 λ_th = 1 时，内部状态数为 1 的理想费米气体：y = nλ³，r = p/(n·k_BT)。对动量用梯形法积分（被积函数光滑、两端衰减，误差指数小）。 */
function gas(z: number): { y: number; r: number } {
  const h = 0.02;
  let n = 0;
  let p = 0;
  for (let i = 1; i < 500; i++) {
    const k = i * h;
    const k2 = k * k;
    n += (k2 * h) / (Math.exp(k2) / z + 1);
    p += k2 * h * Math.log1p(z * Math.exp(-k2));
  }
  const c = 4 / Math.sqrt(Math.PI);
  return { y: c * n, r: p / n };
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.quantum-statistics',
  notes: {
    p1:
      '粒子数固定的模型：M 个能量是 0 的单粒子状态加一个能量是 −ε 的状态，放 N 个费米子（M = 10⁵、10⁶、10⁷，N = M/4）。' +
      '那个状态占着、空着的占法数之比是 C(M,N−1)/C(M,N) = N/(M−N+1)，再乘 e^{ε/kT}。库的化学势由库的自由能差 −kT·ln[C(M,N)/C(M,N−1)] 定。能量比化学势低的 kT 数就是 ε/kT 加上库的 μ/kT；库的化学势改用另一侧的差分，M 大时结果一样。',
    p2:
      '每个判断都从占据数的份量 e^{−n(ε−μ)/kT} 逐项求和。检验的 (ε−μ)/kT：A 取 (μ−ε)/k_B = 0.1、1、5、50（ε、μ 不变），T 由 0.5 逐档升到 32，看平均个数是不是每一档都增大，并核对其实每一档都减小、始终大于一半；B 取 δ/kT = 0.01 到 20；C 取能级 0、1、5 与化学势 −3 到 −0.05；D 由平均 3 个反解；E 由平均 0.01 个反解两边再相减。',
    p3: '第（1）问三种占法（空、朝上、朝下）归一化；第（2）问四种占法（多一种「两个都在」，能量相加）归一化后求平均个数。',
    p4:
      '对动量数值积分得到理想费米气体的 p/(n·k_BT)，在密度小处取斜率（两点外推去掉下一项）得第一项修正，再乘题目的 nλ³/2。' +
      '另把整条式子在题目的密度处直接解出，1.77% 不变（下一项约 −0.003 个百分点）。',
  },
  compute() {
    // p1
    const target = Math.log(0.999 / 0.001);
    const finite = [1e5, 1e6, 1e7].map((M) => {
      const N = M / 4;
      const eps = target - Math.log(N / (M - N + 1)); // 占着的机会是 99.9% 时的 ε/kT
      const mu = -Math.log((M - N + 1) / N); // F(N) − F(N−1)
      return { exact: eps + mu, next: eps - Math.log((M - N) / (N + 1)) }; // 两种差分的 μ
    });
    const p1 = bisect((x) => occupation(-x, 1)[1] - 0.999, 0, 30);
    check(finite.every((f) => Math.abs(f.exact - p1) < 1e-9), 'p1 数占法和二分一致');
    check(Math.abs(finite[2].next - p1) < 1e-5, 'p1 化学势用另一侧的差分，库大时一致');

    // p2
    // A：ε < μ，两者不变，温度逐档升高，平均占的个数是否增大
    const temps = [0.5, 1, 2, 4, 8, 16, 32];
    const steps = [0.1, 1, 5, 50].flatMap((gap) => {
      const empty = temps.map((T) => occupation(-gap / T, 1)[0]); // 空着的机会；平均个数 = 1 − 它，免得接近 1 时丢精度
      return empty.slice(1).map((e, i) => empty[i] - e); // 平均个数的改变
    });
    const optA = steps.every((d) => d > 0);
    check(steps.every((d) => d < 0), 'p2 A 干净地错：每一档都减小');
    check([0.1, 1, 5, 50].every((gap) => temps.every((T) => occupation(-gap / T, 1)[0] < 0.5)), 'p2 A 始终多于一半');
    const optB = [0.01, 0.1, 0.5, 1, 3, 10, 20].every((d) => Math.abs(fermi(-d) + fermi(d) - 1) < 1e-12);
    const optC = [-3, -2, -1, -0.5, -0.1].every((mu) => {
      const change = [0, 1, 5].map((e) => bose(e - mu - 0.05) - bose(e - mu));
      return change[0] > 0 && change[2] < 0;
    });
    const x3 = bisect((x) => bose(x) - 3, 0.01, 5);
    const p3n = occupation(x3, Math.ceil(60 / x3));
    check(Math.abs(mean(p3n) - 3) < 1e-9, 'p2 D 平均 3 个');
    const optD = p3n[3] > p3n[0];
    const xf = bisect((x) => fermi(x) - 0.01, 0.1, 20);
    const xb = bisect((x) => bose(x) - 0.01, 0.1, 20);
    const optE = Math.abs(xf - xb) < 0.03;
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const g = Math.exp(0.012 / (8.617e-5 * 50));
    const one = [1, g, g];
    const prob = (one[1] + one[2]) / one.reduce((s, v) => s + v, 0);
    const two = [1, g, g, g * g];
    const wrong = (two[1] + two[2] + 2 * two[3]) / two.reduce((s, v) => s + v, 0);

    // p4
    const a = gas(0.005);
    const b = gas(0.01);
    const [sa, sb] = [(a.r - 1) / a.y, (b.r - 1) / b.y];
    const slope = sa - ((sb - sa) / (b.y - a.y)) * a.y;
    const lambda = 6.626e-34 / Math.sqrt(2 * Math.PI * 5.008e-27 * 1.381e-23 * 4.2);
    const y = (1.7e27 * lambda ** 3) / 2;
    const p4 = 100 * slope * y;
    const z = bisect((s) => gas(s).y - y, 1e-4, 1);
    const full = 100 * (gas(z).r - 1);
    check(Math.abs(full - p4) < 0.005, 'p4 下一项很小');
    check(full.toPrecision(3) === p4.toPrecision(3), 'p4 三位有效数字不受下一项影响');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [prob, wrong] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
