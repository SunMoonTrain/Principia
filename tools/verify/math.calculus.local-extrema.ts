// 独立验算 math.calculus.local-extrema 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.local-extrema.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { derivativeAt, roundTo } from './math.calculus._calc.ts';

/**
 * 按本节的定义（不严格的不等式）判断 x0 是不是极大值点或极小值点：
 * δ 取 10⁻¹ … 10⁻⁶，在 |x − x0| < δ 里取 2 万个点；有一个 δ 使这些点上都 f(x) ≤ f(x0)（或都 ≥）就算。
 */
function extremumKind(f: (x: number) => number, x0: number): 'max' | 'min' | null {
  const v = f(x0);
  for (let k = 1; k <= 6; k++) {
    const delta = 10 ** -k;
    let allLe = true;
    let allGe = true;
    for (let i = 0; i < 10000; i++) {
      const d = (delta * (i + 0.37)) / 10000;
      for (const x of [x0 - d, x0 + d]) {
        const w = f(x);
        if (w > v) allLe = false;
        if (w < v) allGe = false;
      }
    }
    if (allLe) return 'max';
    if (allGe) return 'min';
  }
  return null;
}

export const verification: Verification = {
  lesson: 'math.calculus.local-extrema',
  notes: {
    p1: '用低精度的太阳位置公式算北京冬至前后每天的日出、日落时刻，数值求白天最短的时刻、那时日出和日落每天的变化、日落最早的日子，逐个核对选项；另由 L′ = 0 推出日落和日出变化率相同，两种做法比对。',
    p2: '按本节「极值点」的定义（有一个邻域，里面都 f(x) ≤ f(0) 或都 ≥ f(0)，不要求严格）逐个检查五个函数，邻域半径取 10⁻¹ 到 10⁻⁶。',
    p3: '数值导数在 [−10, 10] 上求根得驻点，用邻域取样判断哪个是极大值点，取那里的函数值。',
    p4: '条件「f(2) = −4、f′(2) = 0」对 (a, b) 是一次的：在三组 (a, b) 上数值求出两个条件的值，解二元一次方程组；再用邻域取样确认 x = 2 确实是极值点。',
  },
  compute() {
    // 冬至前后北京的日出、日落时刻（分钟）。太阳位置用低精度的历算式子，日出日落取太阳中心在地平线下 0.833°。
    const DEG = Math.PI / 180;
    const sunEvent = (day: number, side: 1 | -1): number => {
      const noon = 12 - 116.4 / 15;
      let t = noon;
      for (let i = 0; i < 10; i++) {
        const n = day + t / 24;
        const L = 280.46 + 0.9856474 * n;
        const g = (357.528 + 0.9856003 * n) * DEG;
        const lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * DEG;
        const eps = 23.439 * DEG;
        const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) / DEG;
        const dec = Math.asin(Math.sin(eps) * Math.sin(lam));
        const eot = ((((L - ra) % 360) + 540) % 360) - 180;
        const cosH = (Math.sin(-0.833 * DEG) - Math.sin(39.9 * DEG) * Math.sin(dec)) / (Math.cos(39.9 * DEG) * Math.cos(dec));
        t = noon - eot / 15 + (side * Math.acos(cosH)) / DEG / 15;
      }
      return (t + 8) * 60;
    };
    const day0 = Date.UTC(2025, 10, 20) / 864e5 + 2440587.5 - 2451545;
    const rise = (d: number): number => sunEvent(day0 + d, -1);
    const set = (d: number): number => sunEvent(day0 + d, 1);
    const argmin = (f: (d: number) => number): number => {
      let best = 0;
      for (let k = 0; k <= 6000; k++) if (f(k / 100) < f(best)) best = k / 100;
      return best;
    };
    const solstice = argmin((d) => set(d) - rise(d));
    const rate = (f: (d: number) => number): number => (f(solstice + 0.5) - f(solstice - 0.5));
    const riseRate = rate(rise);
    const setRate = rate(set);
    // 做法一：只用题面的数，费马定理给出 L′ = 0，日落的变化率等于日出的变化率 +0.5 分钟。做法二：直接由历算数出来。
    const near = (v: number, w: number): boolean => Math.abs(v - w) < 0.1;
    if (!near(riseRate, 0.5)) throw new Error('p1：题面的「每天推迟约半分钟」不对');
    const claims: [number, 'before' | 'at' | 'after'][] = [[0, 'at'], [-0.5, 'after'], [-1, 'after'], [1, 'before'], [0.5, 'before']];
    const earliest = argmin(set);
    const where = Math.abs(earliest - solstice) < 1 ? 'at' : earliest < solstice ? 'before' : 'after';
    const byData = claims.flatMap(([r, w], k) => (near(setRate, r) && w === where ? [k + 1] : []));
    const byFermat = claims.flatMap(([r, w], k) => (near(0.5, r) && w === 'before' ? [k + 1] : []));
    if (byData.join() !== byFermat.join()) throw new Error('p1：两种算法不一致');
    const p1 = byData;

    const fs: ((x: number) => number)[] = [(x) => x ** 4, (x) => x ** 3 + x, (x) => Math.abs(x) + x, (x) => 1 / (1 + x * x), (x) => x * x - 2 * x];
    const p2 = fs.flatMap((f, i) => (extremumKind(f, 0) !== null ? [i + 1] : []));

    const f3 = (x: number): number => x * x * (x - 3) ** 2;
    const crit3 = rootsOf((x) => derivativeAt(f3, x), -10, 10, 2001).map((r) => roundTo(r, 9));
    const maxima = crit3.filter((x) => extremumKind(f3, x) === 'max');
    if (maxima.length !== 1) throw new Error('p3：极大值点不是恰好一个');
    const p3 = f3(maxima[0]);

    const f4 = (a: number, b: number) => (x: number): number => x ** 3 + a * x * x + b * x;
    const cond = (a: number, b: number): [number, number] => [f4(a, b)(2) + 4, derivativeAt(f4(a, b), 2)];
    const c0 = cond(0, 0);
    const ca = cond(1, 0).map((v, i) => v - c0[i]);
    const cb = cond(0, 1).map((v, i) => v - c0[i]);
    const det = ca[0] * cb[1] - ca[1] * cb[0];
    const a = roundTo((-c0[0] * cb[1] + c0[1] * cb[0]) / det, 9);
    const b = roundTo((-ca[0] * c0[1] + ca[1] * c0[0]) / det, 9);
    if (extremumKind(f4(a, b), 2) === null) throw new Error('p4：x = 2 不是极值点');
    const p4 = [a, b];

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
