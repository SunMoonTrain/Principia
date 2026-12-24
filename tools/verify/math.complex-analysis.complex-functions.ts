// 独立验算 math.complex-analysis.complex-functions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.complex-functions.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cexp, clog, Complex, cx, I, mullerRoot, polyRoots } from './math.complex-analysis._complex.ts';

const sinDef = (z: Complex) => cexp(I.mul(z)).sub(cexp(I.mul(z).neg())).div(cx(0, 2));

export const verification: Verification = {
  lesson: 'math.complex-analysis.complex-functions',
  notes: {
    p1: '把 1 ≤ y < x ≤ 40 的 x + iy 逐个直接相乘，找模是 289 的，恰好一个，取实部；再不用复数，逐个试直角边 a < 289，要 289² − a²、(289 + a)/2、(289 − a)/2 都是平方数，也恰好一个。另查 25921 是它的平方。',
    p2: '单位圆上取 24 个点，算出 1/z，逐个选项检查这些像是否都满足选项说的方程（D 还要求像都相同）。',
    p3: '正弦按定义 (e^{iz} − e^{−iz})/(2i) 算；从 0 ≤ x < 2π、0 < y ≤ 4 的格点出发用 Muller 法解 sin z = 5/3，落在题目范围里的根去重后恰好一个；再令 t = e^{iz}，解 3t² − 10it − 3 = 0，由 z = −i·Log t 核对。',
    p4: '圆上取 z = 1 + e^{iθ}，直接相乘得 z²，在 20 万个 θ 上取实部的最大、最小值，再在附近三分细化；用 u = 2x² − 2x 在 [0, 2] 上的端点和顶点核对。',
  },
  compute() {
    const legs: number[] = [];
    for (let x = 1; x <= 40; x++) {
      for (let y = 1; y < x; y++) {
        const w = cx(x, y).mul(cx(x, y));
        if (Math.abs(w.abs() - 289) < 1e-9) legs.push(w.re);
      }
    }
    if (legs.length !== 1) throw new Error('p1：解不是恰好一个');
    const p1 = legs[0];
    const isSquare = (n: number) => Number.isInteger(Math.sqrt(n));
    const byLeg = Array.from({ length: 288 }, (_, k) => k + 1).filter((a) => isSquare(289 * 289 - a * a) && isSquare((289 + a) / 2) && isSquare((289 - a) / 2));
    if (byLeg.length !== 1 || byLeg[0] !== p1) throw new Error('p1：两种算法不一致');
    if (p1 * p1 !== 25921) throw new Error('p1：泥板上的数不是它的平方');

    const images = Array.from({ length: 24 }, (_, k) => cx(1).div(Complex.fromPolar(1, (2 * Math.PI * k) / 24 + 0.05)));
    const tests: ((w: Complex) => boolean)[] = [(w) => Math.abs(w.re - 1) < 1e-12, (w) => Math.abs(w.abs() - 2) < 1e-12, (w) => Math.abs(w.abs() - 1) < 1e-12, (w) => w.isClose(cx(1), 1e-12)];
    const p2 = tests.map((t, i) => (images.every(t) ? i + 1 : 0)).filter((i) => i > 0);

    const inRange = (z: Complex) => z.re > -1e-9 && z.re < 2 * Math.PI - 1e-9 && z.im > 1e-9;
    const found: Complex[] = [];
    for (let i = 0; i < 24; i++) {
      for (let j = 1; j <= 12; j++) {
        const z = mullerRoot((s) => sinDef(s).sub(5 / 3), cx((2 * Math.PI * i) / 24, j / 3));
        if (!sinDef(z).isClose(cx(5 / 3), 1e-10) || !inRange(z)) continue;
        if (!found.some((r) => r.isClose(z, 1e-7))) found.push(z);
      }
    }
    if (found.length !== 1) throw new Error(`p3：范围里找到 ${found.length} 个根`);
    const p3 = found[0];
    const viaT = polyRoots([3, cx(0, -10), -3]).map((t) => I.neg().mul(clog(t))).filter(inRange);
    if (viaT.length !== 1 || !viaT[0].isClose(p3, 1e-7)) throw new Error('p3：两种算法不一致');

    const re2 = (t: number) => {
      const z = cx(1).add(Complex.fromPolar(1, t));
      return z.mul(z).re;
    };
    const extreme = (sign: number) => {
      const N = 200_000;
      let best = 0;
      for (let k = 1; k < N; k++) if (sign * re2((2 * Math.PI * k) / N) > sign * re2((2 * Math.PI * best) / N)) best = k;
      let a = (2 * Math.PI * (best - 1)) / N;
      let b = (2 * Math.PI * (best + 1)) / N;
      for (let k = 0; k < 100; k++) {
        const m1 = a + (b - a) / 3;
        const m2 = b - (b - a) / 3;
        if (sign * re2(m1) < sign * re2(m2)) a = m1;
        else b = m2;
      }
      return re2((a + b) / 2);
    };
    const p4 = extreme(1) - extreme(-1);
    const u = (x: number) => 2 * x * x - 2 * x;
    if (Math.abs(p4 - (Math.max(u(0), u(2)) - u(0.5))) > 1e-9) throw new Error('p4：两种算法不一致');
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [p3.re, p3.im] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
