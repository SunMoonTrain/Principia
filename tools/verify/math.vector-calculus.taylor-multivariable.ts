// 独立验算 math.vector-calculus.taylor-multivariable 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.taylor-multivariable.ts
// 二阶偏导数用中心差分；p4 直接在驻点周围比较函数值，沿直线走两小步找边界，另用黑塞矩阵解一遍。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { grad, hessian, onCircle, type Fn } from './math.vector-calculus._vc.ts';

export const verification: Verification = {
  lesson: 'math.vector-calculus.taylor-multivariable',
  notes: {
    p1: '中心差分求 (1,1) 处的四个二阶偏导数，按行排开。',
    p2: '泰勒多项式的 xy 项系数是 ½·2f_xy = f_xy：中心差分求 (0,0) 处的 f_xy。',
    p3: '中心差分求 (0,0) 处的梯度和黑塞矩阵，拼出二阶泰勒多项式，代入 (0.1, 0.05)。',
    p4: '在两个驻点周围的小圆上找更低的点，定出哪一处不是极小；再沿斜率 k 往两头各走 10⁻⁴，看是不是都更低，二分找 k 的边界。另用差分求的黑塞矩阵解二次项等于 0 的 k。',
  },
  compute() {
    // p1
    const f1: Fn = ([x, y]) => x ** 3 * y + 2 * y * y;
    const p1 = hessian(f1, [1, 1]).flat();

    // p2
    const f2: Fn = ([x, y]) => Math.cos(x + 2 * y);
    const p2 = hessian(f2, [0, 0])[0][1];

    // p3
    const f3: Fn = ([x, y]) => Math.log(1 + x + 2 * y);
    const g3 = grad(f3, [0, 0]);
    const H3 = hessian(f3, [0, 0]);
    const h = [0.1, 0.05];
    const p3 = f3([0, 0]) + g3[0] * h[0] + g3[1] * h[1] + 0.5 * (H3[0][0] * h[0] * h[0] + 2 * H3[0][1] * h[0] * h[1] + H3[1][1] * h[1] * h[1]);

    // p4
    const V: Fn = ([x, y]) => x ** 3 + y * y - 3 * x * y + 1.5 * x;
    const points = [[1, 1.5], [0.5, 0.75]];
    for (const q of points) if (grad(V, q).some((v) => Math.abs(v) > 1e-8)) throw new Error('p4：不是驻点');
    // 欧拉的办法：横着、竖着各看一次，两处都像极小
    for (const [x, y] of points) for (const e of [-1e-3, 1e-3]) {
      if (V([x + e, y]) <= V([x, y]) || V([x, y + e]) <= V([x, y])) throw new Error('p4：横着、竖着不都是上坡');
    }
    const wrong = points.filter((q) => onCircle(V, q, 1e-3).some((v) => v < V(q)));
    if (wrong.length !== 1) throw new Error('p4：不是极小的驻点不止一处，或者没有');
    const [x0, y0] = wrong[0];
    // 办法一：沿斜率 k 往两头各走一小步，两头都更低才算；从中间的 k 往两边二分找边界
    const down = (k: number): boolean => [-1e-4, 1e-4].every((e) => V([x0 + e, y0 + k * e]) < V([x0, y0]));
    let inside = NaN;
    for (let k = -20; k <= 20; k += 0.1) if (down(k)) inside = k;
    const edge = (outside: number): number => {
      let [a, b] = [inside, outside];
      for (let i = 0; i < 60; i++) {
        const m = (a + b) / 2;
        if (down(m)) a = m;
        else b = m;
      }
      return a;
    };
    const byWalking = [edge(-20), edge(20)];
    // 办法二：差分求黑塞矩阵，解二次项等于 0 的 k
    const H4 = hessian(V, [x0, y0]);
    const root = Math.sqrt(H4[0][1] ** 2 - H4[0][0] * H4[1][1]);
    const p4 = [(-H4[0][1] - root) / H4[1][1], (-H4[0][1] + root) / H4[1][1]];
    p4.forEach((v, i) => {
      if (Math.abs(v - byWalking[i]) > 2e-4) throw new Error(`p4：两种办法不一致，${v} 和 ${byWalking[i]}`);
    });

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
