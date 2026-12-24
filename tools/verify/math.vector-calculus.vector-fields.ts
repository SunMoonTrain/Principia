// 独立验算 math.vector-calculus.vector-fields 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.vector-fields.ts
// 流线不解微分方程，用四阶龙格-库塔从给定的点数值地走一段，再看终点满足什么关系。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { rk4, type Vec } from './math.vector-calculus._vc.ts';

export const verification: Verification = {
  lesson: 'math.vector-calculus.vector-fields',
  notes: {
    p1: '把两处的坐标代进四个场，由箭头的方位角（135° 和 −45°）挑；另让一小片东西从两处各随场走一小步，看位移的正负号。',
    p2: '取 k = 1，从 (1,0)、(5.2,0) 用龙格-库塔沿场走，记下转满一圈的时间，求比；另用圆周长除以速度求比。',
    p3: '从原点用龙格-库塔沿场走，离开以后头一次在原点近旁横坐标由负变正的时刻；另把 r(t) = (4 sin(t/2), 4 − 4cos(t/2)) 代进方程核对，并求它头一次回到原点的时刻。',
    p4: '从 (1,1) 沿 F = (x, 3y) 走 0.5 个单位时间，终点 (x, y) 满足 y = x^k，k = ln y / ln x；再取另一个时长核对。',
  },
  compute() {
    // p1
    const fields = [([x, y]: Vec): Vec => [x, y], ([x, y]: Vec): Vec => [-x, -y], ([x, y]: Vec): Vec => [-y, x], ([x, y]: Vec): Vec => [y, -x]];
    const bearing = (v: Vec): number => (Math.atan2(v[1], v[0]) * 180) / Math.PI;
    const p1 = fields.flatMap((F, i) => (Math.abs(bearing(F([1, 1])) - 135) < 1e-9 && Math.abs(bearing(F([-1, -1])) + 45) < 1e-9 ? [i + 1] : []));
    const p1b = fields.flatMap((F, i) => {
      const a = rk4(F, [1, 1], 1e-3, 10);
      const b = rk4(F, [-1, -1], 1e-3, 10);
      return a[0] < 1 && a[1] > 1 && b[0] > -1 && b[1] < -1 ? [i + 1] : [];
    });
    if (p1.join() !== p1b.join()) throw new Error('p1：两种办法不一致');

    // p2
    const F2 = ([x, y]: Vec): Vec => [-y / (x * x + y * y), x / (x * x + y * y)];
    const period = (r: number): number => {
      const dt = (r * r) / 1000;
      let p: Vec = [r, 0];
      let turned = 0;
      for (let k = 1; ; k++) {
        const q = rk4(F2, p, dt, 1);
        const step = Math.atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1]);
        if (turned + step >= 2 * Math.PI) return (k - 1 + (2 * Math.PI - turned) / step) * dt;
        turned += step;
        p = q;
      }
    };
    const p2 = period(5.2) / period(1);
    const byLength = (r: number): number => (2 * Math.PI * r) / Math.hypot(...F2([r, 0]));
    if (Math.abs(byLength(5.2) / byLength(1) - p2) > 1e-6) throw new Error('p2：两种办法不一致');

    // p3
    const F3 = ([x, y]: Vec): Vec => [2 - y / 2, x / 2];
    let duck: Vec = [0, 0];
    let p3 = 0;
    for (let k = 1; k <= 100000; k++) {
      const next = rk4(F3, duck, 0.001, 1);
      // 横坐标由负变正、又在原点近旁：在这一步里线性插值
      if (k > 1000 && duck[0] < 0 && next[0] >= 0 && Math.hypot(...next) < 0.01) {
        p3 = (k - 1 + -duck[0] / (next[0] - duck[0])) * 0.001;
        break;
      }
      duck = next;
    }
    const exact = (t: number): Vec => [4 * Math.sin(t / 2), 4 - 4 * Math.cos(t / 2)];
    for (let t = 0.1; t < 13; t += 0.1) {
      const v = exact(t + 1e-5).map((a, i) => (a - exact(t - 1e-5)[i]) / 2e-5);
      if (Math.hypot(v[0] - F3(exact(t))[0], v[1] - F3(exact(t))[1]) > 1e-8) throw new Error('p3：r(t) 不是流线');
    }
    const back = 2 * Math.acos(-1) * 2;
    if (Math.hypot(...exact(back)) > 1e-12 || Math.abs(back - p3) > 1e-6) throw new Error('p3：两种办法不一致');

    // p4
    const F4 = ([x, y]: Vec): Vec => [x, 3 * y];
    const kAt = (T: number): number => {
      const [x, y] = rk4(F4, [1, 1], T / 1000, 1000);
      return Math.log(y) / Math.log(x);
    };
    const p4 = kAt(0.5);
    if (Math.abs(kAt(0.8) - p4) > 1e-9) throw new Error('p4：两段时长得到的 k 不同');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
