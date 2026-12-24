// 独立验算 math.calculus.improper-unbounded 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.improper-unbounded.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { convergesByIncrements, integrate, integrateEndpoints, integrateToInfinity, partialIntegrals, partialIntegralsNearLeft } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.improper-unbounded',
  notes: {
    p1: '逐条判。ε 取 10⁻¹…10⁻⁴，两块面积都直接数值积分，再用横条（沿高度积）核对：∫_ε¹x^(−p)dx = (1 − ε) + ∫₁^{ε^(−p)}(y^(−1/p) − ε)dy。A：看比是不是越来越近 1。B：看差每步的增量缩不缩小。C：每个 ε（另加 0.5、0.9、0.99）都比大小。D：∫₀¹dx/x² 的部分积分收不收敛。E：∫₁^∞dx/x² 用 integrateToInfinity，再用截断到 b 的部分积分核对。',
    p2: '每个瑕点附近算部分积分（被积函数写成到瑕点的距离 u 的函数，u 从 10⁻² 缩到 10⁻¹²），看增量每步平均缩成几分之一（r）：r < 0.6 判收敛（convergesByIncrements）。C 的瑕点 1 在区间内部，两侧都要收敛。先拿已知的 u^(−1/2)（收敛）、1/u（发散）检验判法。',
    p3: '在 1 处拆开：∫₀¹ 用 tanh-sinh（瑕点 0 不取样），∫₁^{+∞} 用 integrateToInfinity，相加。',
    p4: 'integrateEndpoints：被积函数用到左端点的距离 dl 写成 x/√dl，避开 x − 1 的舍入。',
  },
  compute() {
    const near = (g: (u: number) => number, len: number) => convergesByIncrements(partialIntegralsNearLeft(g, 0, len)).converges;
    if (!near((u) => 1 / Math.sqrt(u), 1) || near((u) => 1 / u, 1)) throw new Error('p2：判法在已知例子上判错');
    // p1：曲线 1/x^p 从 ε 到 1 的面积。竖着切，再横着切核对（高度 y ≥ 1 处的宽是 y^(−1/p) − ε）
    const pow = (p: number) => (x: number) => x ** -p;
    const block = (p: number, eps: number) => {
      const upright = integrate(pow(p), eps, 1);
      const strips = 1 - eps + integrate((y) => y ** (-1 / p) - eps, 1, eps ** -p);
      if (Math.abs(upright - strips) > 1e-4 * upright) throw new Error(`p1：p = ${p}、ε = ${eps} 时竖切得 ${upright}，横切得 ${strips}`);
      return upright;
    };
    const small = [1e-1, 1e-2, 1e-3, 1e-4];
    const pairs = small.map((eps) => [block(2, eps), block(1, eps)]);
    const offFromOne = pairs.map(([a, b]) => Math.abs(a / b - 1));
    const steps = pairs.map(([a, b]) => a - b).map((d, i, all) => (i ? Math.abs(d - all[i - 1]) : 0)).slice(1);
    const shrinking = (list: number[]) => list.every((v, i) => i === 0 || v < list[i - 1]);
    const tail = integrateToInfinity(pow(2), 1);
    const tails = partialIntegrals(pow(2), 1);
    if (Math.abs(tail - tails[tails.length - 1]) > 1e-5) throw new Error('p1：右边那一块两种算法不一致');
    const p1 = [
      shrinking(offFromOne), // A：比趋于 1
      shrinking(steps), // B：差趋于一个数
      [0.99, 0.9, 0.5, ...small].every((eps) => block(2, eps) > block(1, eps)), // C：总是 1/x² 的那一块大
      near(pow(2), 1), // D：p = 2 时面积有限
      Math.abs(tail - 1) < 1e-6, // E：1 右边那一块是 1
    ].map((ok, i) => (ok ? i + 1 : 0)).filter((i) => i > 0);

    const options: boolean[] = [
      near((u) => 1 / (u * Math.sqrt(u)), 1), // A：瑕点 0，u = x
      near((u) => 1 / Math.sqrt(u), 1), // B：瑕点 1，u = 1 − x，被积函数 1/√u
      near((u) => 1 / Math.cbrt(u * u), 1) && near((u) => 1 / Math.cbrt(u * u), 2), // C：瑕点 1，左边 u = 1 − x ∈ (0, 1]，右边 u = x − 1 ∈ (0, 2]
      near((u) => 1 / (Math.sqrt(u) + u * u), 1), // D：瑕点 0，u = x
    ];
    const p2 = options.map((ok, i) => (ok ? i + 1 : 0)).filter((i) => i > 0);

    const f3 = (x: number) => Math.exp(-3 * Math.sqrt(x)) / Math.sqrt(x);
    const p3 = integrate(f3, 0, 1) + integrateToInfinity(f3, 1);
    const p4 = integrateEndpoints((x, dl) => x / Math.sqrt(dl), 1, 2);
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
