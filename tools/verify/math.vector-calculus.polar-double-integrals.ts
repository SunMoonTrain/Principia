// 独立验算 math.vector-calculus.polar-double-integrals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.polar-double-integrals.ts
// p1–p3 不用极坐标：在直角坐标里写成累次积分，用嵌套的双指数求积数值地算；圆环的下边界在 x = 1 处有折点，在那里拆开。
// p3 另用细圆环求和核对；p4 用格点和随机点各撒一遍，数落进等面积小块里的份额。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate2, richardson, rng } from './math.vector-calculus._vc.ts';

/** 两种办法的结果要对得上。 */
function agree(name: string, a: number, b: number, tol = 1e-6): number {
  if (Math.abs(a - b) > tol) throw new Error(`${name}：两种办法不一致，${a} 和 ${b}`);
  return a;
}

/** 第一象限里 1 ≤ x² + y² ≤ 4 的部分上的积分：x 在 [0,1] 和 [1,2] 两段分开算。 */
const quarterAnnulus = (g: (x: number, y: number) => number): number =>
  integrate2(g, 0, 1, (x) => Math.sqrt(1 - x * x), (x) => Math.sqrt(4 - x * x)) + integrate2(g, 1, 2, () => 0, (x) => Math.sqrt(4 - x * x));

/** 圆盘 x² + y² ≤ R² 上的积分。 */
const disk = (g: (x: number, y: number) => number, R: number): number =>
  integrate2(g, -R, R, (x) => -Math.sqrt(Math.max(0, R * R - x * x)), (x) => Math.sqrt(Math.max(0, R * R - x * x)));

export const verification: Verification = {
  lesson: 'math.vector-calculus.polar-double-integrals',
  notes: {
    p1: '直角坐标：x 从 −1 到 1，y 从 −√(1−x²) 到 √(1−x²)，数值积分 x² + y²。',
    p2: '直角坐标：x 在 [0,1] 时 y 从 √(1−x²) 到 √(4−x²)，x 在 [1,2] 时 y 从 0 到 √(4−x²)，被积函数取 1。',
    p3: 'A = 1 时的总人口：在第一象限的大正方形上数值积分 e^{−b√(x²+y²)}，再乘 4；另用细圆环的精确面积乘密度求和。由总人口反求两年的 A，相除。',
    p4: '(u, v, w) 取 128×128×64 个格子中点，数落进 8 环 × 8 扇、64 个等面积小块的份额；另撒 40 万个随机点，数落进圆盘里小正方格的份额。份额都合面积的才算均匀。',
  },
  compute() {
    const p1 = disk((x, y) => x * x + y * y, 1);
    const p2 = quarterAnnulus(() => 1);

    // p3：A = 1 时的总人口
    const byGrid = (b: number): number => 4 * integrate2((x, y) => Math.exp(-b * Math.hypot(x, y)), 0, 40 / b, () => 0, () => 40 / b, 1 / 40);
    const byRings = (b: number): number =>
      richardson((n) => {
        const dr = 40 / b / n;
        let s = 0;
        for (let i = 0; i < n; i++) s += Math.PI * (((i + 1) * dr) ** 2 - (i * dr) ** 2) * Math.exp(-b * (i + 0.5) * dr);
        return s;
      }, 4000);
    const ratio = (people: (b: number) => number): number => 860 / people(0.23) / (110 / people(1.26));
    const p3 = agree('p3', ratio(byRings), ratio(byGrid), 1e-6);
    agree('p3 总人口', byRings(1.26), byGrid(1.26), 1e-5);

    // p4：每种办法给出 (r, θ/2π)
    const recipes: ((u: number, v: number, w: number) => [number, number])[] = [
      (u, _v, w) => [u, w],
      (u, v, w) => [Math.max(u, v), w],
      (u) => [Math.sqrt(u), u],
      (u, v, w) => [(u + v) / 2, w],
      (u, v, w) => [u + v > 1 ? 2 - (u + v) : u + v, w],
    ];
    const byCells = (rec: (typeof recipes)[number]): boolean => {
      const count = new Array<number>(64).fill(0);
      for (let i = 0; i < 128; i++)
        for (let j = 0; j < 128; j++)
          for (let k = 0; k < 64; k++) {
            const [r, t] = rec((i + 0.5) / 128, (j + 0.5) / 128, (k + 0.5) / 64);
            count[Math.min(7, Math.floor(8 * r * r)) * 8 + Math.min(7, Math.floor(8 * t))]++;
          }
      return count.every((c) => Math.abs(c / 2 ** 20 - 1 / 64) < 0.1 / 64);
    };
    const bySquares = (rec: (typeof recipes)[number]): boolean => {
      const random = rng(606);
      const count = new Map<string, number>();
      const N = 400000;
      for (let i = 0; i < N; i++) {
        const [r, t] = rec(random(), random(), random());
        const key = `${Math.floor(4 * r * Math.cos(2 * Math.PI * t))},${Math.floor(4 * r * Math.sin(2 * Math.PI * t))}`;
        count.set(key, (count.get(key) ?? 0) + 1);
      }
      for (let i = -4; i < 4; i++)
        for (let j = -4; j < 4; j++) {
          const far = Math.hypot(Math.max(-i, i + 1), Math.max(-j, j + 1)) / 4;
          if (far > 1) continue; // 不整个在圆盘里的格子不看
          if (Math.abs((count.get(`${i},${j}`) ?? 0) / N - 1 / 16 / Math.PI) > 0.1 / 16 / Math.PI) return false;
        }
      return true;
    };
    const p4 = recipes.flatMap((rec, i) => {
      const a = byCells(rec);
      if (a !== bySquares(rec)) throw new Error(`p4 第 ${i + 1} 项：两种办法不一致`);
      return a ? [i + 1] : [];
    });

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
