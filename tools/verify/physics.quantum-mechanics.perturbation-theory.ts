// 独立验算 physics.quantum-mechanics.perturbation-theory 的 p1–p4（简单题、中等题）。
// 不套一阶、二阶修正的公式：把 H₀ + λH′ 写成矩阵直接求准确的本征值，再用几个小 λ 的差商读出 λ、λ² 的系数。
// p1 题目没给的矩阵元随意取几组，看结果是不是同一个数；p2 在一批三维、四维的随机厄米矩阵上逐条找反例；
// p3 在格点上解 −4E_C d²/dφ² + ½E_Jφ²，再加很弱的四次项读出能级随它变化的快慢，由两个频率二分出 E_C、E_J；
// p4 在阱里放一层很弱的薄层，直接解波矢的方程得到能级的移动，由两级移动之比二分出位置。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.perturbation-theory.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type M = number[][];

/** 实对称矩阵的本征值，从小到大（雅可比旋转）。 */
function eigen(input: M): number[] {
  const a = input.map((r) => [...r]);
  const n = a.length;
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const g = a[p]![q]!;
        off += g * g;
        if (Math.abs(g) < 1e-300) continue;
        const th = (a[q]![q]! - a[p]![p]!) / (2 * g);
        const t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[k]![p]!, a[k]![q]!];
          a[k]![p] = c * x - s * y;
          a[k]![q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[p]![k]!, a[q]![k]!];
          a[p]![k] = c * x - s * y;
          a[q]![k] = s * x + c * y;
        }
      }
    if (off < 1e-28) break;
  }
  return a.map((r, i) => r[i]!).sort((x, y) => x - y);
}

/** 厄米矩阵 A + iB 的本征值：写成两倍大的实对称矩阵，每个本征值出现两次。 */
const eigenH = (A: M, B: M): number[] => {
  const n = A.length;
  const big = Array.from({ length: 2 * n }, (_, i) =>
    Array.from({ length: 2 * n }, (_, j) => {
      const [r, c] = [i % n, j % n];
      if (i < n === j < n) return A[r]![c]!;
      return i < n ? -B[r]![c]! : B[r]![c]!;
    }),
  );
  return eigen(big).filter((_, i) => i % 2 === 0);
};

/** 准确的能级 E(λ) 在 λ = 0 处 λ、λ² 的系数（五点差商）。 */
function orders(E: (l: number) => number[], h: number): { e1: number[]; e2: number[] } {
  const [m2, m1, z, p1, p2] = [-2, -1, 0, 1, 2].map((k) => E(k * h)) as [number[], number[], number[], number[], number[]];
  return {
    e1: z.map((_, i) => (m2[i]! - 8 * m1[i]! + 8 * p1[i]! - p2[i]!) / (12 * h)),
    e2: z.map((v, i) => (-m2[i]! + 16 * m1[i]! - 30 * v + 16 * p1[i]! - p2[i]!) / (24 * h * h)),
  };
}

/** −c ψ″ + V ψ = Eψ 在 [−L, L] 上最低的 count 个能级（差分、数负的主元个数、二分）。 */
function levels(c: number, V: (x: number) => number, L: number, N: number, count: number): number[] {
  const h = (2 * L) / (N + 1);
  const o = (c / (h * h)) ** 2;
  const d = Array.from({ length: N }, (_, i) => (2 * c) / (h * h) + V(-L + (i + 1) * h));
  const below = (E: number) => {
    let [u, n] = [1, 0];
    for (let i = 0; i < N; i++) {
      u = d[i]! - E - (i ? o / u : 0);
      if (u < 0) n++;
    }
    return n;
  };
  return Array.from({ length: count }, (_, k) => {
    let [lo, hi] = [0, 1];
    while (below(hi) <= k) hi *= 2;
    for (let i = 0; i < 80; i++) {
      const m = (lo + hi) / 2;
      if (below(m) > k) hi = m;
      else lo = m;
    }
    return (lo + hi) / 2;
  });
}

