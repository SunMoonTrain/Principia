// 独立验算 math.linear-algebra.hermitian-unitary 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.hermitian-unitary.ts
// 复数写成 [实部, 虚部] 逐项运算；厄米、酉都按定义（共轭转置）判断。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cabs, cadd, cconj, cconjT, cdiv, cmatDist, cmatMul, cmul, identity, orthogonalComplement, rng, transpose, type CMat, type Cx } from './math.linear-algebra._la.ts';

const I2: CMat = [
  [
    [1, 0],
    [0, 0],
  ],
  [
    [0, 0],
    [1, 0],
  ],
];

export const verification: Verification = {
  lesson: 'math.linear-algebra.hermitian-unitary',
  notes: {
    p1: '随机取 200 对复数 (a, b)，按 Σ ū_i v_i 算内积，看哪几个选项总是 0；另一种办法不算内积，把选项乘 1、乘 i 以后加到 (a, b) 上，看勾股定理是否都成立。',
    p2: '逐个求共轭转置，和原矩阵逐元素比较。',
    p3: '厄米矩阵写成四个实数，「和 X、Z 反对易」是齐次线性方程组，解空间一维，按 C² = I、虚部为负定出 C；再添上 C，解空间只剩 0，所以最多 3 个。另一种办法：四个实数在 −2 到 2 之间每隔 1/4 逐个试，只试出 ±C，两者合不来。',
    p4: '由两列的复内积为 0 解出 x（一次方程），再核对 UᴴU = UUᴴ = I。',
  },
  compute() {
    // p1
    const neg = (z: Cx): Cx => [-z[0], -z[1]];
    const timesI = (z: Cx): Cx => cmul([0, 1], z);
    const turns: ((a: Cx, b: Cx) => [Cx, Cx])[] = [
      (a, b) => [neg(b), a],
      (a, b) => [neg(cconj(b)), cconj(a)],
      (a, b) => [timesI(a), timesI(b)],
      (a, b) => [timesI(a), neg(timesI(b))],
      (a, b) => [timesI(cconj(b)), neg(timesI(cconj(a)))],
    ];
    const rand = rng(1404);
    const draw = (): Cx => [rand() * 6 - 3, rand() * 6 - 3];
    const samples = Array.from({ length: 200 }, (): [Cx, Cx] => [draw(), draw()]);
    const inner = (x: Cx[], y: Cx[]): Cx => x.reduce<Cx>((s, xi, i) => cadd(s, cmul(cconj(xi), y[i])), [0, 0]);
    const normSq = (x: Cx[]): number => x.reduce((s, z) => s + z[0] ** 2 + z[1] ** 2, 0);
    const p1 = turns.flatMap((f, k) => (samples.every(([a, b]) => cabs(inner([a, b], f(a, b))) < 1e-12) ? [k + 1] : []));
    // 另一种办法不用内积：正交当且仅当乘上任何模为 1 的数再相加，勾股定理都成立（乘 1 和乘 i 就够）
    const p1Check = turns.flatMap((f, k) =>
      samples.every(([a, b]) => {
        const v = f(a, b);
        return [[1, 0] as Cx, [0, 1] as Cx].every((c) => {
          const sum = [cadd(a, cmul(c, v[0])), cadd(b, cmul(c, v[1]))];
          return Math.abs(normSq(sum) - normSq([a, b]) - normSq(v)) < 1e-10;
        });
      })
        ? [k + 1]
        : [],
    );
    if (p1.join() !== p1Check.join()) throw new Error('p1：两种办法对不上');

    // p2
    const options: CMat[] = [
      [
        [
          [1, 0],
          [0, 1],
        ],
        [
          [0, -1],
          [2, 0],
        ],
      ],
      [
        [
          [1, 0],
          [0, 1],
        ],
        [
          [0, 1],
          [2, 0],
        ],
      ],
      [
        [
          [0, 0],
          [2, 0],
        ],
        [
          [2, 0],
          [0, 0],
        ],
      ],
      [
        [
          [0, 1],
          [1, 0],
        ],
        [
          [1, 0],
          [0, 0],
        ],
      ],
      [
        [
          [3, 0],
          [1, 2],
        ],
        [
          [1, -2],
          [-1, 0],
        ],
      ],
    ];
    const p2 = options.flatMap((A, k) => (cmatDist(cconjT(A), A) < 1e-12 ? [k + 1] : []));

    // p3
    // 二阶厄米矩阵 (r, p+qi; p−qi, t) 由四个实数 (r, t, p, q) 定下
    const herm = ([r, t, p, q]: number[]): CMat => [
      [
        [r, 0],
        [p, q],
      ],
      [
        [p, -q],
        [t, 0],
      ],
    ];
    const anti = (M: CMat, N: CMat): CMat => {
      const MN = cmatMul(M, N);
      const NM = cmatMul(N, M);
      return MN.map((row, i) => row.map((z, j) => cadd(z, NM[i][j])));
    };
    // 「和 given 里每个都反对易」是关于 (r, t, p, q) 的齐次线性方程组，求解空间
    const partners = (given: CMat[]): number[][] => {
      const columns = identity(4).map((e) => given.flatMap((G) => anti(G, herm(e)).flat(2)));
      return orthogonalComplement(transpose(columns), 4);
    };
    const X3 = herm([0, 0, 1, 0]);
    const Z3 = herm([1, -1, 0, 0]);
    const thirds = partners([X3, Z3]);
    if (thirds.length !== 1) throw new Error('p3：第三个不是只差一个倍数');
    const sq = cmatMul(herm(thirds[0]), herm(thirds[0]))[0][0][0];
    const c = (thirds[0][3] < 0 ? 1 : -1) / Math.sqrt(sq);
    const third = thirds[0].map((x) => Math.round(c * x * 1e9) / 1e9 + 0);
    if (cmatDist(cmatMul(herm(third), herm(third)), I2) > 1e-12) throw new Error('p3：C² ≠ I');
    const p3 = [third[2], third[3], partners([X3, Z3, herm(third)]).length === 0 ? 3 : NaN];
    // 另一种办法：四个实数各在 −2 到 2 之间每隔 1/4 试一遍，直接查平方是 I、和 X、Z 反对易
    const zero = herm([0, 0, 0, 0]);
    const steps = Array.from({ length: 17 }, (_, k) => (k - 8) / 4);
    const found = steps.flatMap((r) => steps.flatMap((t) => steps.flatMap((p) => steps.map((q) => [r, t, p, q])))).filter((v) => {
      const H = herm(v);
      return cmatDist(cmatMul(H, H), I2) < 1e-12 && [X3, Z3].every((G) => cmatDist(anti(G, H), zero) < 1e-12);
    });
    if (found.length !== 2 || cmatDist(anti(herm(found[0]), herm(found[1])), zero) < 1e-12) throw new Error('p3：试出来的不是一对合不来的 ±C');
    const down = found.filter((v) => v[3] < 0);
    if (down.length !== 1 || down[0][2] !== p3[0] || down[0][3] !== p3[1]) throw new Error('p3：两种办法对不上');

    // p4
    const c11: Cx = [0.5, 0.5];
    const c21: Cx = [0.5, -0.5];
    const c12: Cx = [0.5, -0.5];
    // 第一列和第二列的复内积：conj(c11)·c12 + conj(c21)·x = 0
    const x = cdiv(cmul([-1, 0], cmul(cconj(c11), c12)), cconj(c21));
    const U: CMat = [
      [c11, c12],
      [c21, x],
    ];
    if (cmatDist(cmatMul(cconjT(U), U), I2) > 1e-12 || cmatDist(cmatMul(U, cconjT(U)), I2) > 1e-12) throw new Error('p4：不是酉矩阵');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: x },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
