// 独立验算 math.complex-analysis.conformal-applications 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.conformal-applications.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cexp, circleThrough, clog, Complex, cx, I, mullerRoot, poissonDisc, poissonHalfPlane } from './math.complex-analysis._complex.ts';

const inStrip = (z: Complex) => z.im > 1e-9 && z.im < Math.PI - 1e-9;

export const verification: Verification = {
  lesson: 'math.complex-analysis.conformal-applications',
  notes: {
    p1: '两种办法。(1) 把半圆 |w| = c（c = 0.2、0.6、1、1.5、4）用 z = (w − i)/(w + i) 变回圆盘，逐条对照四个选项：A 看实部是不是处处相同；B 看两头是不是 −1 和 1；C 看是不是一条直线段、其余是圆弧（取三点定圆，别的点都在上面），并且两头和单位圆周垂直；D 看到 −1 或到 1 的距离是不是处处相同。(2) 不用映射，直接看电势 u = ln|1 + z| − ln|1 − z|：圆周上法向导数是 0（没有电流流出去），所以等势线和圆周垂直；再核对它在各条变回来的线上是常数。',
    p2: '对每个映射：带形里 13×10 个格点的像是不是都在上半平面；再取上半平面里 4 个目标点（含 4i、−3 + 0.1i），从带形里 49 个起点用 Muller 法解 f(z) = w，看带形里是不是恰好一个解。两条都过的才是一一映满。',
    p3: '不用 Arg 和 arctan。上半平面的泊松积分（poissonHalfPlane）：边界值 |x| < a 处 1、别处 0，在 (0, 1) 处积出机会 h(a)，用二分法解 h(a) = 0.9。再用圆盘核对：例 2 的映射把单位圆盘映成上半平面、圆心映成 i，从圆心出发停在圆周各段上的机会按弧长算，圆周参数 φ 对应岸上的 x，数出 |x| < a 的弧占多少，是不是 0.9。',
    p4: '单位圆盘的泊松积分：上半圆周 100、下半圆周 0，在 r = 1/2、θ = π/2 处积（poissonDisc），不经过映射。',
  },
  compute() {
    // p1：半圆 |w| = c 变回圆盘
    const back = (w: Complex) => w.sub(I).div(w.add(I));
    const pot = (z: Complex) => Math.log(cx(1).add(z).abs() / cx(1).sub(z).abs());
    const cs = [0.2, 0.6, 1, 1.5, 4];
    const lines = cs.map((c) => Array.from({ length: 101 }, (_, k) => back(Complex.fromPolar(c, (Math.PI * k) / 100))));
    const same = (xs: number[]) => Math.max(...xs) - Math.min(...xs) < 1e-9;
    /** 曲线在端点处的方向和圆周在那里的切线是否垂直，即方向和半径平行。 */
    const perp = (p: Complex, q: Complex) => {
      const t = q.sub(p);
      return Math.abs(t.div(p).im) / t.abs() < 0.05;
    };
    const fine = cs.map((c) => [back(cx(c)), back(Complex.fromPolar(c, 1e-4)), back(cx(-c)), back(Complex.fromPolar(c, Math.PI - 1e-4))]);
    const round = lines.map((L) => circleThrough(L[10], L[50], L[85]));
    const onCurve = lines.every((L, i) => {
      const r = round[i];
      return r ? L.every((z) => Math.abs(z.sub(r.center).abs() - r.radius) < 1e-9) : L.every((z) => Math.abs(z.sub(L[10]).div(L[85].sub(L[10])).im) < 1e-9);
    });
    const optA = lines.every((L) => same(L.map((z) => z.re)));
    const optB = lines.every((L) => [L[0], L[100]].every((z) => z.isClose(cx(1), 1e-6) || z.isClose(cx(-1), 1e-6)));
    const optC = onCurve && round.filter((r) => r === null).length === 1 && round[2] === null && fine.every(([p, q, r, s]) => perp(p, q) && perp(r, s));
    const optD = lines.every((L) => same(L.map((z) => z.add(1).abs())) || same(L.map((z) => z.sub(1).abs())));
    const p1 = [optA, optB, optC, optD].map((ok, i) => (ok ? i + 1 : 0)).filter((i) => i > 0);
    for (let k = 1; k < 40; k++) {
      const th = (2 * Math.PI * k) / 40;
      if (k === 20) continue;
      const h = 1e-5;
      const dn = (pot(Complex.fromPolar(1 + h, th)) - pot(Complex.fromPolar(1 - h, th))) / (2 * h);
      if (Math.abs(dn) > 1e-6) throw new Error('p1：圆周上电势的法向导数不是 0');
    }
    if (!lines.every((L) => same(L.map(pot)))) throw new Error('p1：变回来的线不是等势线');

    const maps: ((z: Complex) => Complex)[] = [(z) => z.mul(z), (z) => z.sub(I).div(z.add(I)), cexp, clog];
    const grid: Complex[] = [];
    for (let i = 0; i <= 12; i++) for (let j = 1; j <= 10; j++) grid.push(cx(-3 + 0.5 * i, (Math.PI * j) / 11));
    const starts: Complex[] = [];
    for (let i = 0; i < 7; i++) for (let j = 1; j <= 7; j++) starts.push(cx(-3 + i, (Math.PI * j) / 8));
    const targets = [cx(0, 4), cx(-3, 0.1), cx(2, 5), cx(0.5, 0.5)];
    const p2 = maps
      .map((f, idx) => {
        if (!grid.every((z) => f(z).im > 0)) return 0;
        for (const w of targets) {
          const roots: Complex[] = [];
          for (const s of starts) {
            let r: Complex;
            try {
              r = mullerRoot((z) => f(z).sub(w), s);
            } catch {
              continue;
            }
            if (!Number.isFinite(r.re) || !inStrip(r) || !f(r).isClose(w, 1e-10)) continue;
            if (!roots.some((q) => q.isClose(r, 1e-8))) roots.push(r);
          }
          if (roots.length !== 1) return 0;
        }
        return idx + 1;
      })
      .filter((i) => i > 0);

    // p3
    const chance = (a: number) => poissonHalfPlane((t) => (Math.abs(t) < a ? 1 : 0), 0, 1, [-a, a]);
    let lo = 1;
    let hi = 50;
    for (let k = 0; k < 60; k++) {
      const mid = (lo + hi) / 2;
      if (chance(mid) < 0.9) lo = mid;
      else hi = mid;
    }
    const p3 = (lo + hi) / 2;
    // 圆周上的点 e^{iφ} 映成岸上的 x = i(1 + e^{iφ})/(1 − e^{iφ})，φ 均匀分布
    const shore = (phi: number) => I.mul(cx(1).add(Complex.fromPolar(1, phi))).div(cx(1).sub(Complex.fromPolar(1, phi))).re;
    let hit = 0;
    const N3 = 1000000;
    for (let k = 0; k < N3; k++) if (Math.abs(shore((2 * Math.PI * (k + 0.5)) / N3)) < p3) hit++;
    if (Math.abs(hit / N3 - 0.9) > 1e-5) throw new Error(`p3：两种办法对不上 ${hit / N3}`);
    const p4 = poissonDisc((phi) => (Math.sin(phi) > 0 ? 100 : 0), 0.5, Math.PI / 2, [0, Math.PI]);
    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
