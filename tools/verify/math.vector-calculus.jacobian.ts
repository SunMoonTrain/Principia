// 独立验算 math.vector-calculus.jacobian 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.jacobian.ts
// p1 解方程组，另造一套真的水管模型核对；p2 随机取光滑的 f、g 逐条试，反例按选项构造。
// 雅可比矩阵按定义逐个偏导数做中心差分；p3 不用矩阵乘积，把复合函数整个代出来对 t 求导。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { derivative, det2, jacobian, rng, solve, type Vec } from './math.vector-calculus._vc.ts';

/** 两种办法的结果要对得上。 */
function agree(name: string, a: number, b: number, tol = 1e-6): number {
  if (Math.abs(a - b) > tol) throw new Error(`${name}：两种办法不一致，${a} 和 ${b}`);
  return a;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.jacobian',
  notes: {
    p1: '两次试拧排成两列，消元解方程组；另造一套热水 60 ℃、冷水 20 ℃ 的水管，核对试拧的读数，再由混合的水温直接解出冷热水量。',
    p2: '随机取 20 组光滑的 f、g，差分求复合函数的雅可比矩阵，看每条说法是否总成立；E 由行列式处处不是 1 推出，另用随机点核对确有恢复不到的点；C、D 用具体的 f、g 推翻。',
    p3: '把 g(t) 代进 f 得 t ↦ (t⁵, t² + t³)，对两个分量分别在 t = 1 处中心差分求导。',
    p4: '核对 f(1,1) = 0，中心差分求雅可比矩阵，再算二阶行列式。',
  },
  compute() {
    // p1
    const byColumns = solve([[0.3, -0.2], [0.1, 0.2]], [2, 0]);
    // 一套合乎读数的水管：热水 60 ℃、冷水 20 ℃，现在每分钟 2.5 升和 7.5 升；旋钮每度分别加 0.1 升、0.2 升。
    const shower = ([a, b]: Vec): Vec => {
      const hot = 2.5 + 0.1 * a;
      const cold = 7.5 + 0.2 * b;
      return [(60 * hot + 20 * cold) / (hot + cold), hot + cold];
    };
    const J1 = jacobian(shower, [0, 0]).flat();
    [0.3, -0.2, 0.1, 0.2].forEach((v, i) => agree('p1 读数', J1[i], v));
    // 总量不变、水温从 30 ℃ 到 32 ℃：热水量 x 满足 60x + 20(10 − x) = 320。
    const hot = (320 - 200) / 40;
    const byMixing = [(hot - 2.5) / 0.1, (10 - hot - 7.5) / 0.2];
    const p1 = byColumns.map((v, i) => agree('p1', v, byMixing[i]));

    // p2
    const rand = rng(207);
    const smooth = (n: number, m: number): ((x: Vec) => Vec) => {
      const A = Array.from({ length: m }, () => Array.from({ length: 2 * n + 1 }, () => 2 * rand() - 1));
      return (x) => A.map((r) => r[2 * n] + x.reduce((s, xi, i) => s + r[i] * xi + r[n + i] * Math.sin(xi + i), 0));
    };
    const det3 = (M: Vec[]): number =>
      M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
    const holds = [true, true, true, true, true];
    for (let trial = 0; trial < 20; trial++) {
      const f = trial === 0 ? ([x, y]: Vec): Vec => [x, y] : smooth(3, 2);
      const g = trial === 0 ? ([x, y]: Vec): Vec => [x, y, 0] : smooth(2, 3);
      const pt = [rand(), rand(), rand()];
      const Jf = jacobian(f, pt);
      const Jgf = jacobian((x) => g(f(x)), pt);
      const Jfg = jacobian((x) => f(g(x)), [rand(), rand()]);
      if (!(Jf.length === 3 && Jf[0].length === 2)) holds[0] = false;
      if (Jgf.length !== 3 || Jgf[0].length !== 3 || Math.abs(det3(Jgf)) > 1e-7) holds[1] = false;
      if (Jfg.length !== 2 || Math.abs(det2(Jfg)) > 1e-7) holds[2] = false;
      // J_f J_g 是 2 行 2 列，和 3 行 3 列的 J_{g∘f} 大小就不同
      if (Jf.length !== Jgf.length) holds[3] = false;
      const back = g(f(pt));
      if (!back.some((v, i) => Math.abs(v - pt[i]) > 1e-6)) holds[4] = false;
    }
    const p2 = holds.flatMap((ok, i) => (ok ? [i + 1] : []));

    // p3
    const g = (t: number): Vec => [t * t, t ** 3];
    const f = ([x, y]: Vec): Vec => [x * y, x + y];
    const p3 = [0, 1].map((i) => derivative((t) => f(g(t))[i], 1));

    // p4
    const F4 = ([x, y]: Vec): Vec => [x - x * y, -y + x * y];
    if (F4([1, 1]).some((v) => Math.abs(v) > 1e-15)) throw new Error('p4：(1,1) 不是零点');
    const p4 = det2(jacobian(F4, [1, 1]));

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
