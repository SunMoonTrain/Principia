// 独立验算 math.linear-algebra.linear-maps 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.linear-maps.ts
// 变换都按几何定义写成函数，标准矩阵由基向量的像读出，不用正文的旋转矩阵公式。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { fromColumns, inverse, matMul } from './math.linear-algebra._la.ts';

/** 绕原点逆时针转 θ：用复数乘法 (x + iy)(cos θ + i sin θ)。 */
const rotate =
  (theta: number) =>
  ([x, y]: number[]): number[] => [x * Math.cos(theta) - y * Math.sin(theta), x * Math.sin(theta) + y * Math.cos(theta)];
const matrixOf = (T: (v: number[]) => number[]): number[][] => fromColumns([T([1, 0]), T([0, 1])]);
const clean = (M: number[][]): number[] => M.flat().map((v) => (Math.abs(v) < 1e-12 ? 0 : v));

export const verification: Verification = {
  lesson: 'math.linear-algebra.linear-maps',
  notes: {
    p1: '先核对照抄 (−y, x) 在 y 轴朝下的屏幕上看起来是顺时针；再把屏幕坐标换成 y 轴朝上的坐标，用复数乘法转 π/2，再换回来；另一种办法用看上去的方向角加 90°、长度不变算，两种比对。',
    p2: '设标准矩阵是 M，由 e₁、e₂、(3, 3, 3) 的像解出 M = YX⁻¹，读第三列；再在图上从第一个方块起逐次挪 9 次，核对回到起点、一路上正好 9 个不同的方块。',
    p3: '先做 (x, y) ↦ (x, −y)、再用复数乘法转 π/2，把复合变换作用在 e₁、e₂ 上，像排成列。',
    p4: '设标准矩阵是 M，M 乘以以 (1, 1)、(1, −1) 为列的矩阵 X 等于以 (3, 1)、(1, 3) 为列的矩阵 Y，所以 M = YX⁻¹（X⁻¹ 用 (X | I) 消元求）。',
  },
  compute() {
    // p1
    const flip = ([x, y]: number[]): number[] => [x, -y];
    const copied = flip([-5, 2]); // 照抄公式得到的方向，换成 y 轴朝上来看
    if (rotate(-Math.PI / 2)(flip([2, 5])).some((v, i) => Math.abs(v - copied[i]) > 1e-12)) throw new Error('p1：照抄公式看起来不是顺时针');
    const p1 = flip(rotate(Math.PI / 2)(flip([2, 5])));
    const seen = Math.atan2(-5, 2) + Math.PI / 2; // 屏幕上看到的方向角，从朝右算起、逆时针为正
    const byAngle = [Math.hypot(2, 5) * Math.cos(seen), -Math.hypot(2, 5) * Math.sin(seen)];
    if (byAngle.some((v, i) => Math.abs(v - p1[i]) > 1e-12)) throw new Error('p1：两种算法不一致');

    // p2
    const drawing = matMul(
      fromColumns([
        [-7, -4],
        [7, -4],
        [0, 0],
      ]),
      inverse(
        fromColumns([
          [1, 0, 0],
          [0, 1, 0],
          [3, 3, 3],
        ]),
      ),
    );
    const p2 = drawing.map((row) => row[2]);
    let pen = [0, 0];
    const cubes = new Set<string>();
    for (const step of [[-7, -4], [7, -4], p2])
      for (let k = 0; k < 3; k++) {
        cubes.add(pen.map((c) => Math.round(c)).join());
        pen = [pen[0] + step[0], pen[1] + step[1]];
      }
    if (pen.some((v) => Math.abs(v) > 1e-9)) throw new Error('p2：图上没有回到起点');
    if (cubes.size !== 9) throw new Error('p2：不是九个方块');

    // p3
    const p3 = clean(matrixOf((v) => rotate(Math.PI / 2)([v[0], -v[1]])));

    // p4
    const X = fromColumns([
      [1, 1],
      [1, -1],
    ]);
    const Y = fromColumns([
      [3, 1],
      [1, 3],
    ]);
    const p4 = clean(matMul(Y, inverse(X)));

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
