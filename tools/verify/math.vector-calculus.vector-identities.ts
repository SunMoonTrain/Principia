// 独立验算 math.vector-calculus.vector-identities 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.vector-identities.ts
// 不用乘积法则这类恒等式：拉普拉斯算子按「小圆上的平均值比中心多多少」算，
// 散度按「穿过小立方体的通量除以体积」算，乘积、叉积都先逐点乘出来再求。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, fluxDensity, type Vec } from './math.vector-calculus._vc.ts';

/** 平面上以 p 为圆心、半径 eps 的圆上 f 的平均值（m 个等分点）。 */
const circleMean = (f: (x: number, y: number) => number, p: number[], eps: number, m = 360): number =>
  Array.from({ length: m }, (_, k) => f(p[0] + eps * Math.cos((2 * Math.PI * k) / m), p[1] + eps * Math.sin((2 * Math.PI * k) / m))).reduce((s, v) => s + v, 0) / m;

export const verification: Verification = {
  lesson: 'math.vector-calculus.vector-identities',
  notes: {
    p1: '造一张具体的照片：暗 0.2、亮 0.8，接头处用三次多项式 x²(3 − x) 一类的磨圆。拉普拉斯算子一次按「小圆平均 − 中心」算，一次按二阶差分算；两次都得到同一组选项才算。',
    p2: '先逐点乘出 fF = (x²yz, xy²z, xyz²)，再按小立方体的通量求散度。',
    p3: '平面上 4(圆周平均 − 中心值)/ε² 给出拉普拉斯算子；对 a = 0、1 在 (1,1) 处各算一次，它是 a 的一次函数，解出为 0 的 a。',
    p4: '逐点算叉积 F × G，再按小立方体的通量求散度。',
  },
  compute() {
    // p1
    // 斜率 s(x)：0 → 0.1（x 从 0 到 1 光滑地升起）→ 0（x 从 6 到 7 光滑地降下）；亮度是它的积分，升高正好 0.6。
    const step = (x: number): number => (x <= 0 ? 0 : x >= 1 ? x - 0.5 : x ** 3 - x ** 4 / 2);
    const photo = (x: number): number => 0.2 + 0.1 * (step(x) - step(x - 6));
    const c = 0.05;
    const eps1 = 1e-2;
    const lapMean = (x: number): number => (4 * (circleMean((u) => photo(u), [x, 0], eps1) - photo(x))) / (eps1 * eps1);
    const lapDiff = (x: number): number => (photo(x + 1e-3) - 2 * photo(x) + photo(x - 1e-3)) / 1e-6;
    const judge = (lap: (x: number) => number): number[] => {
      const seen = (x: number): number => photo(x) - c * lap(x);
      const grid = Array.from({ length: 1001 }, (_, k) => -1.5 + 0.01 * k);
      const brightest = grid.reduce((a, b) => (seen(b) > seen(a) ? b : a));
      const darkest = grid.reduce((a, b) => (seen(b) < seen(a) ? b : a));
      const negative = (x: number): number => 1 - photo(x) + c * lap(x);
      const ok = [
        darkest > 0 && darkest < 1 && seen(darkest) < 0.2 - 1e-5, // A
        seen(3.5) > photo(3.5) + 1e-5, // B：过渡带正中间更亮
        grid.filter((x) => x > 0 && x < 7).every((x) => seen(x) > photo(x) + 1e-9), // C
        brightest > 6 && brightest < 7 && seen(brightest) > 0.8 + 1e-5, // D
        negative(brightest) > 1 - photo(7) + 1e-5, // E：底片上，原来亮线的位置仍比旁边的平区更亮
      ];
      return ok.flatMap((v, i) => (v ? [i + 1] : []));
    };
    const p1 = judge(lapMean);
    if (judge(lapDiff).join() !== p1.join()) throw new Error('p1：两种办法不一致');

    // p2
    const G2 = ([x, y, z]: Vec): Vec => [x, y, z].map((c) => x * y * z * c);
    const p2 = fluxDensity(G2, [1, 1, 2]);

    // p3
    const lap2 = (a: number): number => {
      const f = (x: number, y: number): number => x ** 3 + a * x * y * y;
      const eps = 1e-2;
      return (4 * (circleMean(f, [1, 1], eps) - f(1, 1))) / (eps * eps);
    };
    const p3 = -lap2(0) / (lap2(1) - lap2(0));

    // p4
    const H = (p: Vec): Vec => cross([p[2], p[0], p[1]], p);
    const p4 = fluxDensity(H, [1, 2, 3]);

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
