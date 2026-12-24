// 独立验算 math.vector-calculus.gradient 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.gradient.ts
// p1 按题意走两段：在各个方向上搜减小最快的方向，再沿它求最小；另由停下处的方向导数为 0 解出。p2 在斜面上按定义求方向导数、二分找角，再求两段铁轨的夹角，另用和等高线的夹角算。
// p3 的最大方向导数在各个方向上搜；p4 的切线由解出的隐函数差分得到。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { argMin, bisect, derivative, grad, type Fn } from './math.vector-calculus._vc.ts';

/** 按定义求方向导数：沿 a + t u 对 t 中心差分。 */
const directional = (f: Fn, a: number[], u: number[]): number => derivative((t) => f([a[0] + t * u[0], a[1] + t * u[1]]), 0);

/** 两种办法的结果要对得上。 */
function agree(name: string, a: number, b: number, tol = 1e-6): number {
  if (Math.abs(a - b) > tol) throw new Error(`${name}：两种办法不一致，${a} 和 ${b}`);
  return a;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.gradient',
  notes: {
    p1: '方向角先粗搜再细化，找出按定义方向导数最小的方向，沿射线用黄金分割法求最小值点；另用梯度方向、由方向导数为 0 二分求停下的点。两种办法各走两段。',
    p2: '斜面 z = 0.11x，方向角 θ 处按定义求坡度，二分找坡度等于 0.033 的 θ，再由点积求两段铁轨的夹角；另由「走 1000 米，在最陡方向上只前进 300 米」算出每笔和等高线的夹角，加倍。',
    p3: '方向角每 0.1° 取一个单位向量，按定义求方向导数，取最大的再用黄金分割法细化。',
    p4: '对 x = 1 ± h 用二分法解出曲线上 y 的值，中心差分得斜率 k，m = 2 − k。',
  },
  compute() {
    // p1
    const f1: Fn = ([x, y]) => x * x + 2 * y * y;
    const searchLeg = (from: number[]): number[] => {
      const slope = (th: number): number => directional(f1, from, [Math.cos(th), Math.sin(th)]);
      let k1 = 0;
      for (let k = 1; k < 3600; k++) if (slope((2 * Math.PI * k) / 3600) < slope((2 * Math.PI * k1) / 3600)) k1 = k;
      const h1 = (2 * Math.PI) / 3600;
      const th1 = argMin(slope, (k1 - 1) * h1, (k1 + 1) * h1);
      const s1 = argMin((s) => f1([from[0] + s * Math.cos(th1), from[1] + s * Math.sin(th1)]), 0, 10);
      return [from[0] + s1 * Math.cos(th1), from[1] + s1 * Math.sin(th1)];
    };
    const gradientLeg = (from: number[]): number[] => {
      const d = grad(f1, from).map((v) => -v);
      const at = (t: number): number[] => [from[0] + t * d[0], from[1] + t * d[1]];
      return at(bisect((t) => directional(f1, at(t), d), 0, 5));
    };
    const bySearch = searchLeg(searchLeg([2, 1]));
    const p1 = gradientLeg(gradientLeg([2, 1])).map((v, i) => agree('p1', v, bySearch[i], 1e-4));

    // p2
    const f2: Fn = ([x]) => 0.11 * x;
    const angle = bisect((th) => directional(f2, [0, 0], [Math.cos(th), Math.sin(th)]) - 0.033, 0, Math.PI / 2);
    // 掉头的地方是原点：前一段从 −(cos θ, sin θ) 那一边开来，后一段朝 (cos θ, −sin θ) 开走。
    const [from2, to2] = [[-Math.cos(angle), -Math.sin(angle)], [Math.cos(angle), -Math.sin(angle)]];
    const between = (Math.acos(from2[0] * to2[0] + from2[1] * to2[1]) * 180) / Math.PI;
    // 走 1000 米升高 33 米；最陡方向上升高 33 米只要走 33/0.11 米，这是 1000 米在最陡方向上的投影。两笔和等高线的夹角相等，合起来就是「人」字的夹角。
    const p2 = agree('p2', between, (2 * Math.asin(33 / 0.11 / 1000) * 180) / Math.PI);

    // p3
    const f3: Fn = ([x, y]) => Math.log(x * x + y * y);
    const along = (th: number): number => directional(f3, [3, 4], [Math.cos(th), Math.sin(th)]);
    const steps = 3600;
    let best = 0;
    for (let k = 1; k < steps; k++) if (along((2 * Math.PI * k) / steps) > along((2 * Math.PI * best) / steps)) best = k;
    const h = (2 * Math.PI) / steps;
    const p3 = along(argMin((th) => -along(th), best * h - h, best * h + h));

    // p4
    const F = (x: number, y: number): number => x ** 3 + y ** 3 - 9;
    const yOf = (x: number): number => bisect((y) => F(x, y), 1.5, 2.5);
    if (Math.abs(yOf(1) - 2) > 1e-12) throw new Error('p4：曲线不过 (1,2)');
    const k = derivative(yOf, 1);
    const p4 = [k, 2 - k];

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
