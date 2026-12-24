// 独立验算 math.complex-analysis.complex-numbers 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.complex-numbers.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cx, polyRoots } from './math.complex-analysis._complex.ts';

export const verification: Verification = {
  lesson: 'math.complex-analysis.complex-numbers',
  notes: {
    p1: '同时迭代求 t² − 10t + 40 的两个根（polyRoots），取虚部为正的；再在 b ∈ (0, 10) 上二分解 |5 + bi|² = 40 核对，并直接乘出两份的积。',
    p2: '用 atan2 求辐角主值（取在 (−π, π]），和四个选项的数比。',
    p3: '不用复数：绞架取 200 个随机的整数坐标，按「右转 (a, b) → (b, −a)、左转 (a, b) → (−b, a)」走出两根桩，取中点，检查 200 次都是同一点；再用复数乘 ∓i 算一次核对。',
    p4: '不用乘 i：把向量 (4,2) − (1,1) 乘以逆时针转 90° 的旋转矩阵 [[0,−1],[1,0]]，再加回 (1,1)。',
  },
  compute() {
    const parts = polyRoots([1, -10, 40]);
    const p1 = parts.filter((t) => t.im > 0)[0];
    let lo = 0;
    let hi = 10;
    for (let k = 0; k < 200; k++) {
      const m = (lo + hi) / 2;
      if (25 + m * m < 40) lo = m;
      else hi = m;
    }
    if (!p1.isClose(cx(5, lo), 1e-9)) throw new Error('p1：两种算法不一致');
    if (!p1.mul(cx(10).sub(p1)).isClose(cx(40), 1e-9)) throw new Error('p1：两份的积不是 40');

    const arg = cx(-Math.sqrt(3), 1).arg();
    const opts = [-Math.PI / 6, Math.PI / 6, (2 * Math.PI) / 3, (5 * Math.PI) / 6];
    const p2 = opts.map((v, i) => (Math.abs(v - arg) < 1e-12 ? i + 1 : 0)).filter((i) => i > 0);

    const oak = [0, 0];
    const pine = [80, 60];
    const walk = (gx: number, gy: number) => {
      const [ax, ay] = [oak[0] - gx, oak[1] - gy];
      const [bx, by] = [pine[0] - gx, pine[1] - gy];
      const s1 = [oak[0] + ay, oak[1] - ax]; // 右转直角
      const s2 = [pine[0] - by, pine[1] + bx]; // 左转直角
      return [(s1[0] + s2[0]) / 2, (s1[1] + s2[1]) / 2];
    };
    const p3 = walk(17, 230);
    let seed = 7;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return (seed % 2001) - 1000;
    };
    for (let k = 0; k < 200; k++) {
      const g = [rand(), rand()];
      const m = walk(g[0], g[1]);
      if (m[0] !== p3[0] || m[1] !== p3[1]) throw new Error('p3：宝藏的位置和绞架有关');
      const z = cx(g[0], g[1]);
      const mid = cx(0, -1).mul(cx(0).sub(z)).add(cx(80, 60).add(cx(0, 1).mul(cx(80, 60).sub(z)))).scale(0.5);
      if (!mid.isClose(cx(p3[0], p3[1]), 1e-9)) throw new Error('p3：两种算法不一致');
    }

    const [vx, vy] = [4 - 1, 2 - 1];
    const p4 = [0 * vx - 1 * vy + 1, 1 * vx + 0 * vy + 1];
    return {
      p1: { type: 'tuple', value: [p1.re, p1.im] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
