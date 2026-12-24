// 独立验算 math.linear-algebra.quadratic-forms 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.quadratic-forms.ts
// p1 用二次型在 e_i、e_i + e_j 上的值反推矩阵，再用椭圆的面积核对；p2 在单位圆上求二次型的最小值；
// p3 由最高点、最右点所在的直线定出二次型，用特征值算，再在椭圆上直接找长轴、短轴核对；
// p4 用对称消元（配方）数主元的正负号，再拿特征值的正负号核对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { argMin, charPoly, circleMinMax, matVec, dot, polyRoots, simpson, type Mat, type Vec } from './math.linear-algebra._la.ts';

const form = (A: Mat) => (x: Vec): number => dot(x, matVec(A, x));

/** 对称消元（不换行）：依次取主元 d_k，从后面的行列减去，相当于逐个配方。返回各主元。 */
function pivots(A: Mat): number[] {
  const M = A.map((row) => [...row]);
  const n = M.length;
  const d: number[] = [];
  for (let k = 0; k < n; k++) {
    if (Math.abs(M[k][k]) < 1e-12) throw new Error('主元为 0');
    d.push(M[k][k]);
    for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++) M[i][j] -= (M[i][k] * M[k][j]) / M[k][k];
  }
  return d;
}

export const verification: Verification = {
  lesson: 'math.linear-algebra.quadratic-forms',
  notes: {
    p1: 'a_ii = Q(e_i)，a_12 = [Q(e₁ + e₂) − Q(e₁) − Q(e₂)]/2，再算 4 倍的行列式；另一种办法：数值积分求椭圆 Q ≤ 1 的面积 π/√det，倒推行列式。并核对题面的 40 个素数。',
    p2: '每个矩阵在单位圆上粗扫再细化求 xᵀAx 的最小值，最小值大于 0 才正定。',
    p3: '由最高点、最右点所在的两条直线定出二次型，求特征值和特征向量，得轴长之比和倾角；另一种办法：在这个椭圆上直接搜最高、最右的点核对题面，再按方向搜离中心最远、最近的点，核对比和角度。',
    p4: '写出对称矩阵，对称消元（逐个配方）得主元，数正负；再求特征多项式的根，核对正、负特征值的个数相同。',
  },
  compute() {
    // p1
    const Q1 = (x: number, y: number): number => x * x + x * y + 41 * y * y;
    const a12 = (Q1(1, 1) - Q1(1, 0) - Q1(0, 1)) / 2;
    const p1 = 4 * (Q1(1, 0) * Q1(0, 1) - a12 * a12);
    // 另一种办法：椭圆 Q ≤ 1 的面积是 π/√det，面积用极坐标 ∫ dt / (2Q(cos t, sin t)) 算
    const area = simpson((t) => 1 / (2 * Q1(Math.cos(t), Math.sin(t))), 0, 2 * Math.PI, 20000);
    if (Math.abs(4 * (Math.PI / area) ** 2 - p1) > 1e-6) throw new Error('p1：和椭圆的面积对不上');
    // 核对题面：n 从 0 到 39，Q(n, 1) 都是素数，n = 40 不是
    const isPrime = (m: number): boolean => {
      for (let d = 2; d * d <= m; d++) if (m % d === 0) return false;
      return m > 1;
    };
    for (let n = 0; n <= 40; n++) if (isPrime(Q1(n, 1)) !== n < 40) throw new Error('p1：题面的素数不对');

    // p2
    const options: Mat[] = [
      [
        [2, 1],
        [1, 3],
      ],
      [
        [2, 3],
        [3, 4],
      ],
      [
        [-1, 0],
        [0, -2],
      ],
      [
        [4, -2],
        [-2, 2],
      ],
      [
        [1, 1],
        [1, 1],
      ],
    ];
    const p2 = options.flatMap((A, k) => (circleMinMax(form(A))[0] > 1e-7 ? [k + 1] : []));

    // p3
    // ax² + 2bxy + cy²，取 b = −2：最高、最低点在 x = −(b/a)y = 2y/3，最左、最右的点在 y = −(b/c)x = x/3
    const b3 = -2;
    const A3 = [
      [-b3 / (2 / 3), b3],
      [b3, -b3 / (1 / 3)],
    ];
    const [l1, l2] = polyRoots(charPoly(A3))
      .map(([re]) => re)
      .sort((a, b) => a - b);
    // 长轴沿较小的特征值的特征向量 (−a₁₂, a₁₁ − λ₁)
    const p3 = [Math.sqrt(l2 / l1), (Math.atan((A3[0][0] - l1) / -A3[0][1]) * 180) / Math.PI];
    // 另一种办法：中心到椭圆的距离是 1/√Q。先在椭圆上直接找最高、最右的点，核对题面的两条直线，再找最远、最近的方向
    const q3 = (x: number, y: number): number => form(A3)([x, y]);
    const r3 = (t: number): number => 1 / Math.sqrt(q3(Math.cos(t), Math.sin(t)));
    const top = argMin((t) => -r3(t) * Math.sin(t), 0, Math.PI);
    const right = argMin((t) => -r3(t) * Math.cos(t), -Math.PI / 2, Math.PI / 2);
    if (Math.abs(Math.cos(top) / Math.sin(top) - 2 / 3) > 1e-5) throw new Error('p3：最高点不在 x = 2y/3 上');
    if (Math.abs(Math.tan(right) - 1 / 3) > 1e-5) throw new Error('p3：最右的点不在 y = x/3 上');
    const far = argMin((t) => -r3(t), 0, Math.PI / 2);
    const near = argMin(r3, Math.PI / 2, Math.PI);
    if (Math.abs(r3(far) / r3(near) - p3[0]) > 1e-8 || Math.abs((far * 180) / Math.PI - p3[1]) > 1e-4) throw new Error('p3：和椭圆上直接找的长轴、短轴对不上');

    // p4：Q = x1² + 2x1x2 + 2x2² + 4x2x3 + x3²
    const A4 = [
      [1, 1, 0],
      [1, 2, 2],
      [0, 2, 1],
    ];
    const d = pivots(A4);
    const p4 = [d.filter((x) => x > 0).length, d.filter((x) => x < 0).length];
    const ev = polyRoots(charPoly(A4)).map(([re, im]) => {
      if (Math.abs(im) > 1e-9) throw new Error('p4：有复特征值');
      return re;
    });
    if (ev.filter((x) => x > 0).length !== p4[0] || ev.filter((x) => x < 0).length !== p4[1]) throw new Error('p4：和特征值的正负个数不同');
    // 核对矩阵写对了：随机几个点上 xᵀAx 等于原式
    for (const x of [
      [1, 2, 3],
      [-1, 0.5, 2],
      [0.3, -2, 1],
    ]) {
      const direct = x[0] ** 2 + 2 * x[0] * x[1] + 2 * x[1] ** 2 + 4 * x[1] * x[2] + x[2] ** 2;
      if (Math.abs(form(A4)(x) - direct) > 1e-12) throw new Error('p4：矩阵写错');
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
