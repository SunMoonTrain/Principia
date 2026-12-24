// 独立验算 physics.electromagnetism.vector-potential 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（B = ∇ × A；A 沿闭合回路的环量等于磁通量；长直导线 A_z = −(μ₀I/2π)ln s + 常数）；
// 二是不用这些式子：
//   - 旋度用 A 沿小正方形回路的环量除以面积（数值线积分），选择题在几个点上用中心差分求旋度；
//   - 换规范能抹掉几条边：一是由各格磁通量数出至少留几条边；二是 1024 种「要抹成零的边」逐一试，看顶点上的 χ 能不能定得前后一致；
//   - 长直导线：由 A_z = (μ₀I/4π)∫dz/√(s² + z²) 在两点的差数值积分（差值收敛），再对交换点二分，使总磁通量为零。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.vector-potential.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { type V3, MU0, agree, bisect, check, chosen, integrate } from './physics.electromagnetism._es.ts';

type VF = (p: V3) => V3;

/** 中心差分求旋度。 */
function curl(A: VF, p: V3, h = 1e-4): V3 {
  const d = (i: number, j: number) => {
    const a: V3 = [...p];
    const b: V3 = [...p];
    a[j] += h;
    b[j] -= h;
    return (A(a)[i] - A(b)[i]) / (2 * h);
  };
  return [d(2, 1) - d(1, 2), d(0, 2) - d(2, 0), d(1, 0) - d(0, 1)];
}

