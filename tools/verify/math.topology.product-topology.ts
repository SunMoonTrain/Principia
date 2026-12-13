// 独立验算 math.topology.product-topology 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.product-topology.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

type Pred2 = (x: number, y: number) => boolean;

/** 检验网格：[-3,3]² 上步长 0.25 的点（含坐标轴上的点），再加几个特意挑的点。 */
function grid(): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) pts.push([i / 4, j / 4]);
  pts.push([0.5, 0], [0.3, 0.7], [Math.PI / 2, 0.1], [-Math.PI / 2, 0.1], [1e-3, 0], [0, 1e-3]);
  return pts;
}

/**
 * 数值上判开集：S 里每个检验点 p，取半径 r = 1e-4，在以 p 为心的小圆周和半径一半的圆周上各取 64 个点，都要在 S 里。
 * 网格点都不贴着这几个集合的边界（边界上的点不在 S 里，或者离边界至少 1e-3），所以 r 取 1e-4 判得准。
 */
function looksOpen(S: Pred2): boolean {
  const r = 1e-4;
  for (const [x, y] of grid()) {
    if (!S(x, y)) continue;
    for (const rr of [r, r / 2])
      for (let k = 0; k < 64; k++) {
        const a = (2 * Math.PI * k) / 64;
        if (!S(x + rr * Math.cos(a), y + rr * Math.sin(a))) return false;
      }
  }
  return true;
}

/**
 * S 能写成 U × V，当且仅当 S 等于它两个投影的积：(a,b)、(c,d) 都在 S 里时，(a,d) 也在 S 里。
 * （⇐：S ⊆ pr₁S × pr₂S 总成立，反过来的包含就是这一条。）在检验网格上逐对找反例。
 */
function looksProduct(S: Pred2): boolean {
  const inS = grid().filter(([x, y]) => S(x, y));
  for (const [a] of inS) for (const [, d] of inS) if (!S(a, d)) return false;
  return true;
}

// ---------------- p2：数值判连续 ----------------

/** 在 [-5,5] 上步长 0.01 的点（含 0）处，看 h = 1e-8 时左右两侧的跳动是否都小于 1e-3。 */
function looksContinuous(f: (t: number) => [number, number]): boolean {
  const h = 1e-8;
  for (let i = -500; i <= 500; i++) {
    const t = i / 100;
    const [x0, y0] = f(t);
    for (const s of [t - h, t + h]) {
      const [x, y] = f(s);
      if (Math.hypot(x - x0, y - y0) > 1e-3 || !Number.isFinite(x + y)) return false;
    }
  }
  return true;
}

// ---------------- p3：有限拓扑的积 ----------------

/** 由基（子集用位掩码表示）生成的拓扑：基里成员的全部并（连同空并 ∅）。 */
function generated(base: number[]): Set<number> {
  const out = new Set<number>([0]);
  const b = [...new Set(base)];
  for (let pick = 0; pick < 1 << b.length; pick++) {
    let u = 0;
    for (let i = 0; i < b.length; i++) if ((pick >> i) & 1) u |= b[i];
    out.add(u);
  }
  return out;
}

