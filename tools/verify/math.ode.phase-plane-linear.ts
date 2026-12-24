// 独立验算 math.ode.phase-plane-linear 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.phase-plane-linear.ts
// 不用迹-行列式的分类定理：p1 按特征值的定义归类，p2 数值积分量周期，p4 往回积分找趋于原点的方向。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { eig2, rk4Vec } from './math.ode._numeric.ts';

export const verification: Verification = {
  lesson: 'math.ode.phase-plane-linear',
  notes: {
    p1: '由 det(A − λI) = 0 求两个特征值，按定义归类：同号实数是结点，异号实数是鞍点，实部不为零的复数是焦点，纯虚数是中心。选项依次是结点、鞍点、焦点、中心。',
    p2: '从 (1, 0) 出发用四阶龙格-库塔法（步长 1e-5）积分，记下第二分量的变号时刻（线性插值），出发后第二次变号的时刻就是转一圈的时间；再核对第四次变号正好是它的两倍。',
    p3:
      '取几组 k > a > 0，从许多起点数值积分，看最后的去向，逐条检验五句话。起点里 1909 年的合计取 199.2、193.2 和 194，再按各种比例分给两方。' +
      '再用 eig2 求特征值核对没有复数。A：一方低于平衡点而两方最后都涨的例子；B：合计正好在平衡点而两方仍在变的例子；C：合计少 6 时最后都降；D：两方之差趋于零；E：y 穿过平衡点的次数。',
    p4: '把方程组反过来积分（x′ = −Ax），从原点附近的 (0.01, 0.003) 积 10 个单位：往回走时趋于原点的那个方向被放大，最后的点所在直线的斜率就是答案；换一个起点 (−0.02, 0.005) 核对。',
  },
  compute() {
    // p1
    const ev = eig2([
      [2, 3],
      [1, -1],
    ]);
    let kind: number;
    if (ev[0].im === 0) kind = ev[0].re * ev[1].re > 0 ? 1 : 2;
    else kind = Math.abs(ev[0].re) > 1e-12 ? 3 : 4;

    // p2
    const crossings: number[] = [];
    {
      const F = ([x, y]: number[]): number[] => [2 * y, -8 * x];
      const h = 1e-5;
      let Y = [1, 0];
      let t = 0;
      while (crossings.length < 4 && t < 10) {
        const Y0 = Y;
        const k1 = F(Y0);
        const k2 = F(Y0.map((v, j) => v + (h / 2) * k1[j]));
        const k3 = F(Y0.map((v, j) => v + (h / 2) * k2[j]));
        const k4 = F(Y0.map((v, j) => v + h * k3[j]));
        Y = Y0.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
        if (t > 0 && Y0[1] * Y[1] < 0) crossings.push(t + (h * Y0[1]) / (Y0[1] - Y[1]));
        t += h;
      }
    }
    const p2 = crossings[1];
    if (Math.abs(crossings[3] - 2 * p2) > 1e-6) throw new Error('p2：不是周期运动');

    // p3
    const claims = [true, true, true, true, true];
    let osc = false;
    for (const [k, a] of [
      [0.93, 0.2],
      [1.2, 0.47],
      [0.8, 0.5],
    ]) {
      const F = (_: number, [x, y]: number[]): number[] => [-a * x + k * y, k * x - a * y];
      if (eig2([[-a, k], [k, -a]]).some((e) => e.im !== 0)) osc = true;
      for (const diff of [-60, -20, -6, 0, 6, 20, 60]) {
        const from = (S: number): number[] => [(S + diff) / 2, (S - diff) / 2];
        // 1909 年的合计 199.2，平衡点 194
        const now = from(199.2 - 194);
        const end = rk4Vec(F, 0, now, 20, 4000);
        if (Math.min(...now) < 0 && end[0] > now[0] && end[1] > now[1]) claims[0] = false;
        const still = rk4Vec(F, 0, from(0), 1, 400);
        if (Math.hypot(still[0] - from(0)[0], still[1] - from(0)[1]) > 1e-3) claims[1] = false;
        const less = rk4Vec(F, 0, from(199.2 - 6 - 194), 20, 4000);
        const later = rk4Vec(F, 0, from(199.2 - 6 - 194), 21, 4000);
        if (!(less[0] < 0 && less[1] < 0 && later[0] < less[0] && later[1] < less[1])) claims[2] = false;
        if (Math.abs(end[0] - end[1]) > 1e-3 * Math.max(1, Math.abs(diff))) claims[3] = false;
        // 沿途数两方各自穿过平衡点几次
        let crosses = 0;
        let P = now;
        for (let i = 0; i < 400; i++) {
          const Q = rk4Vec(F, 0, P, 0.05, 10);
          if (P[0] * Q[0] < 0 || P[1] * Q[1] < 0) crosses++;
          P = Q;
        }
        if (crosses > 1) osc = true;
      }
    }
    claims[4] = osc;
    const p3 = claims.flatMap((ok, i) => (ok ? [i + 1] : []));

    // p4
    const back = (_: number, [x, y]: number[]): number[] => [-(2 * x + y), -(3 * x)];
    const slope = (p: number[]): number => {
      const [x, y] = rk4Vec(back, 0, p, 10, 20_000);
      return y / x;
    };
    const p4 = slope([0.01, 0.003]);
    if (Math.abs(slope([-0.02, 0.005]) - p4) > 1e-9) throw new Error('p4：两个起点给出的方向不同');

    return {
      p1: { type: 'choice', value: [kind] },
      p2: { type: 'number', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