/** A 沿 xy 平面里以 c 为中心、边长 h 的正方形（逆时针）的环量：四条边数值线积分。 */
function circulationSquare(A: VF, c: V3, h: number): number {
  const corners: [number, number][] = [
    [-h / 2, -h / 2],
    [h / 2, -h / 2],
    [h / 2, h / 2],
    [-h / 2, h / 2],
  ];
  let s = 0;
  for (let i = 0; i < 4; i++) {
    const [x0, y0] = corners[i];
    const [x1, y1] = corners[(i + 1) % 4];
    s += integrate(
      (t) => {
        const a = A([c[0] + x0 + t * (x1 - x0), c[1] + y0 + t * (y1 - y0), c[2]]);
        return a[0] * (x1 - x0) + a[1] * (y1 - y0);
      },
      0,
      1,
      8,
      16,
    );
  }
  return s;
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.vector-potential',
  notes: {
    p1: 'B = ∂A_y/∂x − ∂A_x/∂y；和 A 沿边长 1 cm 的小正方形回路的环量除以面积（数值线积分，取两个不同的位置）核对。',
    p2: '在三个点上用中心差分求每个候选的旋度，和 (0, 0, B) 比较（B 取 1.3）：A、E 对；B 的旋度为零；C 的旋度是 −B ẑ；D 的旋度多了 x 分量 −2。',
    p3: '三格的环量是 2、−5、3，枚举不是零的边的集合：一条边给左右两格的贡献一正一负，最少两条就凑得出，10 − 2 = 8；另一法不看磁通量，枚举 2¹⁰ 种要抹成零的边，沿这些边把 χ 的差传下去，看顶点上的值有没有矛盾，取最多的一种。',
    p4: '两段磁通量的权重 6 ln(8.3/8)、4 ln 1.3，平分点在 6 + (2 ln 1.3 − 3 ln(8.3/8))/ln 1.3；和数值核对：两根电话线处 A_z 之差由 (μ₀I/4π)∫[1/√(s₁² + z²) − 1/√(s₂² + z²)]dz 数值积分，对交换点二分，使带正负号的总磁通量为零。',
  },
  compute() {
    // p1
    const A1: VF = ([x, y]) => [-3e-2 * y, 2e-2 * x, 0];
    const h = 0.01;
    const c1 = circulationSquare(A1, [0.3, -1.2, 0], h) / (h * h);
    const c1b = circulationSquare(A1, [-2, 0.7, 5], h) / (h * h);
    agree(c1, c1b, 'p1 两个位置', 1e-9);
    const p1 = agree(Math.abs(c1), 2e-2 + 3e-2, 'p1', 1e-9);

    // p2
    const B = 1.3;
    const cands: VF[] = [
      ([x, y]) => [-B * y + y * y, 2 * x * y, 0],
      ([x, y]) => [B * x, B * y, 0],
      ([, y]) => [B * y, 0, 0],
      ([, y, z]) => [-B * y + 3, 2 * z, 0],
      ([x, y]) => [-B * y + 5 * x, 0, 0],
    ];
    const pts: V3[] = [
      [0.2, -0.5, 1.1],
      [-1.3, 0.4, -0.2],
      [2.5, 1.5, 0.7],
    ];
    const flags = cands.map((A) =>
      pts.every((p) => {
        const c = curl(A, p);
        return Math.abs(c[0]) < 1e-6 && Math.abs(c[1]) < 1e-6 && Math.abs(c[2] - B) < 1e-6;
      }),
    );
    const cD = curl(cands[3], pts[0]);
    check(Math.abs(cD[0] + 2) < 1e-6 && Math.abs(cD[2] - B) < 1e-6, 'p2 D：旋度 (−2, 0, B)');
    const p2 = chosen(flags);

    // p3：顶点 0–3 是下排，4–7 是上排；边 [起点, 终点, 读数]
    const edges: [number, number, number][] = [
      [4, 5, -1],
      [5, 6, 2],
      [6, 7, -4],
      [0, 1, 3],
      [1, 2, -4],
      [2, 3, 5],
      [0, 4, 5],
      [1, 5, 3],
      [2, 6, 4],
      [3, 7, -2],
    ];
    // 第一法：一格的环量 = 下 + 右 − 上 − 左；枚举允许不是零的边，看能不能凑出三格的环量
    const cellRow = (i: number): number[] => edges.map((_, k) => (k === 3 + i || k === 7 + i ? 1 : k === i || k === 6 + i ? -1 : 0));
    const cells = [0, 1, 2].map(cellRow);
    const flux = cells.map((row) => row.reduce((s, c, k) => s + c * edges[k][2], 0));
    check(flux.join() === '2,-5,3', 'p3 三格的磁通量');
    // 三格都不为零，一条边最多管两格，所以至少两条；两条竖边（下标 7、8）取 2、−3 就凑得出
    const two = edges.map((_, k) => (k === 7 ? 2 : k === 8 ? -3 : 0));
    check(cells.every((row, i) => row.reduce((s, c, k) => s + c * two[k], 0) === flux[i]), 'p3 两条边凑得出');
    check(edges.every((_, k) => cells.filter((row) => row[k] !== 0).length <= 2), 'p3 一条边最多属于两格');
    // 第二法：枚举要抹成零的边
    let best = 0;
    for (let mask = 0; mask < 1 << edges.length; mask++) {
      const chi: (number | undefined)[] = Array(8).fill(undefined);
      let ok = true;
      for (let s = 0; s < 8 && ok; s++) {
        if (chi[s] !== undefined) continue;
        chi[s] = 0;
        const queue = [s];
        while (queue.length > 0) {
          const v = queue.pop()!;
          edges.forEach(([a, b, x], k) => {
            if (!(mask & (1 << k)) || (a !== v && b !== v)) return;
            // 抹成零要求 x + χ(b) − χ(a) = 0
            const w = a === v ? b : a;
            const val = a === v ? chi[v]! - x : chi[v]! + x;
            if (chi[w] === undefined) {
              chi[w] = val;
              queue.push(w);
            } else if (chi[w] !== val) ok = false;
          });
        }
      }
      if (ok) best = Math.max(best, edges.filter((_, k) => mask & (1 << k)).length);
    }
    const p3 = agree(best, edges.length - 2, 'p3', 1e-12);

    // p4
    const dA = (s1: number, s2: number) => {
      const Z = Math.asinh(1e10);
      return integrate(
        (u) => {
          const z = s1 * Math.sinh(u);
          return ((MU0 / (4 * Math.PI)) * (1 / Math.sqrt(s1 * s1 + z * z) - 1 / Math.sqrt(s2 * s2 + z * z))) * s1 * Math.cosh(u);
        },
        -Z,
        Z,
        256,
        16,
      );
    };
    const near = dA(1.0, 1.3);
    const far = dA(8.0, 8.3);
    const upTo = (x: number) => (x < 6 ? far * x : far * 6 + near * (x - 6));
    const swap = bisect((x) => (upTo(x) - (upTo(10) - upTo(x))) / near, 0, 10);
    const p4 = agree(swap, 6 + (2 * Math.log(1.3) - 3 * Math.log(8.3 / 8)) / Math.log(1.3), 'p4', 1e-7);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
