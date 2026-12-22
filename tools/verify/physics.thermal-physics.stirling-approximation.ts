// 独立验算 physics.thermal-physics.stirling-approximation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.stirling-approximation.ts
// 阶乘的对数一律逐项累加，概率由它直接得到，不用斯特林公式和 h(x)；第 1 题问的就是斯特林公式的估计值，另和准确的 26! 对照。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 阶乘的对数表，逐项累加（带补偿求和），下标到 max。 */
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

const lnF = lnFactorialTable(500000);

/** 恰有 k 个的概率的对数，每个的机会是 p，互不影响。 */
const lnBinom = (n: number, k: number, p: number): number =>
  lnF[n] - lnF[k] - lnF[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p);

/** 朝上的个数落在 [lo, hi] 的概率，每个微观态机会相等。 */
function pRange(n: number, lo: number, hi: number): number {
  let s = 0;
  for (let k = lo; k <= hi; k++) s += Math.exp(lnBinom(n, k, 0.5));
  return s;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.stirling-approximation',
  notes: {
    p1: '直接代 √(2πN)·N^N·e^(−N)，N = 26；另用大整数乘出准确的 26!，看两者在三位有效数字上分得开。',
    p2:
      'A、B：N 取 10、1000、100000，看 N!/N^N 和 ln N!/(N ln N) 往哪里走；C、D：N = 10000 和 40000，把范围里各项的概率逐项加起来比较，端点算不算都试；' +
      'E：N = 10000 和 20000，逐项累加算出 ln(Ωmax/Ω)，求比值。',
    p3: '两人票数相同的概率，由阶乘的对数逐项累加直接算；p = 0.5 时另用连乘 ∏(2k−1)/(2k) 核对。',
    p4: 'N = 251527 + 241945 = 493472，恰好 251527 个男孩的概率取常用对数，由阶乘的对数逐项累加直接算。',
  },
  compute() {
    // p1
    const N1 = 26;
    const p1 = (Math.sqrt(2 * Math.PI * N1) * Math.pow(N1 / Math.E, N1)) / 1e26;
    let big = 1n;
    for (let k = 1n; k <= 26n; k++) big *= k;
    const exact = Number(big) / 1e26;
    check(p1.toPrecision(3) === '4.02' && exact.toPrecision(3) === '4.03', 'p1 估计值和准确值在三位上不同');

    // p2
    const Ns = [10, 1000, 100000];
    const a = Ns.map((n) => lnF[n] - n * Math.log(n));
    const optA = a[1] < a[0] && a[2] < a[1] && a[2] < -1000;
    const b = Ns.map((n) => lnF[n] / (n * Math.log(n)));
    const optB = b[1] < b[0] && b[2] < b[1]; // 比值越来越大，往 1 走
    check(b[2] > 0.9, 'p2 B 的比值接近 1');
    const incl = [pRange(10000, 4900, 5100), pRange(40000, 19600, 20400)];
    const excl = [pRange(10000, 4901, 5099), pRange(40000, 19601, 20399)];
    check(incl[1] > incl[0] === excl[1] > excl[0], 'p2 C 和端点算不算无关');
    const optC = incl[1] > incl[0];
    const optD = pRange(40000, 19900, 20100) > pRange(10000, 4900, 5100);
    const gap = (n: number): number => lnBinom(n, n / 2, 0.5) - lnBinom(n, (7 * n) / 10, 0.5);
    const ratio = gap(20000) / gap(10000);
    const optE = Math.abs(ratio - 2) < 0.01;
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const votes = 11608;
    const half = Math.exp(lnBinom(2 * votes, votes, 0.5)) * 1e3;
    let prod = 1;
    for (let k = 1; k <= votes; k++) prod *= (2 * k - 1) / (2 * k);
    check(Math.abs(prod * 1e3 - half) < 1e-7, 'p3 连乘和对数累加一致');
    const tilt = Math.exp(lnBinom(2 * votes, votes, 0.51)) * 1e3;

    // p4
    const p4 = -lnBinom(251527 + 241945, 251527, 0.5) / Math.LN10;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [half, tilt] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(verification.compute());
  process.exitCode = runVerification(verification) ? 0 : 1;
}