export const verification: Verification = {
  lesson: 'math.topology.product-topology',
  notes: {
    p1: '数值判开集（检验网格上每点的小圆周都在集合里）；判能不能写成 U×V 用「S 等于两个投影之积」在网格上找反例',
    p2: '在 [-5,5] 上步长 0.01 的点处，看两侧 1e-8 内的跳动',
    p3: '把 X×Y 的 6 个点编号，基取全体 U×V（U、V 取遍两边的开集），对基的成员取全部并，数不同的集合',
    p4: '开集的判法照定义推：每点要有 U×{y} 含它、含于集合，即每条横线上的截口都是 ℝ 的开集；映射的连续性用基元素 U×{y} 的原像判',
  },
  compute() {
    // p1
    const p1sets: Pred2[] = [
      (x, y) => x > 0 && x < 1 && y === 0, // A
      (x, y) => x > 0 && x < 1 && y > 2 && y < 3, // B
      (x, y) => x < y, // C
      (x) => Math.sin(x) > 0, // D
      (x, y) => !(x === 0 && y === 0), // E
    ];
    const p1 = trueOptions(p1sets.map((S) => looksOpen(S) && looksProduct(S)));
    // 对照：A 不开、能写成积；C、E 开、不能写成积
    if (looksOpen(p1sets[0]) || !looksProduct(p1sets[0])) throw new Error('p1 A 的对照不对');
    if (!looksOpen(p1sets[2]) || looksProduct(p1sets[2])) throw new Error('p1 C 的对照不对');
    if (!looksOpen(p1sets[4]) || looksProduct(p1sets[4])) throw new Error('p1 E 的对照不对');

    // p2
    const p2maps: ((t: number) => [number, number])[] = [
      (t) => [Math.sin(t), Math.exp(t)],
      (t) => [t * t, t < 0 ? -1 : 1],
      (t) => [Math.abs(t), t ** 3],
      (t) => [t, t !== 0 ? 1 / t : 0],
      (t) => [Math.cos(t), Math.sqrt(Math.abs(t))],
    ];
    const p2 = trueOptions(p2maps.map(looksContinuous));

    // p3：X = {1,2}（位 0、1），Y = {a,b,c}（位 0、1、2）；X×Y 的点 (i,j) 编号 3i + j
    const TX = [0b00, 0b01, 0b11];
    const TY = [0b000, 0b001, 0b011, 0b111];
    const rect = (U: number, V: number): number => {
      let m = 0;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) if ((U >> i) & 1 && (V >> j) & 1) m |= 1 << (3 * i + j);
      return m;
    };
    const base = TX.flatMap((U) => TY.map((V) => rect(U, V)));
    const T = generated(base);
    // 核对生成的确实是拓扑：两两的交也在里面（并由构造保证）
    for (const a of T) for (const b of T) if (!T.has(a & b)) throw new Error('p3：生成的族对交不封闭');
    const p3 = T.size;

    // p4：ℝ_std × ℝ_disc。集合 S 开 ⇔ 每个 y 处的截口 {x : (x,y) ∈ S} 是 ℝ 的开集。
    // 截口在检验点上判：截口里每个检验点 x，x ± 1e-6 也在截口里。
    const ys = [-2, -0.5, 0, 0.3, 0.99, 1, 5, 7.5];
    const xs = Array.from({ length: 81 }, (_, i) => -2 + i / 20);
    const sliceOpen = (S: Pred2): boolean =>
      ys.every((y) => xs.every((x) => !S(x, y) || (S(x - 1e-6, y) && S(x + 1e-6, y))));
    const p4A = sliceOpen((x) => x === 0);
    const p4B = sliceOpen((x, y) => x > 0 && x < 1 && y === 5);
    const p4D = sliceOpen((x, y) => x * x + y * y < 1);
    // 映射 g: ℝ → ℝ_std × ℝ_disc 连续 ⇔ 每个基元素 U×{y} 的原像是 ℝ 的开集。
    // t ↦ (t, 0)：U×{y} 的原像是 U（y = 0）或 ∅，都开。
    // t ↦ (0, t)：取 U = ℝ、y = 5，原像是 {5}，在检验点 5 处 5 ± 1e-6 不在里面，不开。
    const preimageOpen = (g: (t: number) => [number, number], U: (x: number) => boolean, y0: number): boolean =>
      xs.concat([5]).every((t) => {
        const inPre = (s: number) => {
          const [a, b] = g(s);
          return U(a) && b === y0;
        };
        return !inPre(t) || (inPre(t - 1e-6) && inPre(t + 1e-6));
      });
    const tests: [(x: number) => boolean, number][] = [
      [() => true, 0],
      [() => true, 5],
      [(x) => x > 0 && x < 1, 0],
      [(x) => x > -1 && x < 1, 5],
    ];
    const p4C = tests.every(([U, y]) => preimageOpen((t) => [t, 0], U, y));
    const p4E = tests.every(([U, y]) => preimageOpen((t) => [0, t], U, y));
    const p4 = trueOptions([p4A, p4B, p4C, p4D, p4E]);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
