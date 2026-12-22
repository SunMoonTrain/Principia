// 独立验算 physics.thermal-physics.negative-temperature 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.negative-temperature.ts
// 温度一律由挑法数的对数对能量作差商得到（阶乘的对数逐项累加），不套讲解里 n₂/n₁ 的式子和 h(x)。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const MAX = 4_000_000;

/** 阶乘的对数表，逐项累加（带补偿求和）。 */
function lnFactorialTable(max: number): Float64Array {
  const t = new Float64Array(max + 1);
  let sum = 0;
  let c = 0;
  for (let k = 1; k <= max; k++) {
    const y = Math.log(k) - c;
    const s = sum + y;
    c = s - sum - y;
    sum = s;
    t[k] = sum;
  }
  return t;
}

const lnF = lnFactorialTable(MAX);

/** N 个核里挑 n 个到高能级的挑法数的对数，也就是 S/k_B。 */
const lnOmega = (N: number, n: number): number => lnF[N] - lnF[n] - lnF[N - n];

/** ε/(k_B T)：高能级上的个数前后各挪 h 个，熵对份数的中心差商。 */
const beta = (N: number, n: number, h = 1): number => (lnOmega(N, n + h) - lnOmega(N, n - h)) / (2 * h);

/** 两群自旋（个数、高能级上的个数）接触，逐个试分法，返回总熵最大时第一群的高能级个数。 */
function equilibrate(N1: number, n1: number, N2: number, n2: number): number {
  const total = n1 + n2;
  let best = -Infinity;
  let at = -1;
  for (let n = Math.max(0, total - N2); n <= Math.min(N1, total); n++) {
    const s = lnOmega(N1, n) + lnOmega(N2, total - n);
    if (s > best) {
      best = s;
      at = n;
    }
  }
  return at;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.negative-temperature',
  notes: {
    p1: 'N = 4×10⁴、4×10⁶ 个自旋，85% 在高能级，挑法数的对数对能量作中心差商，取倒数；两个 N 的三位有效数字相同。',
    p2:
      'N = 2000 的自旋，逐个试分法找总熵的最大处。A：高能级占 0.6 的一群接触占 0.6、0.9、0.3 的另一群；B：占 0.55 到 0.95 的各加一份能量；' +
      'C：同样这些状态的熵；D：占 0.55 到 0.95 时温度的绝对值；E：ε/(k_B T) = ±0.2、±1、±2 的两群（取比 300 K 时大得多的值，对称性相同）接触到平衡。',
    p3: '由 d 求出高能级上的个数，中心差商求 ε/(k_B T)，和 t = 0 时的值相比，乘上 −300 K；d₀/N 取 0.01、0.001 逐步变小。相等的时刻用二分法找。',
    p4: '±300 K 时的个数差由二分法解：找出熵对能量的斜率等于 ±ε/(k_B·300 K) 的占比（斜率用 log1p 写成 ln(1−x) − ln x），能量差就是放热；另用小量展开核对。',
  },
  compute() {
    // p1
    const t1 = [4e4, 4e6].map((N) => 5.11 / beta(N, Math.round(0.85 * N)));
    check(t1[0].toPrecision(3) === t1[1].toPrecision(3), 'p1 和 N 无关');
    const p1 = 5.11 / Math.log(0.15 / 0.85);
    check(Math.abs(t1[1] / p1 - 1) < 1e-5, 'p1 差商的极限就是两个个数之比的对数');

    // p2
    const N = 2000;
    const optA = [0.6, 0.9, 0.3].every((x) => equilibrate(N, 0.6 * N, N, x * N) <= 0.6 * N);
    const xs = [0.55, 0.65, 0.75, 0.85, 0.95];
    const optB = xs.every((x) => lnOmega(N, x * N + 1) < lnOmega(N, x * N));
    const optC = xs.every((x) => lnOmega(N, x * N) < 0);
    const absT = xs.map((x) => Math.abs(1 / beta(N, x * N)));
    const optD = absT.every((t, i) => i === 0 || t > absT[i - 1]);
    const optE = [0.2, 1, 2].every((b) => {
      const n = Math.round(N / (1 + Math.exp(b)));
      check(Math.abs(beta(N, n) + beta(N, N - n)) < 1e-9, 'p2 E 温度正好相反');
      return equilibrate(N, n, N, N - n) === N / 2;
    });
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const M = MAX;
    const temps = [0.01, 0.001].map((r) => {
      const d0 = r * M;
      const upper = (t: number): number => Math.round((M - d0 * (1 - 2 * Math.exp(-t / 300))) / 2);
      return (-300 * beta(M, upper(0), 200)) / beta(M, upper(60), 200);
    });
    check(Math.abs(temps[0] - temps[1]) < 0.5, 'p3 d₀ 够小时温度不再变');
    let lo = 0;
    let hi = 1000;
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (1 - 2 * Math.exp(-mid / 300) < 0) lo = mid;
      else hi = mid;
    }
    const p3 = [300 / (1 - 2 * Math.exp(-60 / 300)), lo];
    check(Math.abs(temps[1] / p3[0] - 1) < 2e-3, 'p3 数出来的和小量近似一致');

    // p4
    const eps = 1.69e-26;
    const b4 = eps / (1.381e-23 * 300);
    // 高能级占 1/2 + u，斜率 ln((1/2 − u)/(1/2 + u))；解出 u
    const solve = (b: number): number => {
      let a = -0.49;
      let c = 0.49;
      for (let i = 0; i < 200; i++) {
        const u = (a + c) / 2;
        if (Math.log1p(-2 * u) - Math.log1p(2 * u) > b) a = u;
        else c = u;
      }
      return (a + c) / 2;
    };
    const heat = 5.0e22 * eps * (solve(-b4) - solve(b4));
    check(Math.abs(heat / ((5.0e22 * eps * b4) / 2) - 1) < 1e-6, 'p4 和小量展开一致');
    const p4 = heat * 1e9;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(verification.compute());
  process.exitCode = runVerification(verification) ? 0 : 1;
}