let seed = 20261223;
const rnd = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return (2 * seed) / 2147483648 - 1;
};

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.perturbation-theory',
  notes: {
    p1: '没给的 H′₁₁、H′₃₃、H′₁₃ 取四组不同的值（含 0），准确本征值的 λ、λ² 系数加起来都是 9.500。λ = 1 时准确的本征值随没给的量变，在 9.50–9.55，和二阶的结果差不到 0.05。二阶的两项符号写反得 9.70，漏掉一阶得 9.90，漏掉第三级得 9.70，漏掉第一级得 9.40，矩阵元忘了平方得 9.60，都在容差以外。',
    p2: '三维、四维各 40 组随机的能级和复的厄米微扰。A 二阶变为 4 倍，和不是 2 倍（错）；B 能级 0、1、3 时第 2 级的二阶修正不是 0，等间隔才是 0（错）；C 二阶修正之和都是 0（对）；D 最高一级一阶的结果总不高于准确值，反例很多（错）；E 对（对）。对角的微扰也试过：C、E 照样成立。',
    p3: '谐振子的四次项一阶移动由格点上的能级读出，两个频率二分得 E_C/h = 0.2400、E_J/h = 15.413，填 0.240、15.4。把 5.200 当成 √(8E_C E_J)/h 得 14.1，由两个频率的平均当成它得 13.4，把频率差当成 2E_C 得 0.120，都在容差以外。整个余弦势的准确解也算了：这一组参数的两个频率是 5.188、4.918；反过来由 5.200、4.960 准确地求，E_C/h = 0.216、E_J/h = 17.0，和一阶的结果差约一成。',
    p4: '很弱、很薄的一层，两级移动之比 1.5，二分得 3.4826，填 3.48；厚 0.3 nm、按有限厚度算，位置只变 0.01 左右。离另一堵墙 8.52，把比值倒过来（2/3）得 4.39，都在容差以外。',
  },
  compute() {
    // ---------- p1 ----------
    const extras = [[0, 0, 0], [0.7, -0.3, 0], [-0.5, 0.9, 0.8], [0.2, 0.2, -1.5]] as const;
    const at1: number[] = [];
    const sums = extras.map(([a, b, c]) => {
      const H = (l: number): M => [
        [l * a, l * 1, l * c],
        [l * 1, 10 - 0.4 * l, l * 2],
        [l * c, l * 2, 30 + l * b],
      ];
      const { e1, e2 } = orders((l) => eigen(H(l)), 0.05);
      at1.push(eigen(H(1))[1]!);
      check(Math.abs(at1.at(-1)! - 9.5) < 0.05, 'p1：λ = 1 的准确值离二阶结果不远');
      return 10 + e1[1]! + e2[1]!;
    });
    sums.forEach((s) => agree(s, sums[0]!, 'p1 不依赖没给的矩阵元', 1e-5));
    const p1 = Math.round(sums[0]! * 1e4) / 1e4;

    // ---------- p2 ----------
    const small = (x: number, tol = 2e-5) => Math.abs(x) < tol;
    let [a, b, c, d, e] = [true, true, true, true, true];
    const tryOne = (E0: number[], A: M, B: M) => {
      const at = (s: number) => (l: number) =>
        eigenH(A.map((r, i) => r.map((v, j) => s * l * v + (i === j ? E0[i]! : 0))), B.map((r) => r.map((v) => s * l * v)));
      const o = orders(at(1), 0.01);
      const twice = orders(at(2), 0.005);
      const minus = orders(at(-1), 0.01);
      const exact = at(1)(0.05);
      E0.forEach((v, i) => {
        if (!small(twice.e1[i]! + twice.e2[i]! - 2 * (o.e1[i]! + o.e2[i]!))) a = false;
        if (v + 0.05 * o.e1[i]! < exact[i]! - 1e-7) d = false;
        if (!small(minus.e1[i]! + o.e1[i]!) || !small(minus.e2[i]! - o.e2[i]!)) e = false;
      });
      if (!small(o.e2.reduce((x, y) => x + y, 0))) c = false;
      return o;
    };
    for (let t = 0; t < 80; t++) {
      const n = t % 2 ? 4 : 3;
      let acc = 0;
      const E0 = Array.from({ length: n }, () => (acc += 1 + Math.abs(rnd())));
      const [A, B] = [0, 1].map(() => Array.from({ length: n }, () => Array.from({ length: n }, () => rnd()))) as [M, M];
      const S = A.map((r, i) => r.map((v, j) => (v + A[j]![i]!) / 2));
      const T = B.map((r, i) => r.map((v, j) => (v - B[j]![i]!) / 2));
      tryOne(E0, S, T);
    }
    const Z = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    tryOne([0, 1, 3], [[0.3, 0, 0], [0, -0.2, 0], [0, 0, 0.5]], Z);
    const chain = [[0, 1, 0.4], [1, 0, 1], [0.4, 1, 0]];
    b = small(tryOne([0, 1, 3], chain, Z).e2[1]!);
    check(small(tryOne([0, 1, 2], chain, Z).e2[1]!), 'p2 B：等间隔时确实是 0');
    const p2 = chosen([a, b, c, d, e]);

    // ---------- p3 ----------
    // 量纲：φ = s·y，s² = √(8E_C/E_J)，谐振子部分 = ½ω(−d²/dy² + y²)，四次项 −(E_J s⁴/24) y⁴ = −(E_C/3) y⁴
    const slope = (N: number) => {
      const g = 2e-4;
      const [p, m] = [g, -g].map((q) => levels(0.5, (y) => 0.5 * y * y + q * y ** 4, 9, N, 3)) as [number[], number[]];
      return p.map((v, i) => (v - m[i]!) / (2 * g));
    };
    const [rough, fine] = [slope(1499), slope(2999)];
    const y4 = fine.map((v, i) => Math.round(((4 * v - rough[i]!) / 3) * 1e3) / 1e3); // ⟨y⁴⟩ 是 3/4、15/4、39/4
    // f₁₀ = ω − (E_C/3)(y₁ − y₀)，f₂₁ = ω − (E_C/3)(y₂ − y₁)
    const Ec = bisect((x) => (x / 3) * (y4[2]! - 2 * y4[1]! + y4[0]!) - (5.2 - 4.96), 0.01, 2);
    const w = 5.2 + (Ec / 3) * (y4[1]! - y4[0]!);
    const Ej = bisect((x) => Math.sqrt(8 * Ec * x) - w, 1, 100);
    const cosine = levels(4 * Ec, (q) => Ej * (1 - Math.cos(q)), Math.PI, 3999, 3);
    check(Math.abs(cosine[1]! - cosine[0]! - 5.2) < 0.06 && Math.abs(cosine[2]! - cosine[1]! - 4.96) < 0.06, 'p3：整个余弦势的频率差不到 1%');

    // ---------- p4 ----------
    // 阱宽 1，x 处有 g·δ(x)（以 ħ²/2m 为单位）：k sin k + g sin(kx) sin(k(1 − x)) = 0
    const shift = (x: number, n: number, g: number) => {
      const k = bisect((q) => q * Math.sin(q) + g * Math.sin(q * x) * Math.sin(q * (1 - x)), n * Math.PI - 0.3, n * Math.PI + 0.3);
      return k * k - (n * Math.PI) ** 2;
    };
    const slope4 = (x: number, n: number) => (shift(x, n, 1e-3) - shift(x, n, -1e-3)) / 2e-3;
    const p4 = 12 * bisect((x) => slope4(x, 2) / slope4(x, 1) - 1.5, 0.05, 0.49);
    // 有限厚 0.3 nm 的一层，一阶移动等于 |ψ|² 在层里的积分
    const slab = (x: number, n: number) => {
      const t = 0.3 / 12;
      return t - (Math.sin(2 * n * Math.PI * (x + t / 2)) - Math.sin(2 * n * Math.PI * (x - t / 2))) / (2 * n * Math.PI);
    };
    agree(12 * bisect((x) => slab(x, 2) / slab(x, 1) - 1.5, 0.05, 0.49), p4, 'p4：层厚 0.3 nm 影响很小', 5e-3);

    if (process.argv.includes('--show')) console.log({ sums, at1, y4, Ec, Ej, cosine: [cosine[1]! - cosine[0]!, cosine[2]! - cosine[1]!], p4, abcde: [a, b, c, d, e] });
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [Ec, Ej] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
